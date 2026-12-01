"use client";

import {
  CheckCircleIcon,
  CommandLineIcon,
  CpuChipIcon,
  GlobeAltIcon,
  ServerStackIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { VERTEX_LINKS } from "@/lib/vertex-data";
import { VertexMark } from "@/components/vertex-logo";

type StackChoice = "pterodactyl" | "ubuntu";

const CAPABILITIES = [
  {
    icon: ServerStackIcon,
    title: "Proxmox VE KVM Dashboard",
    desc: "Instant power controls, live resource telemetry, and full root kernel isolation.",
  },
  {
    icon: CpuChipIcon,
    title: "1-Click Pterodactyl + Wings",
    desc: "Automated Nginx, PHP 8.3, MariaDB, Docker & Cloudflare Tunnel with zero SSH.",
  },
  {
    icon: GlobeAltIcon,
    title: "Zero-IPv4 SSH & Browser noVNC",
    desc: "Reach any VM immediately via ssh.vertexnodes.top, tmate, sshx, or built-in noVNC.",
  },
  {
    icon: CommandLineIcon,
    title: "Instant OS Reinstalls",
    desc: "Switch cleanly between Ubuntu 24.04, Debian 12, AlmaLinux 9, Alpine, or Arch.",
  },
] as const;

const BOOT_LOGS: Record<StackChoice, readonly { tag: string; line: string }[]> = {
  pterodactyl: [
    { tag: "proxmox", line: "Cloning ubuntu-24.04-cloud on Node DE-1 (Ryzen 9 5950X)..." },
    { tag: "proxmox", line: "Allocated 8 vCPU · 32 GB DDR4 ECC · 300 GB NVMe Gen4" },
    { tag: "qemu-ga", line: "QEMU Guest Agent ready — zero-SSH installer started" },
    { tag: "install", line: "Installing Nginx, PHP 8.3, MariaDB, Redis, Docker & Wings..." },
    { tag: "tunnel", line: "Cloudflare Tunnel active → panel.yourdomain.com -> localhost:80" },
    { tag: "tunnel", line: "Wings daemon mapped → node1.yourdomain.com -> localhost:8080" },
    { tag: "ready", line: "Live & Ready — admin login sent to Vertex Panel & Discord DM." },
  ],
  ubuntu: [
    { tag: "proxmox", line: "Provisioning bare-metal KVM VM on Node DE-1 (Frankfurt)..." },
    { tag: "proxmox", line: "Allocated 8 vCPU · 32 GB DDR4 ECC · 300 GB NVMe Gen4" },
    { tag: "cloud-init", line: "Applying Ubuntu 24.04 LTS root credentials & SSH keys..." },
    { tag: "qemu-ga", line: "Resized ext4 partition to 300 GB NVMe Gen4" },
    { tag: "ssh", line: "Reverse SSH active: ssh root@ssh.vertexnodes.top" },
    { tag: "novnc", line: "Browser noVNC console bound on dash.vertexnodes.top" },
    { tag: "ready", line: "Instance online — full root shell ready." },
  ],
};

export function VertexScrollConsole() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [stack, setStack] = useState<StackChoice>("pterodactyl");
  const [visibleLines, setVisibleLines] = useState(0);
  const hasAutoPlayedRef = useRef(false);

  // Auto-play the Weirdhost-style live boot sequence once when scrolled into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAutoPlayedRef.current) return;
        hasAutoPlayedRef.current = true;
        io.disconnect();
        timer = window.setTimeout(() => {
          setStep(2);
        }, 1200);
      },
      { threshold: 0.45 },
    );

    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  // Stream lines smoothly whenever entering Step 2
  useEffect(() => {
    if (step !== 2) return;
    const total = BOOT_LOGS[stack].length;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => setVisibleLines(total), 0);
      return () => window.clearTimeout(id);
    }

    const timers: number[] = [];
    timers.push(window.setTimeout(() => setVisibleLines(1), 40));
    for (let i = 2; i <= total; i++) {
      timers.push(window.setTimeout(() => setVisibleLines(i), i * 320));
    }
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [step, stack]);

  const handleSelectStack = (next: StackChoice) => {
    setStack(next);
    if (step === 2) {
      setVisibleLines(1);
    }
  };

  return (
    <section
      id="console"
      ref={sectionRef}
      data-hd-tone="dark"
      className="py-20 sm:py-28 border-t border-white/[0.08]"
      aria-labelledby="console-heading"
    >
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.88fr_1.12fr]">
        {/* Left: Weirdhost-simple headline + 4 clean bullets */}
        <div>
          <h2
            id="console-heading"
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            Built for root access,
            <br />
            not ticket queues.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/60">
            Pick an OS or 1-click app inside Vertex Panel. Your KVM server boots in seconds with browser console and tunnel access already wired up.
          </p>

          <ul className="mt-8 space-y-5">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <li key={cap.title} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200/15 bg-white/[0.04] text-blue-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-bold text-white">{cap.title}</h3>
                    <p className="mt-0.5 text-sm text-white/55">{cap.desc}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: Live auto-streaming interactive Vertex Panel console */}
        <div className="vh-glass-card vh-rounded overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0b0d16] px-5 py-4">
            <div className="flex items-center gap-2.5">
              <VertexMark className="h-4 w-4 text-blue-400" />
              <span className="text-sm font-bold text-white">
                {step === 1 ? "Deploy KVM VPS" : "vm-4182 · Node DE-1"}
              </span>
            </div>

            <div className="inline-flex items-center rounded-full border border-white/10 bg-black/50 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setStep(1)}
                className={cn(
                  "cursor-pointer rounded-full px-3.5 py-1.5 transition-all",
                  step === 1
                    ? "bg-blue-600 text-white"
                    : "text-white/60 hover:text-white",
                )}
              >
                1. Pick Stack
              </button>
              <button
                type="button"
                onClick={() => setStep(2)}
                className={cn(
                  "cursor-pointer rounded-full px-3.5 py-1.5 transition-all",
                  step === 2
                    ? "bg-blue-600 text-white"
                    : "text-white/60 hover:text-white",
                )}
              >
                2. Live Output
              </button>
            </div>
          </div>

          <div className="flex min-h-[380px] flex-col justify-between p-6">
            {step === 1 ? (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleSelectStack("pterodactyl")}
                    className={cn(
                      "cursor-pointer rounded-2xl border p-5 text-left transition-all",
                      stack === "pterodactyl"
                        ? "border-blue-500 bg-blue-600/15"
                        : "border-white/10 bg-black/35 hover:border-white/25",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-blue-300">1-Click App</span>
                      <CheckCircleIcon
                        className={cn(
                          "h-5 w-5",
                          stack === "pterodactyl" ? "text-blue-400" : "text-white/20",
                        )}
                      />
                    </div>
                    <h4 className="mt-3 text-base font-bold text-white">
                      Pterodactyl + Wings
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                      Full game panel &amp; Wings daemon exposed over Cloudflare Zero Trust. No IPv4 required.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectStack("ubuntu")}
                    className={cn(
                      "cursor-pointer rounded-2xl border p-5 text-left transition-all",
                      stack === "ubuntu"
                        ? "border-blue-500 bg-blue-600/15"
                        : "border-white/10 bg-black/35 hover:border-white/25",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-blue-300">Ubuntu 24.04 LTS</span>
                      <CheckCircleIcon
                        className={cn(
                          "h-5 w-5",
                          stack === "ubuntu" ? "text-blue-400" : "text-white/20",
                        )}
                      />
                    </div>
                    <h4 className="mt-3 text-base font-bold text-white">
                      Clean KVM Linux VPS
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                      Bare-metal Ryzen 9 5950X instance with full root SSH relay, Docker, and Proxmox noVNC.
                    </p>
                  </button>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <p className="font-mono text-xs text-white/55">
                    {stack === "pterodactyl"
                      ? "panel.yourdomain.com → localhost:80"
                      : "ssh root@ssh.vertexnodes.top"}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="vh-btn-primary cursor-pointer px-5 py-2.5 text-xs"
                  >
                    Deploy Now →
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex-1 rounded-xl border border-white/10 bg-[#05060a] p-4 font-mono text-xs leading-relaxed space-y-2.5">
                  {BOOT_LOGS[stack].slice(0, Math.max(1, visibleLines)).map((entry, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          "shrink-0 font-bold",
                          entry.tag === "ready" ? "text-blue-400" : "text-white/45",
                        )}
                      >
                        [{entry.tag}]
                      </span>
                      <span className="text-white/85 break-words">{entry.line}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#05060a] px-4 py-3">
                  <span className="font-mono text-xs text-white/55">
                    root@vertex-de1:~# <span className="inline-block h-3.5 w-1.5 animate-pulse bg-blue-400 align-middle" />
                  </span>
                  <a
                    href={VERTEX_LINKS.panel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-blue-400 hover:text-blue-300"
                  >
                    Open Real Panel →
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
