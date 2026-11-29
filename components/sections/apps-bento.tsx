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
import {
  type CSSProperties,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import { ONE_CLICK_APPS, VERTEX_LINKS } from "@/lib/vertex-data";

type SshMethodId = "sish" | "tmate" | "sshx";

const PTERO_STAGES = [
  { id: "queued", label: "Order queued" },
  { id: "preparing", label: "Preparing VPS" },
  { id: "installing", label: "Installing" },
  { id: "ready", label: "Live & ready" },
] as const;

const PTERO_CREDENTIALS = {
  panelUrl: "https://panel.demo.vertexnodes.top",
  adminEmail: "admin@vertexnodes.top",
  adminPassword: "Vtx#9kP2-mQ7xR4nL",
  routes: [
    {
      hostname: "panel.demo.vertexnodes.top",
      target: "http://localhost:80",
    },
    {
      hostname: "node1.demo.vertexnodes.top",
      target: "http://localhost:8080",
    },
  ],
} as const;

const SSH_METHODS: readonly {
  id: SshMethodId;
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
    note: "On-demand root shell with automated 7-layer 1-click repair.",
  },
  {
    id: "sshx",
    label: "sshx",
    command: "curl -sSf https://sshx.io/get | sh -s run",
    note: "Encrypted multi-cursor browser terminal spawned via QEMU Guest Agent.",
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

export function AppsBento() {
  const prefersReducedMotion = useReducedMotion();
  const [ptero, incus, sshApp, eon] = ONE_CLICK_APPS;

  const [pteroStage, setPteroStage] = useState<number>(3);
  const [pteroRunning, setPteroRunning] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [sshMethodId, setSshMethodId] = useState<SshMethodId>("sish");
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
  const maskedPassword = "•".repeat(PTERO_CREDENTIALS.adminPassword.length);
  const activeSsh =
    SSH_METHODS.find((m) => m.id === sshMethodId) ?? SSH_METHODS[0];

  return (
    <section
      aria-labelledby="apps-bento-heading"
      className="relative border-t border-line py-24 sm:py-32"
    >
      <div className="container-page">
        {/* Header */}
        <div
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          data-reveal=""
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-accent">
              Zero-IPv4 automation
            </p>
            <h2
              id="apps-bento-heading"
              className="mt-2.5 text-headline font-semibold text-text"
            >
              1-Click Apps built for NAT &amp; Zero-IPv4 hosts.
            </h2>
            <p className="mt-4 text-lede text-muted">
              No manual port forwarding, no Certbot headaches, and no SSH
              bootstrapping. QEMU Guest Agent injects complete stacks straight
              into your KVM instance.
            </p>
          </div>

          <Link
            href="/apps"
            className="panel-btn-secondary inline-flex h-11 shrink-0 items-center self-start px-5 text-sm font-semibold transition-colors hover:border-line-strong hover:bg-surface md:self-auto"
          >
            Explore All 1-Click Apps
          </Link>
        </div>

        {/* Asymmetric 12-Col Bento Grid (7/5, 5/7) */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Card 1: Interactive Pterodactyl + Cloudflare Tunnel (7 cols) */}
          <article
            data-reveal="fade"
            className="plate-card relative flex flex-col justify-between overflow-hidden border-t-blue-500/35 p-6 sm:p-8 md:col-span-7"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs font-medium text-success">
                  {ptero.badge}
                </span>
                <button
                  type="button"
                  onClick={handleReplayPtero}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-medium text-text transition-colors hover:border-blue-500/50"
                >
                  <PlayIcon
                    className="h-3.5 w-3.5 text-accent"
                    aria-hidden="true"
                  />
                  <span>{pteroRunning ? "Restart" : "Replay"}</span>
                </button>
              </div>

              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-text">
                {ptero.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {ptero.summary}
              </p>

              {/* Compact Interactive 4-Stage QEMU Guest Agent Pipeline */}
              <ol
                className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4"
                aria-label="Pterodactyl 1-click installation pipeline"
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
                          "flex w-full cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition-colors",
                          selected
                            ? "border-blue-500/60 bg-blue-950/30 text-text"
                            : "border-line bg-surface/80 text-muted hover:border-line-strong",
                        )}
                      >
                        <span className="shrink-0" aria-hidden="true">
                          {done ? (
                            <CheckCircleIcon className="h-3.5 w-3.5 text-success" />
                          ) : active ? (
                            <ArrowPathIcon
                              className={cn(
                                "h-3.5 w-3.5 text-accent",
                                pteroRunning &&
                                  !prefersReducedMotion &&
                                  "animate-spin",
                              )}
                            />
                          ) : (
                            <ClockIcon className="h-3.5 w-3.5 text-faint" />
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
              <div className="mt-4 rounded-xl border border-line bg-black/55 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5 text-xs">
                  <span className="font-semibold text-text">
                    Saved Panel Credentials
                  </span>
                  <span className="font-mono tabular-nums text-muted">
                    {pteroComplete
                      ? "Ready"
                      : `Stage ${pteroStage + 1}/${PTERO_STAGES.length}`}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {/* Panel URL */}
                  <div className="rounded-lg border border-line bg-surface/75 px-3 py-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-muted">
                      <span>Panel URL</span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy("ptero-url", PTERO_CREDENTIALS.panelUrl)
                        }
                        aria-label="Copy Panel URL"
                        className="inline-flex cursor-pointer items-center gap-1 text-muted transition-colors hover:text-text"
                      >
                        {copiedKey === "ptero-url" ? (
                          <CheckIcon
                            className="h-3.5 w-3.5 text-success"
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
                    <p className="mt-1 truncate font-mono text-xs text-accent-soft">
                      {PTERO_CREDENTIALS.panelUrl}
                    </p>
                  </div>

                  {/* Admin Password (Maskable) */}
                  <div className="rounded-lg border border-line bg-surface/75 px-3 py-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-muted">
                      <span>Admin password</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={
                            showPassword
                              ? "Hide admin password"
                              : "Reveal admin password"
                          }
                          aria-pressed={showPassword}
                          className="inline-flex cursor-pointer items-center text-muted transition-colors hover:text-text"
                        >
                          {showPassword ? (
                            <EyeSlashIcon
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <EyeIcon
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              "ptero-pass",
                              PTERO_CREDENTIALS.adminPassword,
                            )
                          }
                          aria-label="Copy admin password"
                          className="inline-flex cursor-pointer items-center text-muted transition-colors hover:text-text"
                        >
                          {copiedKey === "ptero-pass" ? (
                            <CheckIcon
                              className="h-3.5 w-3.5 text-success"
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
                    <p className="mt-1 truncate font-mono text-xs text-text">
                      {showPassword
                        ? PTERO_CREDENTIALS.adminPassword
                        : maskedPassword}
                    </p>
                  </div>
                </div>

                {/* Cloudflare Tunnel Routes */}
                <div className="mt-3 flex flex-col gap-1.5 border-t border-line pt-2.5 font-mono text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
                  {PTERO_CREDENTIALS.routes.map((route) => (
                    <div
                      key={route.hostname}
                      className="flex min-w-0 items-center justify-between gap-2 sm:justify-start"
                    >
                      <span className="truncate text-text/80">
                        {route.hostname}
                      </span>
                      <span className="shrink-0 tabular-nums text-accent-soft">
                        {route.target}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-6 flex flex-wrap items-center gap-5 pt-2">
              <Link
                href="/guides#pterodactyl"
                className="text-sm font-semibold text-accent transition-colors hover:text-accent-soft"
              >
                Read step-by-step guide
              </Link>
              <Link
                href="/apps"
                className="text-sm font-medium text-muted transition-colors hover:text-text"
              >
                App details
              </Link>
            </div>
          </article>

          {/* Card 2: Incus VPS Discord Bot + VMGuard (5 cols) */}
          <article
            data-reveal="fade"
            style={{ "--delay": "70ms" } as CSSProperties}
            className="plate-card relative flex flex-col justify-between overflow-hidden border-t-blue-500/30 p-6 sm:p-8 md:col-span-5"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-medium text-bolts">
                  {incus.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-success">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-success"
                    aria-hidden="true"
                  />
                  <span>VMGuard Active</span>
                </span>
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-[-0.025em] text-text">
                {incus.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {incus.summary}
              </p>

              <ul className="mt-5 space-y-2.5 text-xs text-muted">
                {incus.bullets.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bolts"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl border border-line bg-black/50 px-3.5 py-2.5 font-mono text-xs text-muted">
                <span className="text-text">/create</span>,{" "}
                <span className="text-text">/manage</span> &amp;{" "}
                <span className="text-accent-soft">
                  journalctl -u vertex-incus-bot -f
                </span>
              </div>
            </div>

            <div className="relative z-10 mt-6 pt-2">
              <Link
                href="/apps#incus-bot"
                className="text-sm font-semibold text-text transition-colors hover:text-accent"
              >
                See Incus + VMGuard stack
              </Link>
            </div>
          </article>

          {/* Card 3: Interactive Zero-IPv4 SSH & Browser Access (5 cols) */}
          <article
            data-reveal="fade"
            style={{ "--delay": "120ms" } as CSSProperties}
            className="plate-card relative flex flex-col justify-between overflow-hidden border-t-blue-500/30 p-6 sm:p-8 md:col-span-5"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium text-muted">
                  {sshApp.badge}
                </span>
                <div
                  role="tablist"
                  aria-label="Zero-IPv4 SSH method"
                  className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface p-0.5"
                >
                  {SSH_METHODS.map((method) => {
                    const selected = method.id === activeSsh.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setSshMethodId(method.id)}
                        className={cn(
                          "cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors",
                          selected
                            ? "bg-blue-600 text-white"
                            : "text-muted hover:text-text",
                        )}
                      >
                        {method.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-[-0.025em] text-text">
                {sshApp.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {sshApp.summary}
              </p>

              {/* Interactive SSH Command Well */}
              <div className="mt-5 rounded-xl border border-line bg-black/55 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-text">
                    <CommandLineIcon
                      className="h-4 w-4 text-accent"
                      aria-hidden="true"
                    />
                    <span>Active command</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(`ssh-${activeSsh.id}`, activeSsh.command)
                    }
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-line bg-surface px-2 py-0.5 text-[11px] font-medium text-text transition-colors hover:border-blue-500/50"
                  >
                    {copiedKey === `ssh-${activeSsh.id}` ? (
                      <>
                        <CheckIcon
                          className="h-3.5 w-3.5 text-success"
                          aria-hidden="true"
                        />
                        <span className="text-success">Copied</span>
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

                <div className="mt-2.5 overflow-x-auto rounded-lg border border-line bg-surface px-3 py-2">
                  <code className="block whitespace-nowrap font-mono text-xs text-accent-soft select-all">
                    {activeSsh.command}
                  </code>
                </div>
                <p className="mt-2 text-xs text-muted">{activeSsh.note}</p>
              </div>
            </div>

            <div className="relative z-10 mt-6 pt-2">
              <Link
                href="/apps#zero-ipv4-ssh"
                className="text-sm font-semibold text-text transition-colors hover:text-accent"
              >
                sish, tmate &amp; noVNC access
              </Link>
            </div>
          </article>

          {/* Card 4: Eon AI & CLI (7 cols) */}
          <article
            data-reveal="fade"
            style={{ "--delay": "170ms" } as CSSProperties}
            className="plate-card relative flex flex-col justify-between overflow-hidden border-t-blue-500/30 p-6 sm:p-8 md:col-span-7"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-medium text-accent">
                  {eon.badge}
                </span>
                <span className="font-mono text-[11px] text-muted">
                  dash.vertexnodes.top/device
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-text">
                {eon.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {eon.summary}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-row border border-line bg-surface/80 p-3.5">
                  <div className="font-mono text-sm font-semibold tabular-nums text-text">
                    24/7 AI
                  </div>
                  <div className="mt-0.5 text-xs text-muted">
                    Discord KB troubleshooting
                  </div>
                </div>
                <div className="rounded-row border border-line bg-surface/80 p-3.5">
                  <div className="font-mono text-sm font-semibold tabular-nums text-text">
                    10 Free LLMs
                  </div>
                  <div className="mt-0.5 text-xs text-muted">
                    + 2 Pro models for paid VPS
                  </div>
                </div>
                <div className="rounded-row border border-line bg-surface/80 p-3.5">
                  <div className="font-mono text-sm font-semibold text-text">
                    /device Auth
                  </div>
                  <div className="mt-0.5 text-xs text-muted">
                    OAuth flow for Eon CLI
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-6 pt-2">
              <Link
                href="/apps#eon-ai"
                className="text-sm font-semibold text-accent transition-colors hover:text-accent-soft"
              >
                Explore Eon AI &amp; CLI
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
