"use client";

import {
  Check,
  Copy,
  Eye,
  EyeSlash,
  HardDrives,
  Play,
  Stack,
  TerminalWindow,
} from "@phosphor-icons/react";
import { useReducedMotion } from "framer-motion";
import {
  type FormEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { cn } from "@/lib/utils";
import { VERTEX_LINKS } from "@/lib/vertex-data";

type WorkloadId = "pterodactyl" | "ubuntu" | "incus";
type ConsoleTab = "console" | "credentials";

interface ProvisionLogLine {
  time: string;
  text: string;
  ready?: boolean;
}

interface WorkloadCredentials {
  urlLabel: string;
  urlValue: string;
  emailLabel: string;
  emailValue: string;
  passwordValue: string;
  routes: readonly { host: string; target: string; role: string }[];
  deliveryNote: string;
}

interface SandboxWorkload {
  id: WorkloadId;
  title: string;
  summary: string;
  nodeLabel: string;
  logs: readonly ProvisionLogLine[];
  credentials: WorkloadCredentials;
}

const MICRO_TAGS = [
  "One click deploy",
  "Browser noVNC",
  "Outbound SSH",
  "Cloudflare Tunnel",
] as const;

const QUICK_COMMANDS = ["help", "neofetch", "htop", "lsblk", "uname"] as const;

const SANDBOX_WORKLOADS: readonly SandboxWorkload[] = [
  {
    id: "pterodactyl",
    title: "Pterodactyl Panel + Wings",
    summary:
      "Auto installs Nginx, PHP 8.3, MariaDB, Redis, Docker, and Cloudflare Tunnel",
    nodeLabel: "FRA01 · 32 GB DDR4 ECC",
    logs: [
      { time: "[00:00.4]", text: "Proxmox QEMU Guest Agent connected" },
      { time: "[00:01.8]", text: "Allocating 32 GB DDR4 ECC on FRA01" },
      {
        time: "[00:03.2]",
        text: "Configuring Nginx, MariaDB, Wings, cloudflared",
      },
      {
        time: "[00:04.8]",
        text: "Panel online over Zero Trust Tunnel",
        ready: true,
      },
    ],
    credentials: {
      urlLabel: "Panel URL",
      urlValue: "panel.example.com",
      emailLabel: "Admin email",
      emailValue: "admin@example.com",
      passwordValue: "Vtx9K2mP84qL",
      routes: [
        {
          host: "panel.example.com",
          target: "http://localhost:80",
          role: ":80 Panel",
        },
        {
          host: "node1.example.com",
          target: "http://localhost:8080",
          role: ":8080 Wings",
        },
      ],
      deliveryNote: "Delivered via Vertex Bot",
    },
  },
  {
    id: "ubuntu",
    title: "Ubuntu 24.04 Root KVM",
    summary: "Dedicated kernel, Docker, and nested LXC behind outbound SSH",
    nodeLabel: "FRA01 · 32 GB DDR4 ECC",
    logs: [
      { time: "[00:00.3]", text: "Proxmox QEMU Guest Agent connected" },
      {
        time: "[00:01.6]",
        text: "Allocating 32 GB DDR4 ECC and 300 GB NVMe on FRA01",
      },
      {
        time: "[00:03.1]",
        text: "Configuring Docker Engine, nested LXC, and outbound SSH",
      },
      {
        time: "[00:04.2]",
        text: "Root shell reachable via ssh.vertexnodes.top",
        ready: true,
      },
    ],
    credentials: {
      urlLabel: "SSH endpoint",
      urlValue: "ssh.vertexnodes.top",
      emailLabel: "Admin email",
      emailValue: "admin@example.com",
      passwordValue: "Vtx9K2mP84qL",
      routes: [
        {
          host: "panel.example.com",
          target: "http://localhost:80",
          role: ":80 Panel",
        },
        {
          host: "node1.example.com",
          target: "http://localhost:8080",
          role: ":8080 Wings",
        },
      ],
      deliveryNote: "Delivered via Vertex Bot",
    },
  },
  {
    id: "incus",
    title: "Incus Sub Container Node",
    summary: "Discord managed isolated containers protected by VMGuard",
    nodeLabel: "FRA01 · 64 GB DDR4 ECC",
    logs: [
      { time: "[00:00.4]", text: "Proxmox QEMU Guest Agent connected" },
      {
        time: "[00:01.9]",
        text: "Initializing Incus ZFS pool and bridge network on FRA01",
      },
      {
        time: "[00:03.4]",
        text: "Starting Vertex Discord Bot and VMGuard daemon",
      },
      {
        time: "[00:04.7]",
        text: "Container host active with 0 policy violations",
        ready: true,
      },
    ],
    credentials: {
      urlLabel: "Panel URL",
      urlValue: "panel.example.com",
      emailLabel: "Admin email",
      emailValue: "admin@example.com",
      passwordValue: "Vtx9K2mP84qL",
      routes: [
        {
          host: "panel.example.com",
          target: "http://localhost:80",
          role: ":80 Panel",
        },
        {
          host: "node1.example.com",
          target: "http://localhost:8080",
          role: ":8080 Wings",
        },
      ],
      deliveryNote: "Delivered via Vertex Bot",
    },
  },
];

interface TerminalEntry {
  id: number;
  command: string;
  lines: readonly { text: string; ok?: boolean }[];
}

function evaluateCommand(
  rawCommand: string,
  workload: SandboxWorkload,
): readonly { text: string; ok?: boolean }[] {
  const cmd = rawCommand.trim().toLowerCase();

  if (cmd === "help") {
    return [
      { text: "Available commands: help, neofetch, htop, lsblk, uname, clear" },
    ];
  }

  if (cmd === "neofetch") {
    return [
      { text: `Host: Proxmox VE KVM (${workload.nodeLabel})` },
      { text: "CPU: AMD Ryzen 9 5950X (8 vCPU assigned)" },
      { text: "Memory: 32,768 MiB DDR4 ECC" },
      { text: "Storage: 300 GB NVMe Gen4 VirtIO" },
      { text: "Network: Outbound SSH and Cloudflare Tunnel", ok: true },
    ];
  }

  if (cmd === "htop") {
    return [
      { text: "CPU: [|||               14.2%] · 8 vCPU · 0.0% steal" },
      { text: "Mem: [||                1.42G / 32.0G] DDR4 ECC" },
      { text: "Load average: 0.14 0.11 0.08 · Tasks: 42 running", ok: true },
    ];
  }

  if (cmd === "lsblk") {
    return [
      { text: "NAME       SIZE  TYPE  MOUNTPOINT" },
      { text: "nvme0n1    300G  disk  NVMe Gen4 VirtIO" },
      { text: "nvme0n1p1  299G  part  / (ext4)", ok: true },
    ];
  }

  if (cmd === "uname") {
    return [{ text: "Linux fra01 6.8.0 kvm x86_64 GNU/Linux", ok: true }];
  }

  return [
    {
      text: `Command not found: ${rawCommand.trim()}. Type help, neofetch, htop, lsblk, or uname.`,
    },
  ];
}

function WorkloadIcon({ id }: { id: WorkloadId }) {
  if (id === "pterodactyl") {
    return (
      <TerminalWindow
        className="h-4 w-4 shrink-0 text-white"
        weight="regular"
        aria-hidden="true"
      />
    );
  }
  if (id === "ubuntu") {
    return (
      <HardDrives
        className="h-4 w-4 shrink-0 text-white"
        weight="regular"
        aria-hidden="true"
      />
    );
  }
  return (
    <Stack
      className="h-4 w-4 shrink-0 text-white"
      weight="regular"
      aria-hidden="true"
    />
  );
}

export function WorkloadsBand() {
  const [selectedId, setSelectedId] = useState<WorkloadId>("pterodactyl");
  const [activeTab, setActiveTab] = useState<ConsoleTab>("console");
  const [visibleLogs, setVisibleLogs] = useState<number>(0);
  const [hasAutoTriggered, setHasAutoTriggered] = useState(false);
  const [streamGeneration, setStreamGeneration] = useState(0);
  const [commandInput, setCommandInput] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>([]);
  const [showPassword, setShowPassword] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const prefersReducedMotion = useReducedMotion();
  const sandboxRef = useRef<HTMLDivElement | null>(null);
  const logContainerRef = useRef<HTMLDivElement | null>(null);
  const nextEntryIdRef = useRef(1);
  const workloadRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeWorkload =
    SANDBOX_WORKLOADS.find((item) => item.id === selectedId) ??
    SANDBOX_WORKLOADS[0];

  const sshCommand = `ssh ${VERTEX_LINKS.sshHost}`;

  const copyValue = useCallback((key: string, value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2000);
  }, []);

  // Auto-trigger deploy log stream once when scrolled into view
  useEffect(() => {
    const node = sandboxRef.current;
    if (!node || hasAutoTriggered) return;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => {
        setHasAutoTriggered(true);
        setVisibleLogs(activeWorkload.logs.length);
      });
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasAutoTriggered(true);
            setStreamGeneration((g) => g + 1);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasAutoTriggered, prefersReducedMotion, activeWorkload.logs.length]);

  // Stream provisioning logs sequentially
  useEffect(() => {
    if (!hasAutoTriggered) return;

    const total = activeWorkload.logs.length;
    if (prefersReducedMotion) {
      const id = window.requestAnimationFrame(() => setVisibleLogs(total));
      return () => window.cancelAnimationFrame(id);
    }

    const timers: number[] = [];
    const resetId = window.requestAnimationFrame(() => setVisibleLogs(1));

    for (let step = 2; step <= total; step += 1) {
      const timerId = window.setTimeout(
        () => {
          setVisibleLogs(step);
        },
        (step - 1) * 420,
      );
      timers.push(timerId);
    }

    return () => {
      window.cancelAnimationFrame(resetId);
      for (const timerId of timers) {
        window.clearTimeout(timerId);
      }
    };
  }, [
    activeWorkload.logs.length,
    hasAutoTriggered,
    prefersReducedMotion,
    selectedId,
    streamGeneration,
  ]);

  // Keep internal console scrolled to bottom when user adds commands
  useEffect(() => {
    const container = logContainerRef.current;
    if (!container) return;
    container.scrollTop = container.scrollHeight;
  }, [history, visibleLogs]);

  const handleSelectWorkload = (id: WorkloadId) => {
    setSelectedId(id);
    setHistory([]);
    setHasAutoTriggered(true);
    setStreamGeneration((g) => g + 1);
  };

  const handleSimulateDeploy = () => {
    setActiveTab("console");
    setHistory([]);
    setHasAutoTriggered(true);
    setStreamGeneration((g) => g + 1);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === "clear") {
      setHistory([]);
      setCommandInput("");
      return;
    }

    const lines = evaluateCommand(trimmed, activeWorkload);
    const id = nextEntryIdRef.current++;
    setHistory((prev) => [...prev.slice(-6), { id, command: trimmed, lines }]);
    setCommandInput("");
    setActiveTab("console");
  };

  const handleCommandSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runCommand(commandInput);
  };

  const handleWorkloadKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % SANDBOX_WORKLOADS.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex =
        (index - 1 + SANDBOX_WORKLOADS.length) % SANDBOX_WORKLOADS.length;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const target = SANDBOX_WORKLOADS[nextIndex];
      handleSelectWorkload(target.id);
      workloadRefs.current[target.id]?.focus();
    }
  };

  const isReady = visibleLogs >= activeWorkload.logs.length;

  return (
    <section
      id="sandbox"
      aria-labelledby="sandbox-heading"
      className="relative scroll-mt-24 overflow-x-hidden bg-black py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6">
        <ScrollReveal>
          <div className="max-w-[680px]">
            <p className="caption-4 font-mono text-neutral-400">./sandbox</p>
            <h2
              id="sandbox-heading"
              className="heading-2 mt-3 max-w-[680px] text-white"
            >
              Built in panel. Live in seconds.
            </h2>

            <div className="mt-6 flex flex-wrap gap-2">
              {MICRO_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="caption-4 rounded border border-[#272727] bg-[#181818] px-3 py-1 font-mono text-neutral-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Outer Native Monochrome Dark Sandbox Container */}
          <div
            ref={sandboxRef}
            className="mt-8 rounded-2xl border border-[#272727] bg-[#181818] p-4 sm:p-6"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Column (5 cols): Workload Picker + Controls */}
              <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                <div>
                  <p className="caption-3 font-mono text-neutral-400">
                    Choose a workload
                  </p>

                  <div
                    role="radiogroup"
                    aria-label="Choose a workload"
                    className="mt-3 space-y-2"
                  >
                    {SANDBOX_WORKLOADS.map((workload, index) => {
                      const isSelected = workload.id === activeWorkload.id;
                      return (
                        <button
                          key={workload.id}
                          ref={(el) => {
                            workloadRefs.current[workload.id] = el;
                          }}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          tabIndex={isSelected ? 0 : -1}
                          onClick={() => handleSelectWorkload(workload.id)}
                          onKeyDown={(e) => handleWorkloadKeyDown(e, index)}
                          className={cn(
                            "w-full cursor-pointer rounded-lg border p-4 text-left transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]",
                            isSelected
                              ? "border-white/35 bg-[#1F1F1F]"
                              : "border-[#272727] bg-black hover:border-[#313131] hover:bg-[#1F1F1F]",
                          )}
                        >
                          <div className="flex items-start gap-3">
                            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#272727] bg-[#181818]">
                              <WorkloadIcon id={workload.id} />
                            </span>
                            <div className="min-w-0">
                              <div className="title-4 text-white">
                                {workload.title}
                              </div>
                              <p className="body-6 mt-1 text-neutral-400">
                                {workload.summary}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sandbox Action Row */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSimulateDeploy}
                    className="button-sm inline-flex cursor-pointer items-center gap-2 rounded-lg bg-white px-3 py-2 text-black transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-neutral-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
                  >
                    <Play
                      className="h-4 w-4 shrink-0"
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span>Simulate deploy</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => copyValue("ssh", sshCommand)}
                    aria-label="Copy outbound SSH command"
                    className="caption-4 inline-flex max-w-full cursor-pointer items-center gap-2 rounded-lg border border-[#272727] bg-black px-3 py-2 font-mono text-neutral-200 transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
                  >
                    <span className="truncate">{sshCommand}</span>
                    {copiedKey === "ssh" ? (
                      <span className="inline-flex shrink-0 items-center gap-1 text-white">
                        <Check
                          className="h-4 w-4 shrink-0"
                          weight="regular"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </span>
                    ) : (
                      <Copy
                        className="h-4 w-4 shrink-0 text-neutral-400"
                        weight="regular"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </div>
              </div>

              {/* Right Column (7 cols): Live Console & Ready Credentials */}
              <div className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-[#272727] bg-black lg:col-span-7">
                {/* Console Header + Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#272727] bg-[#181818] px-4 py-3">
                  <div
                    role="tablist"
                    aria-label="Sandbox output view"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#272727] bg-black p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      id="sandbox-tab-console"
                      aria-selected={activeTab === "console"}
                      aria-controls="sandbox-panel-console"
                      onClick={() => setActiveTab("console")}
                      className={cn(
                        "button-xsm cursor-pointer rounded px-3 py-1 transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                        activeTab === "console"
                          ? "bg-[#313131] text-white"
                          : "text-neutral-400 hover:text-white",
                      )}
                    >
                      Live console
                    </button>
                    <button
                      type="button"
                      role="tab"
                      id="sandbox-tab-credentials"
                      aria-selected={activeTab === "credentials"}
                      aria-controls="sandbox-panel-credentials"
                      onClick={() => setActiveTab("credentials")}
                      className={cn(
                        "button-xsm cursor-pointer rounded px-3 py-1 transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                        activeTab === "credentials"
                          ? "bg-[#313131] text-white"
                          : "text-neutral-400 hover:text-white",
                      )}
                    >
                      Ready credentials
                    </button>
                  </div>

                  <div className="caption-4 inline-flex items-center gap-2 font-mono tabular-nums text-neutral-400">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-[6px] w-[6px] shrink-0 rounded-full",
                        isReady
                          ? "bg-[#10B981]"
                          : "animate-pulse bg-neutral-500",
                      )}
                    />
                    <span className="text-neutral-300">
                      {isReady ? activeWorkload.nodeLabel : "Provisioning"}
                    </span>
                  </div>
                </div>

                {activeTab === "console" ? (
                  <div
                    role="tabpanel"
                    id="sandbox-panel-console"
                    aria-labelledby="sandbox-tab-console"
                    className="flex flex-1 flex-col justify-between"
                  >
                    {/* Streaming Logs + Command Output */}
                    <div
                      ref={logContainerRef}
                      aria-live="polite"
                      className="min-h-64 max-h-80 space-y-2 overflow-y-auto p-4 font-mono tabular-nums sm:p-6"
                    >
                      {activeWorkload.logs
                        .slice(0, visibleLogs)
                        .map((line, index) => (
                          <div
                            key={`${activeWorkload.id}-${index}`}
                            className="caption-4 flex items-start gap-2 break-words leading-relaxed"
                          >
                            <span className="shrink-0 text-neutral-500">
                              {line.time}
                            </span>
                            <span
                              className={
                                line.ready
                                  ? "text-white"
                                  : "text-neutral-300"
                              }
                            >
                              {line.ready && (
                                <span className="mr-2 text-[#10B981]">
                                  [READY]
                                </span>
                              )}
                              {line.text}
                            </span>
                          </div>
                        ))}

                      {history.map((entry) => (
                        <div key={entry.id} className="space-y-1 pt-2">
                          <div className="caption-4 flex items-center gap-2 break-all text-white">
                            <span className="shrink-0 text-neutral-500">
                              root@fra01:~#
                            </span>
                            <span>{entry.command}</span>
                          </div>
                          {entry.lines.map((out, idx) => (
                            <div
                              key={idx}
                              className="caption-4 break-words pl-3 text-neutral-400"
                            >
                              {out.ok && (
                                <span className="mr-2 text-[#10B981]">
                                  [OK]
                                </span>
                              )}
                              <span>{out.text}</span>
                            </div>
                          ))}
                        </div>
                      ))}

                      {/* Live Interactive Terminal Input */}
                      <form
                        onSubmit={handleCommandSubmit}
                        className="flex items-center gap-2 pt-3"
                      >
                        <label
                          htmlFor="sandbox-terminal-input"
                          className="caption-4 shrink-0 font-mono text-neutral-400"
                        >
                          root@fra01:~#
                        </label>
                        <input
                          id="sandbox-terminal-input"
                          type="text"
                          value={commandInput}
                          onChange={(e) => setCommandInput(e.target.value)}
                          placeholder="Type help, neofetch, htop, lsblk, or uname"
                          autoComplete="off"
                          autoCorrect="off"
                          autoCapitalize="off"
                          spellCheck={false}
                          className="body-3 sm:caption-4 min-w-0 flex-1 bg-transparent font-mono text-white placeholder:text-neutral-600 focus:outline-none"
                        />
                      </form>
                    </div>

                    {/* Quick Command Chips */}
                    <div className="flex flex-wrap items-center gap-2 border-t border-[#272727] bg-[#181818] px-4 py-3">
                      <span className="caption-5 font-mono text-neutral-500">
                        Try:
                      </span>
                      {QUICK_COMMANDS.map((cmd) => (
                        <button
                          key={cmd}
                          type="button"
                          onClick={() => runCommand(cmd)}
                          className="caption-4 cursor-pointer rounded border border-[#272727] bg-black px-2 py-1 font-mono text-neutral-300 transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                        >
                          {cmd}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div
                    role="tabpanel"
                    id="sandbox-panel-credentials"
                    aria-labelledby="sandbox-tab-credentials"
                    className="flex flex-1 flex-col justify-between gap-6 p-4 sm:p-6"
                  >
                    {/* Discord DM Delivery Status */}
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#272727] bg-[#181818] px-4 py-3">
                      <div className="caption-4 inline-flex items-center gap-2 font-mono">
                        <span className="text-[#10B981]">[OK]</span>
                        <span className="text-white">
                          {activeWorkload.credentials.deliveryNote}
                        </span>
                      </div>
                      <span className="caption-5 font-mono text-neutral-400">
                        {activeWorkload.title}
                      </span>
                    </div>

                    {/* Structured Credentials */}
                    <dl className="divide-y divide-[#272727] rounded-lg border border-[#272727] bg-[#181818]">
                      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                        <dt className="caption-4 text-neutral-400">
                          {activeWorkload.credentials.urlLabel}
                        </dt>
                        <dd className="flex min-w-0 items-center gap-2">
                          <span className="caption-4 break-all font-mono text-white">
                            {activeWorkload.credentials.urlValue}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              copyValue(
                                "url",
                                activeWorkload.credentials.urlValue,
                              )
                            }
                            aria-label="Copy panel URL"
                            className="caption-5 inline-flex shrink-0 cursor-pointer items-center gap-1 rounded border border-[#272727] bg-black px-2 py-1 font-mono text-neutral-300 transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                          >
                            {copiedKey === "url" ? (
                              <>
                                <Check
                                  className="h-3 w-3 text-white"
                                  weight="regular"
                                  aria-hidden="true"
                                />
                                <span className="text-white">Copied</span>
                              </>
                            ) : (
                              <Copy
                                className="h-3 w-3"
                                weight="regular"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        </dd>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                        <dt className="caption-4 text-neutral-400">
                          {activeWorkload.credentials.emailLabel}
                        </dt>
                        <dd className="flex min-w-0 items-center gap-2">
                          <span className="caption-4 break-all font-mono text-white">
                            {activeWorkload.credentials.emailValue}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              copyValue(
                                "email",
                                activeWorkload.credentials.emailValue,
                              )
                            }
                            aria-label="Copy admin email"
                            className="caption-5 inline-flex shrink-0 cursor-pointer items-center gap-1 rounded border border-[#272727] bg-black px-2 py-1 font-mono text-neutral-300 transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                          >
                            {copiedKey === "email" ? (
                              <>
                                <Check
                                  className="h-3 w-3 text-white"
                                  weight="regular"
                                  aria-hidden="true"
                                />
                                <span className="text-white">Copied</span>
                              </>
                            ) : (
                              <Copy
                                className="h-3 w-3"
                                weight="regular"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        </dd>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                        <dt className="caption-4 text-neutral-400">Password</dt>
                        <dd className="flex min-w-0 items-center gap-2">
                          <span className="caption-4 font-mono tabular-nums text-white">
                            {showPassword
                              ? activeWorkload.credentials.passwordValue
                              : "••••••••••••"}
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                            className="caption-5 inline-flex shrink-0 cursor-pointer items-center gap-1 rounded border border-[#272727] bg-black px-2 py-1 font-mono text-neutral-300 transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                          >
                            {showPassword ? (
                              <EyeSlash
                                className="h-3 w-3"
                                weight="regular"
                                aria-hidden="true"
                              />
                            ) : (
                              <Eye
                                className="h-3 w-3"
                                weight="regular"
                                aria-hidden="true"
                              />
                            )}
                            <span>{showPassword ? "Hide" : "Show"}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              copyValue(
                                "password",
                                activeWorkload.credentials.passwordValue,
                              )
                            }
                            aria-label="Copy password"
                            className="caption-5 inline-flex shrink-0 cursor-pointer items-center gap-1 rounded border border-[#272727] bg-black px-2 py-1 font-mono text-neutral-300 transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                          >
                            {copiedKey === "password" ? (
                              <>
                                <Check
                                  className="h-3 w-3 text-white"
                                  weight="regular"
                                  aria-hidden="true"
                                />
                                <span className="text-white">Copied</span>
                              </>
                            ) : (
                              <Copy
                                className="h-3 w-3"
                                weight="regular"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        </dd>
                      </div>
                    </dl>

                    {/* Cloudflare Tunnel Ingress Routes */}
                    <div className="rounded-lg border border-[#272727] bg-[#181818] p-4">
                      <p className="caption-3 font-mono text-neutral-400">
                        Cloudflare Tunnel ingress routes
                      </p>
                      <div className="mt-3 divide-y divide-[#272727]">
                        {activeWorkload.credentials.routes.map((route) => (
                          <div
                            key={route.host}
                            className="flex flex-wrap items-center justify-between gap-2 py-2 font-mono first:pt-0 last:pb-0"
                          >
                            <span className="caption-4 break-all text-white">
                              {route.host}
                            </span>
                            <span className="caption-4 text-neutral-400">
                              {route.target} · {route.role}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
