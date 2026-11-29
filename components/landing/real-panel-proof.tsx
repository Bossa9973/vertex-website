"use client";

import {
  ArrowPathIcon,
  CheckCircleIcon,
  CheckIcon,
  ClipboardDocumentIcon,
  ClockIcon,
  CommandLineIcon,
  EyeIcon,
  EyeSlashIcon,
  PlayIcon,
} from "@heroicons/react/24/outline";
import { useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { VERTEX_LINKS } from "@/lib/vertex-data";

type SshRelayId = "sish" | "tmate" | "sshx";

const FLEET_DEMO = {
  hostname: "vps-medium-01",
  regionCode: "de",
  regionName: "DE-1 Frankfurt",
  internalIp: "10.42.8.14",
  specs: "8 vCPU / 32 GB DDR4 / 300 GB NVMe",
  renewalLeft: "68h 14m",
} as const;

const PTERO_STAGES = [
  { id: "queued", label: "Queued" },
  { id: "preparing", label: "Preparing" },
  { id: "installing", label: "Installing" },
  { id: "ready", label: "Live & ready" },
] as const;

const PTERO_DEMO = {
  panelUrl: "https://panel.demo.vertexnodes.top",
  adminPassword: "Vtx#9kP2-mQ7xR4nL",
} as const;

const SSH_RELAYS: readonly {
  id: SshRelayId;
  label: string;
  command: string;
  note: string;
}[] = [
  {
    id: "sish",
    label: "sish",
    command: `ssh root@${VERTEX_LINKS.sshHost}`,
    note: "Always-on reverse SSH relay across Zero-IPv4 NAT hosts.",
  },
  {
    id: "tmate",
    label: "tmate.io",
    command: "ssh ro-7k4m9x2p@nyc1.tmate.io",
    note: "On-demand root shell with 7-layer 1-click repair.",
  },
  {
    id: "sshx",
    label: "sshx",
    command: "curl -sSf https://sshx.io/get | sh -s run",
    note: "Encrypted multi-cursor web shell spawned via QEMU Guest Agent.",
  },
] as const;

function legacyCopy(text: string): boolean {
  if (typeof document === "undefined") return false;
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => legacyCopy(text));
  }
  return Promise.resolve(legacyCopy(text));
}

export function RealPanelProof() {
  const prefersReducedMotion = useReducedMotion();

  const [ipRevealed, setIpRevealed] = useState<boolean>(false);
  const [pteroStage, setPteroStage] = useState<number>(3);
  const [pteroRunning, setPteroRunning] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [relayId, setRelayId] = useState<SshRelayId>("sish");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const stageTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const clearStageTimer = useCallback(() => {
    if (stageTimerRef.current !== null) {
      window.clearTimeout(stageTimerRef.current);
      stageTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearStageTimer();
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, [clearStageTimer]);

  const handleCopy = useCallback((key: string, value: string) => {
    void copyText(value).then((ok) => {
      if (!ok) return;
      setCopiedKey(key);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
        copyTimerRef.current = null;
      }, 2000);
    });
  }, []);

  const handleReplayPtero = useCallback(() => {
    clearStageTimer();
    setPteroStage(0);
    setPteroRunning(true);

    const stepDelay = prefersReducedMotion ? 220 : 850;
    const advance = (current: number) => {
      stageTimerRef.current = window.setTimeout(() => {
        const next = current + 1;
        setPteroStage(next);
        if (next >= PTERO_STAGES.length - 1) {
          setPteroRunning(false);
          stageTimerRef.current = null;
        } else {
          advance(next);
        }
      }, stepDelay);
    };

    advance(0);
  }, [clearStageTimer, prefersReducedMotion]);

  const handleSelectStage = useCallback(
    (index: number) => {
      clearStageTimer();
      setPteroRunning(false);
      setPteroStage(index);
    },
    [clearStageTimer],
  );

  const pteroComplete = !pteroRunning && pteroStage === PTERO_STAGES.length - 1;
  const maskedPassword = "•".repeat(PTERO_DEMO.adminPassword.length);
  const activeRelay =
    SSH_RELAYS.find((relay) => relay.id === relayId) ?? SSH_RELAYS[0];

  return (
    <section
      aria-labelledby="real-panel-proof-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Header */}
      <div data-reveal="" className="max-w-2xl">
        <h2
          id="real-panel-proof-heading"
          className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
        >
          Real software. Built in-house.
        </h2>
        <p className="mt-3 text-base leading-relaxed text-neutral-400">
          Custom Proxmox KVM automation and 1-click Zero-IPv4 tooling — try
          three live slices from Vertex Panel below.
        </p>
      </div>

      {/* Connected 3-Panel Architectural Vertex Panel Glass Container */}
      <div
        data-reveal="fade"
        className="relative mt-10 grid grid-cols-1 divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.09] border-t-blue-500/40 bg-neutral-900/65 shadow-[0px_0px_90px_-30px_rgba(37,99,235,0.3)] backdrop-blur-xl lg:grid-cols-3 lg:divide-x lg:divide-y-0"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent"
          aria-hidden="true"
        />

        {/* Slice 1 — Active Fleet Row (ActiveServicesTable.tsx craft) */}
        <div className="relative z-10 flex flex-col justify-between gap-5 p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-white">Active fleet</h3>
              <span className="font-mono text-xs text-neutral-400">
                Live row
              </span>
            </div>

            {/* Interactive h-14 Fleet Row with 2px Cobalt Left Hover Bar */}
            <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-black/60">
              <div className="group relative flex h-14 items-center justify-between gap-3 px-3.5 transition-colors duration-150 hover:bg-white/[0.04]">
                <span
                  className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] bg-blue-500 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="flex min-w-0 items-center gap-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://flagcdn.com/${FLEET_DEMO.regionCode}.svg`}
                    alt={FLEET_DEMO.regionName}
                    width={18}
                    height={18}
                    loading="lazy"
                    className="h-4 w-4 shrink-0 rounded-full border border-neutral-700 object-cover"
                  />
                  <span className="truncate font-mono text-xs font-medium text-white">
                    {FLEET_DEMO.hostname}
                  </span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                    aria-hidden="true"
                  />
                  <span>Active (72h)</span>
                </span>
              </div>

              {/* Click-to-Reveal Blurred IP + Renewal Countdown */}
              <div className="space-y-2.5 border-t border-white/[0.08] px-3.5 py-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-neutral-400">Internal IP</span>
                  {ipRevealed ? (
                    <div className="inline-flex items-center gap-1.5">
                      <span className="font-mono tabular-nums text-neutral-100">
                        {FLEET_DEMO.internalIp}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy("fleet-ip", FLEET_DEMO.internalIp)
                        }
                        aria-label="Copy internal IP"
                        className="inline-flex cursor-pointer items-center text-neutral-400 transition-colors hover:text-white"
                      >
                        {copiedKey === "fleet-ip" ? (
                          <CheckIcon
                            className="h-3.5 w-3.5 text-emerald-400"
                            aria-hidden="true"
                          />
                        ) : (
                          <ClipboardDocumentIcon
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIpRevealed(false)}
                        aria-label="Hide internal IP"
                        className="inline-flex cursor-pointer items-center text-neutral-400 transition-colors hover:text-white"
                      >
                        <EyeSlashIcon
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIpRevealed(true)}
                      aria-label="Reveal internal IP address"
                      className="cursor-pointer font-mono text-xs tabular-nums text-neutral-300 blur-[3px] transition-all duration-150 select-none hover:text-white hover:blur-none"
                    >
                      {FLEET_DEMO.internalIp}
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-neutral-400">Activity check</span>
                  <span className="font-mono tabular-nums text-neutral-200">
                    {FLEET_DEMO.renewalLeft}
                  </span>
                </div>

                <div className="border-t border-white/[0.06] pt-2 font-mono text-[11px] tabular-nums text-neutral-400">
                  {FLEET_DEMO.specs}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/[0.06] pt-4 text-xs">
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-neutral-300 transition-colors hover:text-blue-400"
            >
              Manage servers in Vertex Panel
            </a>
          </div>
        </div>

        {/* Slice 2 — 1-Click Pterodactyl (PterodactylDeployCard.tsx craft) */}
        <div className="relative z-10 flex flex-col justify-between gap-5 p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-white">
                1-Click Pterodactyl
              </h3>
              <button
                type="button"
                onClick={handleReplayPtero}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 bg-black/60 px-2.5 py-1 text-xs font-medium text-neutral-200 transition-colors hover:border-blue-500/50 hover:text-white"
              >
                <PlayIcon
                  className="h-3 w-3 text-blue-400"
                  aria-hidden="true"
                />
                <span>{pteroRunning ? "Restart" : "Replay"}</span>
              </button>
            </div>

            {/* Compact 4-Stage QEMU Guest Agent Stepper */}
            <ol
              className="mt-4 grid grid-cols-2 gap-1.5"
              aria-label="Pterodactyl deployment progress"
            >
              {PTERO_STAGES.map((stage, idx) => {
                const done =
                  idx < pteroStage ||
                  (idx === PTERO_STAGES.length - 1 && pteroComplete);
                const active = idx === pteroStage && !pteroComplete;
                const selected = idx === pteroStage;

                return (
                  <li key={stage.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectStage(idx)}
                      aria-current={selected ? "step" : undefined}
                      className={cn(
                        "flex w-full cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-left text-[11px] transition-colors",
                        selected
                          ? "border-blue-500/60 bg-blue-950/30 text-white"
                          : "border-white/[0.08] bg-black/50 text-neutral-400 hover:border-white/15",
                      )}
                    >
                      <span className="shrink-0" aria-hidden="true">
                        {done ? (
                          <CheckCircleIcon className="h-3.5 w-3.5 text-emerald-400" />
                        ) : active ? (
                          <ArrowPathIcon
                            className={cn(
                              "h-3.5 w-3.5 text-blue-400",
                              pteroRunning &&
                                !prefersReducedMotion &&
                                "animate-spin",
                            )}
                          />
                        ) : (
                          <ClockIcon className="h-3.5 w-3.5 text-neutral-600" />
                        )}
                      </span>
                      <span className="truncate font-medium">
                        {stage.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Saved Panel Credentials Inset Well */}
            <div className="mt-3 rounded-xl border border-white/10 bg-black/60 p-3.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-neutral-400">Panel URL</span>
                <button
                  type="button"
                  onClick={() => handleCopy("ptero-url", PTERO_DEMO.panelUrl)}
                  aria-label="Copy Panel URL"
                  className="inline-flex cursor-pointer items-center gap-1 text-neutral-400 transition-colors hover:text-white"
                >
                  {copiedKey === "ptero-url" ? (
                    <CheckIcon
                      className="h-3.5 w-3.5 text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <ClipboardDocumentIcon
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>
              <p className="mt-1 truncate font-mono text-blue-300">
                {PTERO_DEMO.panelUrl}
              </p>

              <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5">
                <span className="text-neutral-400">Admin password</span>
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword
                        ? "Hide admin password"
                        : "Reveal admin password"
                    }
                    aria-pressed={showPassword}
                    className="inline-flex cursor-pointer items-center text-neutral-400 transition-colors hover:text-white"
                  >
                    {showPassword ? (
                      <EyeSlashIcon
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <EyeIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy("ptero-pass", PTERO_DEMO.adminPassword)
                    }
                    aria-label="Copy admin password"
                    className="inline-flex cursor-pointer items-center text-neutral-400 transition-colors hover:text-white"
                  >
                    {copiedKey === "ptero-pass" ? (
                      <CheckIcon
                        className="h-3.5 w-3.5 text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <ClipboardDocumentIcon
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </div>
              </div>
              <p className="mt-1 truncate font-mono text-white">
                {showPassword ? PTERO_DEMO.adminPassword : maskedPassword}
              </p>

              <p className="mt-2.5 border-t border-white/[0.06] pt-2 font-mono text-[11px] tabular-nums text-neutral-400">
                Cloudflare Tunnel: localhost:80 / 8080
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-white/[0.06] pt-4 text-xs">
            <Link
              href="/apps"
              className="font-medium text-neutral-300 transition-colors hover:text-blue-400"
            >
              1-Click Apps
            </Link>
            <Link
              href="/guides#pterodactyl"
              className="font-medium text-neutral-400 transition-colors hover:text-white"
            >
              Pterodactyl guide
            </Link>
          </div>
        </div>

        {/* Slice 3 — Zero-IPv4 SSH (ServerTerminalBlock.tsx craft) */}
        <div className="relative z-10 flex flex-col justify-between gap-5 p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-white">
                Zero-IPv4 access
              </h3>
              <div
                role="tablist"
                aria-label="Zero-IPv4 SSH relay method"
                className="inline-flex items-center gap-0.5 rounded-lg border border-white/10 bg-black/60 p-0.5"
              >
                {SSH_RELAYS.map((relay) => {
                  const selected = relay.id === activeRelay.id;
                  return (
                    <button
                      key={relay.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setRelayId(relay.id)}
                      className={cn(
                        "cursor-pointer rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors",
                        selected
                          ? "bg-blue-600 text-white"
                          : "text-neutral-400 hover:text-white",
                      )}
                    >
                      {relay.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Inset Command Well */}
            <div className="mt-4 rounded-xl border border-white/10 bg-black/60 p-3.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-neutral-200">
                  <CommandLineIcon
                    className="h-4 w-4 text-blue-400"
                    aria-hidden="true"
                  />
                  <span>Active command</span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(`ssh-${activeRelay.id}`, activeRelay.command)
                  }
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-white/10 bg-neutral-900 px-2 py-0.5 text-[11px] font-medium text-neutral-200 transition-colors hover:border-blue-500/50 hover:text-white"
                >
                  {copiedKey === `ssh-${activeRelay.id}` ? (
                    <>
                      <CheckIcon
                        className="h-3.5 w-3.5 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <ClipboardDocumentIcon
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-2.5 overflow-x-auto rounded-lg border border-white/[0.08] bg-neutral-950 px-3 py-2">
                <code className="block whitespace-nowrap font-mono text-xs text-blue-300 select-all">
                  {activeRelay.command}
                </code>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-neutral-400">
                {activeRelay.note}
              </p>

              <p className="mt-2.5 border-t border-white/[0.06] pt-2 text-[11px] text-neutral-300">
                Built-in Proxmox noVNC &amp; xTerm.js
              </p>
            </div>
          </div>

          <div className="border-t border-white/[0.06] pt-4 text-xs">
            <Link
              href="/apps#zero-ipv4-ssh"
              className="font-medium text-neutral-300 transition-colors hover:text-blue-400"
            >
              All Zero-IPv4 access options
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
