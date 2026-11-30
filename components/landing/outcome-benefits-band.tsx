"use client";

import {
  Check,
  CheckCircle,
  Copy,
  Cpu,
  Eye,
  EyeSlash,
  HardDrives,
  PlugsConnected,
  TerminalWindow,
} from "@phosphor-icons/react";
import { type ComponentType, type KeyboardEvent, useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { cn } from "@/lib/utils";
import { VERTEX_LINKS } from "@/lib/vertex-data";

interface OutcomeBullet {
  title: string;
  detail: string;
  Icon: ComponentType<{ className?: string; weight?: "regular"; "aria-hidden"?: boolean }>;
}

const OUTCOME_BULLETS: readonly OutcomeBullet[] = [
  {
    title: "No more out of memory crashes",
    detail:
      "Start at 13 GB DDR4 ECC and scale to 96 GB so heavy Minecraft modpacks, Rust worlds, and databases stay online.",
    Icon: Cpu,
  },
  {
    title: "Launch Pterodactyl in one click",
    detail:
      "QEMU Guest Agent installs Nginx, MariaDB, Redis, Panel, Wings, and cloudflared automatically from the deploy screen.",
    Icon: HardDrives,
  },
  {
    title: "Full root access behind NAT",
    detail:
      "Open a root shell immediately over outbound SSH, tmate, sshx, or built in Proxmox noVNC without port forwarding.",
    Icon: TerminalWindow,
  },
  {
    title: "Upgrade when you need public ports",
    detail:
      "Move to dedicated IPv4 tiers from $14 a month in crypto with unrestricted ports and zero 72 hour activity checks.",
    Icon: PlugsConnected,
  },
];

interface InstallerStep {
  service: string;
  detail: string;
  elapsed: string;
}

const INSTALLER_STEPS: readonly InstallerStep[] = [
  { service: "Nginx 1.24", detail: "Reverse proxy configured", elapsed: "04s" },
  { service: "MariaDB 10.11", detail: "Database schema initialized", elapsed: "11s" },
  { service: "Redis 7", detail: "Session and queue cache online", elapsed: "14s" },
  { service: "PHP 8.3", detail: "FPM worker pool started", elapsed: "21s" },
  { service: "Docker Engine", detail: "Container runtime active", elapsed: "33s" },
  { service: "Pterodactyl Panel + Wings", detail: "Node daemon paired", elapsed: "46s" },
  { service: "cloudflared Tunnel", detail: "Zero Trust connector healthy", elapsed: "52s" },
];

type PreviewTabId = "installing" | "ready";

const PREVIEW_TABS: readonly { id: PreviewTabId; label: string }[] = [
  { id: "installing", label: "Live installer" },
  { id: "ready", label: "Ready credentials" },
];

const SSH_COMMAND = `ssh ${VERTEX_LINKS.sshHost}`;
const SAMPLE_PASSWORD = "Vx9mK2pL8qR4";

export function OutcomeBenefitsBand() {
  const [activeTabId, setActiveTabId] = useState<PreviewTabId>("installing");
  const [sshCopyState, setSshCopyState] = useState<"idle" | "copied" | "error">("idle");
  const [passwordCopyState, setPasswordCopyState] = useState<"idle" | "copied" | "error">("idle");
  const [showPassword, setShowPassword] = useState(false);

  const sshTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const passwordTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    return () => {
      if (sshTimerRef.current) clearTimeout(sshTimerRef.current);
      if (passwordTimerRef.current) clearTimeout(passwordTimerRef.current);
    };
  }, []);

  const handleCopySsh = async () => {
    if (sshTimerRef.current) clearTimeout(sshTimerRef.current);
    try {
      await navigator.clipboard.writeText(SSH_COMMAND);
      setSshCopyState("copied");
    } catch {
      setSshCopyState("error");
    }
    sshTimerRef.current = setTimeout(() => {
      setSshCopyState("idle");
    }, 2000);
  };

  const handleCopyPassword = async () => {
    if (passwordTimerRef.current) clearTimeout(passwordTimerRef.current);
    try {
      await navigator.clipboard.writeText(SAMPLE_PASSWORD);
      setPasswordCopyState("copied");
    } catch {
      setPasswordCopyState("error");
    }
    passwordTimerRef.current = setTimeout(() => {
      setPasswordCopyState("idle");
    }, 2000);
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % PREVIEW_TABS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + PREVIEW_TABS.length) % PREVIEW_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = PREVIEW_TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const target = PREVIEW_TABS[nextIndex];
      setActiveTabId(target.id);
      tabRefs.current[target.id]?.focus();
    }
  };

  return (
    <section
      id="deploy"
      aria-labelledby="outcome-benefits-heading"
      className="relative overflow-x-hidden bg-black py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0"
      />

      <div className="container-page relative z-10">
        <ScrollReveal>
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Prefix, Heading & 4 Outcome Bullets */}
            <div className="min-w-0 lg:col-span-5">
              <p className="caption-4 font-mono text-neutral-500">./deploy</p>
              <h2
                id="outcome-benefits-heading"
                className="heading-2 mt-3 text-white"
              >
                From zero setup to live panel in minutes
              </h2>
              <p className="body-3 mt-4 max-w-[65ch] text-[#A3A3A3]">
                Skip manual reverse proxies and firewall guesswork. Provision
                production workloads directly from Vertex Panel.
              </p>

              <ul className="mt-8 space-y-6">
                {OUTCOME_BULLETS.map((bullet) => {
                  const BulletIcon = bullet.Icon;
                  return (
                    <li key={bullet.title} className="flex items-start gap-3">
                      <BulletIcon
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#A3A3A3]"
                        weight="regular"
                        aria-hidden
                      />
                      <div className="min-w-0">
                        <h3 className="title-4 text-white">{bullet.title}</h3>
                        <p className="body-4 mt-1 max-w-[65ch] text-[#A3A3A3]">
                          {bullet.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right Column: Native Monochrome Deploy Preview */}
            <div className="min-w-0 lg:col-span-7">
              <div className="rounded-2xl border border-[#272727] bg-[#181818] p-2">
                {/* Integrated Header Bar: SSH Copy Control + Concentric Tab Toggle */}
                <div className="flex flex-col gap-3 p-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-[#272727] bg-black px-3 py-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <TerminalWindow
                        className="h-4 w-4 shrink-0 text-[#A3A3A3]"
                        weight="regular"
                        aria-hidden="true"
                      />
                      <code className="caption-4 truncate font-mono text-neutral-200">
                        {SSH_COMMAND}
                      </code>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopySsh}
                      aria-label="Copy SSH command"
                      className="button-sm inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#272727] bg-[#181818] px-2 py-1 text-white transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#1F1F1F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                    >
                      {sshCopyState === "copied" ? (
                        <>
                          <Check
                            className="h-4 w-4 shrink-0 text-[#10B981]"
                            weight="regular"
                            aria-hidden="true"
                          />
                          <span className="text-[#10B981]">Copied</span>
                        </>
                      ) : sshCopyState === "error" ? (
                        <span className="text-[#A3A3A3]">Unavailable</span>
                      ) : (
                        <>
                          <Copy
                            className="h-4 w-4 shrink-0 text-[#A3A3A3]"
                            weight="regular"
                            aria-hidden="true"
                          />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Deployment status preview"
                    className="grid grid-cols-2 gap-2 rounded-2xl border border-[#272727] bg-black p-2 sm:inline-flex sm:shrink-0"
                  >
                    {PREVIEW_TABS.map((tab, index) => {
                      const isSelected = tab.id === activeTabId;
                      return (
                        <button
                          key={tab.id}
                          ref={(el) => {
                            tabRefs.current[tab.id] = el;
                          }}
                          type="button"
                          role="tab"
                          id={`showcase-tab-${tab.id}`}
                          aria-selected={isSelected}
                          aria-controls="showcase-tabpanel"
                          tabIndex={isSelected ? 0 : -1}
                          onClick={() => setActiveTabId(tab.id)}
                          onKeyDown={(e) => handleTabKeyDown(e, index)}
                          className={cn(
                            "button-sm cursor-pointer rounded-lg px-3 py-2 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
                            isSelected
                              ? "bg-white font-semibold text-black"
                              : "text-[#A3A3A3] hover:text-white",
                          )}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Native Monochrome Tabpanel */}
                <div
                  role="tabpanel"
                  id="showcase-tabpanel"
                  aria-labelledby={`showcase-tab-${activeTabId}`}
                  className="mt-2 rounded-lg border border-[#272727] bg-black p-4 sm:p-6"
                >
                  {activeTabId === "installing" ? (
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#272727] pb-3">
                        <span className="caption-4 font-mono text-[#A3A3A3]">
                          QEMU Guest Agent · Bootstrap stream
                        </span>
                        <span className="caption-4 font-mono tabular-nums text-white">
                          7/7 services ready · 52s
                        </span>
                      </div>

                      <ul className="mt-3 divide-y divide-[#272727]">
                        {INSTALLER_STEPS.map((step) => (
                          <li
                            key={step.service}
                            className="flex items-center justify-between gap-3 py-2"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <CheckCircle
                                className="h-4 w-4 shrink-0 text-[#10B981]"
                                weight="regular"
                                aria-hidden="true"
                              />
                              <div className="min-w-0">
                                <span className="caption-2 font-mono text-white">
                                  {step.service}
                                </span>
                                <span className="caption-4 ml-2 hidden font-mono text-neutral-500 sm:inline">
                                  {step.detail}
                                </span>
                              </div>
                            </div>
                            <span className="caption-4 shrink-0 font-mono tabular-nums text-[#A3A3A3]">
                              {step.elapsed}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#272727] pb-3">
                        <span className="caption-4 font-mono text-[#A3A3A3]">
                          Deployment credentials · Pterodactyl + Wings
                        </span>
                        <span className="caption-4 inline-flex items-center gap-2 font-mono text-[#10B981]">
                          <CheckCircle
                            className="h-4 w-4 shrink-0"
                            weight="regular"
                            aria-hidden="true"
                          />
                          <span>Online</span>
                        </span>
                      </div>

                      <dl className="divide-y divide-[#272727] rounded-lg border border-[#272727] bg-[#181818] px-4">
                        <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                          <dt className="caption-4 text-[#A3A3A3]">
                            Panel endpoint
                          </dt>
                          <dd className="caption-2 break-all font-mono tabular-nums text-white">
                            panel.yourdomain.com → localhost:80
                          </dd>
                        </div>

                        <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                          <dt className="caption-4 text-[#A3A3A3]">
                            Admin username
                          </dt>
                          <dd className="caption-2 break-all font-mono text-white">
                            vertex_admin
                          </dd>
                        </div>

                        <div className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                          <dt className="caption-4 text-[#A3A3A3]">
                            Admin password
                          </dt>
                          <dd className="flex flex-wrap items-center gap-2">
                            <code className="caption-2 font-mono tabular-nums text-white">
                              {showPassword ? SAMPLE_PASSWORD : "••••••••••••"}
                            </code>

                            <button
                              type="button"
                              onClick={() => setShowPassword((prev) => !prev)}
                              aria-label={
                                showPassword
                                  ? "Hide admin password"
                                  : "Reveal admin password"
                              }
                              className="button-sm inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#272727] bg-black px-2 py-1 text-[#A3A3A3] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                            >
                              {showPassword ? (
                                <EyeSlash
                                  className="h-4 w-4"
                                  weight="regular"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Eye
                                  className="h-4 w-4"
                                  weight="regular"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{showPassword ? "Hide" : "Reveal"}</span>
                            </button>

                            <button
                              type="button"
                              onClick={handleCopyPassword}
                              aria-label="Copy admin password"
                              className="button-sm inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#272727] bg-black px-2 py-1 text-white transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#1F1F1F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                            >
                              {passwordCopyState === "copied" ? (
                                <>
                                  <Check
                                    className="h-4 w-4 text-[#10B981]"
                                    weight="regular"
                                    aria-hidden="true"
                                  />
                                  <span className="text-[#10B981]">Copied</span>
                                </>
                              ) : passwordCopyState === "error" ? (
                                <span className="text-[#A3A3A3]">
                                  Unavailable
                                </span>
                              ) : (
                                <>
                                  <Copy
                                    className="h-4 w-4 text-[#A3A3A3]"
                                    weight="regular"
                                    aria-hidden="true"
                                  />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </dd>
                        </div>

                        <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                          <dt className="caption-4 text-[#A3A3A3]">
                            Cloudflare Zero Trust route
                          </dt>
                          <dd className="caption-2 break-all font-mono tabular-nums text-white">
                            node1.yourdomain.com → localhost:8080
                          </dd>
                        </div>
                      </dl>
                    </div>
                  )}
                </div>

                <div className="px-3 py-2">
                  <p className="caption-4 text-[#A3A3A3]">
                    {activeTabId === "installing"
                      ? "QEMU Guest Agent streams every bootstrap milestone directly to Vertex Panel."
                      : "Admin URLs and credentials appear in your dashboard and Discord DM once ready."}
                  </p>
                </div>

                <span className="sr-only" aria-live="polite">
                  {sshCopyState === "copied"
                    ? "SSH command copied to clipboard"
                    : sshCopyState === "error"
                      ? "Unable to copy SSH command"
                      : passwordCopyState === "copied"
                        ? "Password copied to clipboard"
                        : passwordCopyState === "error"
                          ? "Unable to copy password"
                          : ""}
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
