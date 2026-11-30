"use client";

import {
  Check,
  Copy,
  Cpu,
  HardDrives,
  LockKey,
  Play,
  ShieldCheck,
  Stack,
  TerminalWindow,
} from "@phosphor-icons/react";
import { useReducedMotion } from "framer-motion";
import Link from "next/link";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { VertexMark } from "@/components/vertex-logo";
import { cn } from "@/lib/utils";
import { VERTEX_LINKS } from "@/lib/vertex-data";

type WorkloadId = "pterodactyl" | "ubuntu" | "incus";
type ConsoleScreen = "picker" | "console" | "credentials";

interface WorkloadSpec {
  id: WorkloadId;
  title: string;
  subtitle: string;
  badge: string;
  node: string;
  logs: readonly { time: string; msg: string; done?: boolean }[];
  endpoint: string;
  routes: readonly { host: string; target: string }[];
}

const WORKLOADS: readonly WorkloadSpec[] = [
  {
    id: "pterodactyl",
    title: "Pterodactyl Panel + Wings",
    subtitle: "1-click Cloudflare Tunnel · Nginx, MariaDB, Redis, PHP 8.3, Docker",
    badge: "Zero IPv4",
    node: "FRA01 · 32 GB DDR4 ECC",
    logs: [
      { time: "00:00", msg: "QEMU Guest Agent connected on Proxmox KVM" },
      { time: "01:14", msg: "Provisioned Nginx, MariaDB, Redis, PHP 8.3, Docker" },
      { time: "03:42", msg: "Paired Pterodactyl Panel + Wings daemon" },
      {
        time: "04:50",
        msg: "cloudflared active → panel.yourdomain.com (:80) & node1 (:8080)",
        done: true,
      },
    ],
    endpoint: "https://panel.yourdomain.com",
    routes: [
      { host: "panel.yourdomain.com", target: "http://localhost:80" },
      { host: "node1.yourdomain.com", target: "http://localhost:8080" },
    ],
  },
  {
    id: "ubuntu",
    title: "Ubuntu 24.04 Root KVM",
    subtitle: "Clean Linux kernel, Docker, and instant outbound sish / noVNC shell",
    badge: "Linux KVM",
    node: "NYC01 · 25 GB DDR4 ECC",
    logs: [
      { time: "00:00", msg: "Allocated 6 Ryzen 9 vCPU + 25 GB DDR4 ECC + 200 GB NVMe" },
      { time: "00:18", msg: "Booted Ubuntu 24.04 LTS over Proxmox VirtIO" },
      { time: "00:31", msg: "Registered outbound SSH relay on ssh.vertexnodes.top" },
      {
        time: "00:39",
        msg: "Root SSH, tmate, sshx, and Proxmox noVNC ready",
        done: true,
      },
    ],
    endpoint: `ssh root@${VERTEX_LINKS.sshHost}`,
    routes: [
      { host: "ssh.vertexnodes.top", target: "sish reverse SSH tunnel" },
      { host: "dash.vertexnodes.top", target: "Proxmox noVNC / xterm.js" },
    ],
  },
  {
    id: "incus",
    title: "Incus Bot + VMGuard",
    subtitle: "Nested LXC/VM Discord container host with Stratum anti-miner guard",
    badge: "Nested Host",
    node: "SGP01 · 64 GB DDR4 ECC",
    logs: [
      { time: "00:00", msg: "Initialized Incus bridge & per-container resource quotas" },
      { time: "01:05", msg: "Started Vertex Incus Discord Bot with tmate delivery" },
      { time: "01:28", msg: "VMGuard active in TERMINATE_CONFIRMED mode" },
      {
        time: "01:40",
        msg: "Nested container host online with locked host ports",
        done: true,
      },
    ],
    endpoint: "Discord Slash Commands + VMGuard",
    routes: [
      { host: "Incus Bridge", target: "Per-tenant CPU / RAM / disk caps" },
      { host: "VMGuard", target: "XMRig & Stratum pool termination" },
    ],
  },
];

const PANEL_PILLARS = [
  {
    title: "1-Click Pterodactyl over Tunnel",
    detail:
      "Paste a Cloudflare Zero Trust token — Vertex installs Panel, Wings, and cloudflared with no public IPv4.",
    Icon: LockKey,
  },
  {
    title: "QEMU Guest Agent Automation",
    detail:
      "Zero manual SSH setup. Installation progress and generated credentials arrive in Panel and Discord DM.",
    Icon: Cpu,
  },
  {
    title: "Outbound SSH, tmate & noVNC",
    detail:
      "Connect behind CGNAT via ssh.vertexnodes.top, collaborative sshx/tmate, or direct browser noVNC rescue.",
    Icon: TerminalWindow,
  },
  {
    title: "Incus + VMGuard Protection",
    detail:
      "Run nested sub-containers from Discord while VMGuard automatically terminates Stratum/XMRig abuse.",
    Icon: ShieldCheck,
  },
] as const;

const QUICK_COMMANDS = ["help", "neofetch", "tunnel", "lsblk"] as const;

function WorkloadIcon({ id }: { id: WorkloadId }) {
  if (id === "pterodactyl") {
    return <TerminalWindow className="h-4 w-4 text-sky-300" aria-hidden="true" />;
  }
  if (id === "ubuntu") {
    return <HardDrives className="h-4 w-4 text-emerald-300" aria-hidden="true" />;
  }
  return <Stack className="h-4 w-4 text-amber-300" aria-hidden="true" />;
}

function runMockCommand(raw: string, workload: WorkloadSpec): readonly string[] {
  const cmd = raw.trim().toLowerCase();
  if (cmd === "help") {
    return ["Commands: help, neofetch, tunnel, lsblk, clear"];
  }
  if (cmd === "neofetch") {
    return [
      `Node: ${workload.node}`,
      "CPU: AMD Ryzen 9 5950X (Zen 3, Proxmox VE KVM)",
      "Storage: NVMe Gen4 SSD (VirtIO SCSI)",
    ];
  }
  if (cmd === "tunnel") {
    return workload.routes.map((r) => `${r.host}  ->  ${r.target}`);
  }
  if (cmd === "lsblk") {
    return ["nvme0n1   VirtIO NVMe Gen4   / (ext4)"];
  }
  return [`Unknown command "${raw.trim()}". Try: help, neofetch, tunnel, lsblk`];
}

export function PanelConsoleSection() {
  const [selectedId, setSelectedId] = useState<WorkloadId>("pterodactyl");
  const [screen, setScreen] = useState<ConsoleScreen>("console");
  const [visibleCount, setVisibleCount] = useState<number>(4);
  const [commandInput, setCommandInput] = useState("");
  const [history, setHistory] = useState<{ id: number; cmd: string; out: readonly string[] }[]>([]);
  const [copied, setCopied] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const nextIdRef = useRef(1);

  const activeWorkload =
    WORKLOADS.find((w) => w.id === selectedId) ?? WORKLOADS[0];

  // Replay log sequence smoothly when user triggers "Run 1-Click Deploy"
  useEffect(() => {
    if (screen !== "console" || prefersReducedMotion) return;

    if (visibleCount >= activeWorkload.logs.length) return;
    const timer = window.setTimeout(() => {
      setVisibleCount((prev) => Math.min(activeWorkload.logs.length, prev + 1));
    }, 380);

    return () => window.clearTimeout(timer);
  }, [screen, visibleCount, activeWorkload.logs.length, prefersReducedMotion]);

  const effectiveVisibleCount = prefersReducedMotion
    ? activeWorkload.logs.length
    : visibleCount;

  const handleLaunch = (id: WorkloadId = selectedId) => {
    setSelectedId(id);
    setHistory([]);
    setScreen("console");
    setVisibleCount(prefersReducedMotion ? activeWorkload.logs.length : 1);
  };

  const handleRunCmd = (cmdText: string) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;
    if (trimmed.toLowerCase() === "clear") {
      setHistory([]);
      setCommandInput("");
      return;
    }
    const out = runMockCommand(trimmed, activeWorkload);
    const id = nextIdRef.current++;
    setHistory((prev) => [...prev.slice(-3), { id, cmd: trimmed, out }]);
    setCommandInput("");
    setScreen("console");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleRunCmd(commandInput);
  };

  const handleCopyEndpoint = async () => {
    try {
      await navigator.clipboard?.writeText(activeWorkload.endpoint);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission denials in headless/restricted contexts
    }
  };

  const isDone = effectiveVisibleCount >= activeWorkload.logs.length;

  return (
    <section
      id="panel"
      aria-labelledby="panel-console-heading"
      className="relative border-b border-white/[0.08] bg-[#06070a] py-14 sm:py-16 lg:py-20"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 Cols: Focused 4-item capability list */}
          <div className="min-w-0 lg:col-span-5">
            <p className="caption-4 font-mono text-sky-400">./vertex-panel</p>
            <h2
              id="panel-console-heading"
              className="heading-2 mt-2.5 text-white"
            >
              One-click apps. Browser console built in.
            </h2>
            <p className="body-6 mt-3 max-w-[46ch] text-slate-300">
              Skip manual port forwarding and fragile SSH scripts. Provision
              stacks via QEMU Guest Agent and inspect live status from the same
              panel.
            </p>

            <ul className="mt-7 space-y-4">
              {PANEL_PILLARS.map(({ title, detail, Icon }) => (
                <li key={title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0c1018] text-sky-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                    <Icon className="h-4 w-4" weight="regular" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="title-4 text-white">{title}</h3>
                    <p className="caption-2 mt-0.5 text-slate-400">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/apps"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#0c1018] px-4 py-2 text-sm font-semibold text-white transition-[background-color,border-color] hover:border-white/25 hover:bg-[#121826]"
              >
                <span>Explore all 1-click apps</span>
              </Link>
              <Link
                href="/guides#pterodactyl"
                className="text-sm font-medium text-sky-300 transition-colors hover:text-sky-200"
              >
                Read Pterodactyl Tunnel guide →
              </Link>
            </div>
          </div>

          {/* Right 7 Cols: Single Elevated Interactive Console Frame (Weirdhost #hm-panel inspired UX) */}
          <div className="min-w-0 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0c1018] shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_36px_80px_-36px_rgba(0,0,0,0.95)]">
              {/* Top Console Frame Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#101624] px-4 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <VertexMark className="h-4 w-4 text-white" />
                  <span className="truncate font-mono text-xs font-semibold text-white">
                    {activeWorkload.title}
                  </span>
                  <span className="hidden rounded border border-white/10 bg-[#06070a] px-2 py-0.5 font-mono text-[11px] text-slate-300 sm:inline">
                    {activeWorkload.node}
                  </span>
                </div>

                {/* Clean 3-tab screen selector inside the single console shell */}
                <div
                  role="tablist"
                  aria-label="Panel preview view"
                  className="inline-flex rounded-lg border border-white/10 bg-[#06070a] p-0.5"
                >
                  {(
                    [
                      { id: "picker", label: "1. Pick Stack" },
                      { id: "console", label: "2. Console" },
                      { id: "credentials", label: "3. Routes" },
                    ] as const
                  ).map((tab) => {
                    const active = screen === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setScreen(tab.id)}
                        className={cn(
                          "cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors",
                          active
                            ? "bg-white text-[#06070a]"
                            : "text-slate-400 hover:text-white",
                        )}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Screen 1: Stack Picker (step 1 of Weirdhost console UX) */}
              {screen === "picker" && (
                <div className="bg-[#07090f] p-4 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <p className="title-3 text-white">
                      Which server would you like to deploy?
                    </p>
                    <span className="caption-5 font-mono text-slate-400">
                      QEMU Guest Agent
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {WORKLOADS.map((w) => {
                      const active = w.id === selectedId;
                      return (
                        <button
                          key={w.id}
                          type="button"
                          onClick={() => setSelectedId(w.id)}
                          className={cn(
                            "flex cursor-pointer flex-col justify-between rounded-xl border p-3.5 text-left transition-all",
                            active
                              ? "border-sky-400/50 bg-[#121a2d] shadow-[inset_0_1px_0_rgba(56,189,248,0.2)]"
                              : "border-white/[0.08] bg-[#0c1018] hover:border-white/20",
                          )}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <WorkloadIcon id={w.id} />
                              <span className="rounded border border-white/10 bg-[#06070a] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                                {w.badge}
                              </span>
                            </div>
                            <p className="title-4 mt-3 text-white">{w.title}</p>
                            <p className="caption-5 mt-1 text-slate-400">
                              {w.subtitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <button
                      type="button"
                      onClick={() => handleLaunch(selectedId)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#06070a] transition-colors hover:bg-sky-100"
                    >
                      <Play className="h-4 w-4" weight="fill" aria-hidden="true" />
                      <span>Run 1-click deploy preview</span>
                    </button>
                    <span className="caption-5 font-mono text-slate-400">
                      Live installer on{" "}
                      <span className="text-slate-200">dash.vertexnodes.top</span>
                    </span>
                  </div>
                </div>
              )}

              {/* Screen 2: Live Streaming Console + Interactive Command Prompt */}
              {screen === "console" && (
                <div className="flex flex-col bg-[#05070b]">
                  <div className="min-h-[250px] space-y-2 p-4 font-mono text-xs leading-relaxed sm:p-5">
                    {activeWorkload.logs.slice(0, effectiveVisibleCount).map((line, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <span className="shrink-0 text-slate-500 tabular-nums">
                          [{line.time}]
                        </span>
                        <span
                          className={
                            line.done ? "font-medium text-white" : "text-slate-300"
                          }
                        >
                          {line.done && (
                            <span className="mr-2 text-[#10B981]">[READY]</span>
                          )}
                          {line.msg}
                        </span>
                      </div>
                    ))}

                    {history.map((entry) => (
                      <div key={entry.id} className="space-y-1 pt-2">
                        <div className="flex items-center gap-2 text-sky-300">
                          <span className="text-slate-500">root@fra01:~#</span>
                          <span className="text-white">{entry.cmd}</span>
                        </div>
                        {entry.out.map((line, i) => (
                          <div key={i} className="pl-3 text-slate-300">
                            {line}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>

                  {/* Interactive Command Input Row (Weirdhost bottom prompt pattern) */}
                  <div className="border-t border-white/[0.08] bg-[#0c1018] px-4 py-3">
                    <form
                      onSubmit={handleSubmit}
                      className="flex items-center gap-2 font-mono text-xs"
                    >
                      <label
                        htmlFor="vertex-console-cmd"
                        className="shrink-0 text-sky-400"
                      >
                        &gt;
                      </label>
                      <input
                        id="vertex-console-cmd"
                        type="text"
                        value={commandInput}
                        onChange={(e) => setCommandInput(e.target.value)}
                        placeholder="Enter command (try: neofetch, tunnel, lsblk)"
                        autoComplete="off"
                        spellCheck={false}
                        className="min-w-0 flex-1 bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
                      />
                      <span
                        className={cn(
                          "hidden items-center gap-1.5 font-mono text-[11px] sm:inline-flex",
                          isDone ? "text-emerald-400" : "text-slate-400",
                        )}
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            isDone ? "bg-emerald-400" : "animate-pulse bg-sky-400",
                          )}
                        />
                        {isDone ? "Online" : "Installing…"}
                      </span>
                    </form>

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[11px] text-slate-500">
                          Try:
                        </span>
                        {QUICK_COMMANDS.map((cmd) => (
                          <button
                            key={cmd}
                            type="button"
                            onClick={() => handleRunCmd(cmd)}
                            className="cursor-pointer rounded border border-white/10 bg-[#06070a] px-2 py-0.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-sky-400/40 hover:text-white"
                          >
                            {cmd}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleLaunch(selectedId)}
                        className="cursor-pointer font-mono text-[11px] text-sky-300 hover:text-sky-200"
                      >
                        Replay stream ↻
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Screen 3: Ready Routes & Credentials */}
              {screen === "credentials" && (
                <div className="space-y-4 bg-[#07090f] p-4 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] px-4 py-2.5 font-mono text-xs">
                    <span className="flex items-center gap-2 text-emerald-300">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      <span>[OK] Delivered to Vertex Panel &amp; Discord DM</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEndpoint}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-white/15 bg-[#06070a] px-2.5 py-1 text-[11px] text-white hover:border-white/30"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3 text-slate-300" />
                          <span>Copy endpoint</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#0c1018]">
                    {activeWorkload.routes.map((route) => (
                      <div
                        key={route.host}
                        className="flex flex-col justify-between gap-1 px-4 py-3 font-mono text-xs sm:flex-row sm:items-center"
                      >
                        <span className="text-white">{route.host}</span>
                        <span className="text-sky-300">{route.target}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                    <span>Zero inbound IPv4 ports opened on host KVM.</span>
                    <a
                      href={VERTEX_LINKS.panelRegister}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-white hover:text-sky-300"
                    >
                      Deploy on Vertex Panel →
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
