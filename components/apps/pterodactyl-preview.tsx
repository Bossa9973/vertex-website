"use client";

import {
  Check,
  Copy,
  Eye,
  EyeSlash,
  LockSimple,
  TerminalWindow,
} from "@phosphor-icons/react";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type PreviewTabId = "config" | "bootstrap" | "ready" | "routes";

interface PreviewTab {
  id: PreviewTabId;
  label: string;
}

const PREVIEW_TABS: readonly PreviewTab[] = [
  { id: "config", label: "1. Deploy config" },
  { id: "bootstrap", label: "2. Live bootstrap" },
  { id: "ready", label: "3. Panel ready" },
  { id: "routes", label: "4. Zero Trust routes" },
];

const BOOTSTRAP_MILESTONES = [
  {
    status: "OK",
    pkg: "Nginx",
    detail: "Reverse proxy and local HTTP ingress configured",
    elapsed: "00:34",
  },
  {
    status: "OK",
    pkg: "MariaDB",
    detail: "Database engine and Pterodactyl schema initialized",
    elapsed: "01:12",
  },
  {
    status: "OK",
    pkg: "Redis",
    detail: "Queue worker and session cache verified",
    elapsed: "01:38",
  },
  {
    status: "OK",
    pkg: "PHP 8.3",
    detail: "FPM pool, extensions, and Composer packages installed",
    elapsed: "02:26",
  },
  {
    status: "OK",
    pkg: "Docker",
    detail: "Container runtime and isolated game network ready",
    elapsed: "03:19",
  },
  {
    status: "OK",
    pkg: "Panel + Wings",
    detail: "Panel web root and Wings daemon token paired",
    elapsed: "04:24",
  },
  {
    status: "READY",
    pkg: "cloudflared",
    detail: "Zero Trust Tunnel service active on edge",
    elapsed: "04:52",
  },
] as const;

const ZERO_TRUST_ROUTES = [
  {
    key: "route-panel",
    hostname: "panel.yourdomain.com",
    origin: "localhost:80 (Pterodactyl Panel)",
    copyValue: "http://localhost:80",
  },
  {
    key: "route-wings",
    hostname: "node1.yourdomain.com",
    origin: "localhost:8080 (Wings Daemon)",
    copyValue: "http://localhost:8080",
  },
] as const;

const SAMPLE_ADMIN_EMAIL = "admin@yourdomain.com";
const SAMPLE_ADMIN_PASSWORD = "Vx9mK2pL8qR4";

const READY_CREDENTIALS = [
  {
    key: "url",
    label: "Panel URL",
    value: "https://panel.yourdomain.com",
  },
  {
    key: "email",
    label: "Admin email",
    value: SAMPLE_ADMIN_EMAIL,
  },
  {
    key: "password",
    label: "Admin password",
    value: SAMPLE_ADMIN_PASSWORD,
    masked: "••••••••••••",
  },
] as const;

export function PterodactylPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTabId>("config");
  const [showToken, setShowToken] = useState(false);
  const [showConfigPassword, setShowConfigPassword] = useState(false);
  const [showReadyPassword, setShowReadyPassword] = useState(false);
  const [guestAgentEnabled, setGuestAgentEnabled] = useState(true);
  const [copiedState, setCopiedState] = useState<{
    key: string;
    status: "copied" | "error";
  } | null>(null);

  const tabRefs = useRef<Record<PreviewTabId, HTMLButtonElement | null>>({
    config: null,
    bootstrap: null,
    ready: null,
    routes: null,
  });
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % PREVIEW_TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + PREVIEW_TABS.length) % PREVIEW_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = PREVIEW_TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetTab = PREVIEW_TABS[nextIndex];
      setActiveTab(targetTab.id);
      tabRefs.current[targetTab.id]?.focus();
    }
  };

  const handleCopy = async (key: string, text: string) => {
    let status: "copied" | "error" = "copied";
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        status = "error";
      }
    } catch {
      status = "error";
    }

    setCopiedState({ key, status });
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => {
      setCopiedState((current) => (current?.key === key ? null : current));
    }, 1800);
  };

  return (
    <div className="rounded-2xl border border-[#272727] bg-[#181818] p-2">
      {/* Header chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <TerminalWindow
            className="h-4 w-4 shrink-0 text-white/65"
            weight="regular"
            aria-hidden="true"
          />
          <span className="truncate font-mono caption-3 text-white">
            Vertex Panel · Pterodactyl installer
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]"
            aria-hidden="true"
          />
          <span className="font-mono caption-4 text-white/65">
            QEMU Guest Agent ready
          </span>
        </div>
      </div>

      {/* Concentric tab bar: rounded-2xl (16px) p-2 (8px) -> rounded-lg (8px) p-1 (4px) -> rounded (4px) */}
      <div
        role="tablist"
        aria-label="Pterodactyl deployment stages"
        className="mt-1 grid grid-cols-2 gap-1 rounded-lg border border-[#272727] bg-[#000000] p-1 sm:grid-cols-4"
      >
        {PREVIEW_TABS.map((tab, index) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              id={`ptero-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`ptero-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={cn(
                "cursor-pointer rounded px-2 py-2 text-center button-xsm transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                isSelected
                  ? "bg-[#FFFFFF] text-[#000000]"
                  : "bg-transparent text-white/65 hover:bg-[#1F1F1F] hover:text-white",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active tab panel */}
      <div
        id={`ptero-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`ptero-tab-${activeTab}`}
        className="mt-2 rounded-lg border border-[#272727] bg-[#000000] p-4 sm:p-6"
      >
        {activeTab === "config" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="title-4 text-white">Deployment parameters</p>
                <p className="mt-1 body-6 text-white/65">
                  Configure Cloudflare Tunnel ingress and admin credentials
                  before provisioning.
                </p>
              </div>
              <span className="rounded border border-[#272727] bg-[#181818] px-2 py-1 font-mono caption-4 text-white/65 tabular-nums">
                Ubuntu 24.04 LTS
              </span>
            </div>

            {/* Cloudflare Zero Trust Tunnel token */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="preview-cf-token"
                  className="caption-3 text-white"
                >
                  Cloudflare Zero Trust Tunnel token
                </label>
                <span className="font-mono caption-5 text-white/45">
                  Zero IPv4 NAT
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-lg border border-[#272727] bg-[#181818] px-3 py-2">
                <input
                  id="preview-cf-token"
                  type="text"
                  readOnly
                  aria-label="Cloudflare Zero Trust Tunnel token preview"
                  value={
                    showToken
                      ? "eyJhIjoiOGY0ZDJiN2MxOTA0NDlkYyIsInQiOiI5YjEy..."
                      : "••••••••••••••••••••••••••••••••••••••••••••"
                  }
                  className="min-w-0 flex-1 bg-transparent font-mono caption-4 text-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowToken((prev) => !prev)}
                  aria-label={
                    showToken ? "Hide tunnel token" : "Show tunnel token"
                  }
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded border border-[#272727] bg-[#1F1F1F] text-white/65 transition-[border-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  {showToken ? (
                    <EyeSlash className="h-4 w-4" weight="regular" />
                  ) : (
                    <Eye className="h-4 w-4" weight="regular" />
                  )}
                </button>
              </div>
            </div>

            {/* Admin account setup */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="min-w-0 rounded-lg border border-[#272727] bg-[#181818] p-3">
                <p className="caption-4 text-white/65">Admin email</p>
                <p className="mt-1 truncate font-mono caption-3 text-white">
                  {SAMPLE_ADMIN_EMAIL}
                </p>
              </div>
              <div className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-[#272727] bg-[#181818] p-3">
                <div className="min-w-0">
                  <p className="caption-4 text-white/65">Admin password</p>
                  <p className="mt-1 truncate font-mono caption-3 text-white">
                    {showConfigPassword
                      ? SAMPLE_ADMIN_PASSWORD
                      : "••••••••••••"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowConfigPassword((prev) => !prev)}
                  aria-label={
                    showConfigPassword
                      ? "Hide admin password"
                      : "Show admin password"
                  }
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded border border-[#272727] bg-[#1F1F1F] text-white/65 transition-[border-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  {showConfigPassword ? (
                    <EyeSlash className="h-4 w-4" weight="regular" />
                  ) : (
                    <Eye className="h-4 w-4" weight="regular" />
                  )}
                </button>
              </div>
            </div>

            {/* QEMU Guest Agent toggle */}
            <div className="flex items-center justify-between gap-4 rounded-lg border border-[#272727] bg-[#181818] p-4">
              <div className="min-w-0">
                <p className="title-4 text-white">QEMU Guest Agent installer</p>
                <p className="mt-1 body-6 text-white/65">
                  Automates Nginx, MariaDB, Redis, PHP 8.3, Docker, Panel,
                  Wings, and cloudflared.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={guestAgentEnabled}
                aria-label="Toggle QEMU Guest Agent installer"
                onClick={() => setGuestAgentEnabled((prev) => !prev)}
                className={cn(
                  "relative inline-flex h-6 w-12 shrink-0 cursor-pointer items-center rounded-full border transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                  guestAgentEnabled
                    ? "border-[#FFFFFF] bg-[#FFFFFF]"
                    : "border-[#313131] bg-[#1F1F1F]",
                )}
              >
                <span
                  className={cn(
                    "inline-block h-4 w-4 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    guestAgentEnabled
                      ? "translate-x-6 bg-[#000000]"
                      : "translate-x-1 bg-[#FFFFFF]",
                  )}
                />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#272727] pt-3">
              <span className="font-mono caption-4 text-white/65 tabular-nums">
                Estimated bootstrap: 5 minutes
              </span>
              <span className="font-mono caption-4 text-white/65">
                {guestAgentEnabled
                  ? "Mode: Automated via hypervisor"
                  : "Mode: Manual console setup"}
              </span>
            </div>
          </div>
        )}

        {activeTab === "bootstrap" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="title-4 text-white">
                  QEMU Guest Agent bootstrap log
                </p>
                <p className="mt-1 body-6 text-white/65">
                  Milestones stream live into Vertex Panel without opening SSH.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded border border-[#272727] bg-[#181818] px-2 py-1 font-mono caption-4 text-white/65 tabular-nums">
                <span className="text-[#10B981]">[READY]</span>
                <span>7 of 7 complete</span>
              </span>
            </div>

            <div className="divide-y divide-[#272727] rounded-lg border border-[#272727] bg-[#181818]">
              {BOOTSTRAP_MILESTONES.map((step) => (
                <div
                  key={step.pkg}
                  className="flex items-start justify-between gap-3 px-4 py-3"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="shrink-0 font-mono caption-4 text-[#10B981]">
                      [{step.status}]
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono caption-3 text-white">
                        {step.pkg}
                      </p>
                      <p className="body-6 text-white/65">{step.detail}</p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono caption-4 text-white/45 tabular-nums">
                    {step.elapsed}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "ready" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#272727] bg-[#181818] px-4 py-3">
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]"
                  aria-hidden="true"
                />
                <span className="title-4 text-white">
                  Panel and Wings online
                </span>
              </div>
              <span className="font-mono caption-4 text-white/65">
                <span className="text-[#10B981]">[OK]</span> Delivered via
                Vertex Bot
              </span>
            </div>

            <div className="divide-y divide-[#272727] rounded-lg border border-[#272727] bg-[#181818]">
              {READY_CREDENTIALS.map((cred) => {
                const isPassword = cred.key === "password";
                const displayValue =
                  isPassword && !showReadyPassword ? cred.masked : cred.value;
                const copyMatch =
                  copiedState?.key === cred.key ? copiedState.status : null;

                return (
                  <div
                    key={cred.key}
                    className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                  >
                    <div className="min-w-0">
                      <p className="caption-4 text-white/65">{cred.label}</p>
                      <p className="mt-1 break-all font-mono caption-3 text-white">
                        {displayValue}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {isPassword && (
                        <button
                          type="button"
                          onClick={() => setShowReadyPassword((prev) => !prev)}
                          aria-label={
                            showReadyPassword
                              ? "Hide ready password"
                              : "Show ready password"
                          }
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-[#272727] bg-[#1F1F1F] text-white/65 transition-[border-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                        >
                          {showReadyPassword ? (
                            <EyeSlash className="h-4 w-4" weight="regular" />
                          ) : (
                            <Eye className="h-4 w-4" weight="regular" />
                          )}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleCopy(cred.key, cred.value)}
                        className="inline-flex h-8 cursor-pointer items-center gap-2 rounded border border-[#272727] bg-[#1F1F1F] px-3 button-xsm text-white transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#272727] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                      >
                        {copyMatch === "copied" ? (
                          <>
                            <Check
                              className="h-4 w-4 text-white"
                              weight="regular"
                              aria-hidden="true"
                            />
                            <span>Copied</span>
                          </>
                        ) : copyMatch === "error" ? (
                          <span className="text-white/65">Unavailable</span>
                        ) : (
                          <>
                            <Copy
                              className="h-4 w-4 text-white/65"
                              weight="regular"
                              aria-hidden="true"
                            />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-lg border border-[#272727] bg-[#181818] px-4 py-3">
              <p className="caption-4 text-white/65">
                Wings node paired at{" "}
                <code className="break-all font-mono text-white">
                  node1.yourdomain.com:8080
                </code>{" "}
                with automatic TLS from Cloudflare Zero Trust.
              </p>
            </div>
          </div>
        )}

        {activeTab === "routes" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="title-4 text-white">
                  Cloudflare Zero Trust public hostnames
                </p>
                <p className="mt-1 body-6 text-white/65">
                  Map two HTTP routes inside your tunnel dashboard to expose
                  Panel and Wings over HTTPS.
                </p>
              </div>
              <span className="font-mono caption-4 text-white/65">
                TLS at Cloudflare edge
              </span>
            </div>

            <div className="overflow-hidden rounded-lg border border-[#272727] bg-[#181818]">
              <div className="hidden grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto] items-center gap-3 border-b border-[#272727] bg-[#000000] px-4 py-2 font-mono caption-5 text-white/45 sm:grid">
                <span>Public hostname</span>
                <span>Origin service</span>
                <span className="sr-only">Copy origin URL</span>
              </div>
              <div className="divide-y divide-[#272727]">
                {ZERO_TRUST_ROUTES.map((route) => {
                  const copyMatch =
                    copiedState?.key === route.key ? copiedState.status : null;
                  return (
                    <div
                      key={route.key}
                      className="grid grid-cols-1 gap-2 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto] sm:items-center sm:gap-3"
                    >
                      <div className="min-w-0">
                        <span className="block font-mono caption-5 text-white/45 sm:hidden">
                          Public hostname
                        </span>
                        <span className="break-words font-mono caption-3 text-white">
                          {route.hostname}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono caption-5 text-white/45 sm:hidden">
                          Origin service
                        </span>
                        <span className="break-words font-mono caption-4 text-white/65 tabular-nums">
                          {route.origin}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(route.key, route.copyValue)}
                        aria-label={`Copy ${route.copyValue}`}
                        className="inline-flex h-8 w-fit shrink-0 cursor-pointer items-center gap-2 rounded border border-[#272727] bg-[#1F1F1F] px-3 button-xsm text-white transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#272727] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                      >
                        {copyMatch === "copied" ? (
                          <>
                            <Check
                              className="h-4 w-4 text-white"
                              weight="regular"
                              aria-hidden="true"
                            />
                            <span>Copied</span>
                          </>
                        ) : copyMatch === "error" ? (
                          <span className="text-white/65">Unavailable</span>
                        ) : (
                          <>
                            <Copy
                              className="h-4 w-4 text-white/65"
                              weight="regular"
                              aria-hidden="true"
                            />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-[#272727] bg-[#181818] p-4">
              <LockSimple
                className="mt-0.5 h-4 w-4 shrink-0 text-white/65"
                weight="regular"
                aria-hidden="true"
              />
              <p className="body-6 text-white/65">
                Zero inbound IPv4 ports opened on the guest KVM server. All
                control plane and Wings traffic routes outbound through
                cloudflared.
              </p>
            </div>
          </div>
        )}
      </div>

      <span className="sr-only" aria-live="polite">
        {copiedState?.status === "copied"
          ? "Copied to clipboard"
          : copiedState?.status === "error"
            ? "Clipboard unavailable"
            : ""}
      </span>
    </div>
  );
}
