"use client";

import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClipboardDocumentIcon,
  MagnifyingGlassPlusIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { cn, formatBolts } from "@/lib/utils";
import {
  BOLTS_EARN_METHODS,
  BOLTS_RULES,
  PTERODACTYL_GUIDE_STEPS,
  VERTEX_LINKS,
} from "@/lib/vertex-data";

type GuideTabId = "pterodactyl" | "ssh" | "bolts";

interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
  stepTitle: string;
  width: number;
  height: number;
}

const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/images/guides/pterodactyl/cf-sidebar-tunnels.png": {
    width: 229,
    height: 415,
  },
  "/images/guides/pterodactyl/cf-create-tunnel.png": {
    width: 1024,
    height: 107,
  },
  "/images/guides/pterodactyl/cf-tunnel-token.png": {
    width: 652,
    height: 76,
  },
  "/images/guides/pterodactyl/deploy-modal-ptero.jpg": {
    width: 863,
    height: 980,
  },
  "/images/guides/pterodactyl/deploy-modal-admin.png": {
    width: 724,
    height: 287,
  },
  "/images/guides/pterodactyl/deploy-status-installing.jpg": {
    width: 838,
    height: 611,
  },
  "/images/guides/pterodactyl/deploy-status-ready.jpg": {
    width: 874,
    height: 1024,
  },
  "/images/guides/pterodactyl/discord-dm-ready.png": {
    width: 679,
    height: 420,
  },
  "/images/guides/pterodactyl/cf-tunnel-routes.png": {
    width: 1024,
    height: 462,
  },
};

const GUIDE_TABS: readonly {
  id: GuideTabId;
  label: string;
  meta: string;
}[] = [
  {
    id: "pterodactyl",
    label: "1-Click Pterodactyl + Cloudflare Tunnel",
    meta: "9 screenshots",
  },
  {
    id: "ssh",
    label: "Zero-IPv4 SSH & Terminal Access",
    meta: "sish · tmate · noVNC",
  },
  {
    id: "bolts",
    label: "Earning BOLTs & 72h Renewals",
    meta: "Free VPS rules",
  },
] as const;

const SSH_COMMANDS = [
  {
    title: "Primary Reverse SSH Tunnel (sish)",
    tag: "Recommended",
    description:
      "Connect directly to your Zero-IPv4 Vertex VM through the reverse SSH relay.",
    command: `ssh root@${VERTEX_LINKS.sshHost}`,
  },
  {
    title: "SSH Config Shortcut (~/.ssh/config)",
    tag: "Convenience",
    description:
      "Save your Vertex relay settings locally so you can connect with `ssh vertex-vm`.",
    command: `Host vertex-vm\n  HostName ${VERTEX_LINKS.sshHost}\n  User root\n  ServerAliveInterval 30`,
  },
  {
    title: "Upload Files Over SCP via sish",
    tag: "File Transfer",
    description:
      "Transfer configs, plugins, or Docker Compose files securely without a public IPv4.",
    command: `scp ./docker-compose.yml root@${VERTEX_LINKS.sshHost}:/root/`,
  },
  {
    title: "Instant Browser Sharing with sshx",
    tag: "Collaborative",
    description:
      "Launch an encrypted, low-latency multiplayer browser terminal for debugging.",
    command: "curl -sSf https://sshx.io/get | sh -s run",
  },
] as const;

function CopyChip({
  label,
  value,
  multiline = false,
}: {
  label?: string;
  value: string;
  multiline?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  if (multiline) {
    return (
      <div className="panel-well overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-3.5 py-2">
          <span className="font-mono text-[11px] text-neutral-400">
            {label ?? "Command"}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0c0e13] px-2.5 py-1 font-mono text-[11px] font-medium text-neutral-200 transition-colors hover:border-white/25 hover:text-white"
          >
            {copied ? (
              <>
                <CheckIcon
                  className="h-3.5 w-3.5 text-blue-400"
                  aria-hidden="true"
                />
                <span className="text-blue-400">Copied</span>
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
        <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-neutral-200">
          <code>{value}</code>
        </pre>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`Copy ${value}`}
      className="group inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/[0.08] bg-black/60 px-3 py-1.5 text-left transition-colors hover:border-white/25"
    >
      {label && (
        <span className="text-[11px] font-medium text-neutral-400">
          {label}:
        </span>
      )}
      <code className="font-mono text-xs font-medium text-neutral-100">
        {value}
      </code>
      {copied ? (
        <CheckIcon
          className="h-3.5 w-3.5 shrink-0 text-blue-400"
          aria-hidden="true"
        />
      ) : (
        <ClipboardDocumentIcon
          className="h-3.5 w-3.5 shrink-0 text-neutral-400 transition-colors group-hover:text-blue-400"
          aria-hidden="true"
        />
      )}
    </button>
  );
}

function parseHashTab(hash: string): GuideTabId | null {
  const clean = hash.replace(/^#/, "").toLowerCase();
  if (clean === "ssh" || clean === "terminal" || clean === "zero-ipv4") {
    return "ssh";
  }
  if (clean === "bolts" || clean === "renewals" || clean === "free-vps") {
    return "bolts";
  }
  if (clean === "pterodactyl") {
    return "pterodactyl";
  }
  return null;
}

const HASH_SYNC_EVENT = "vertex-guide-hash-sync";

function subscribeToHash(callback: () => void) {
  let clickTimer: number | null = null;
  const onDocumentClick = (event: MouseEvent) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest("a[href]");
    if (!anchor) return;
    const href = anchor.getAttribute("href") ?? "";
    if (href.includes("#")) {
      queueMicrotask(callback);
      if (clickTimer !== null) {
        window.clearTimeout(clickTimer);
      }
      clickTimer = window.setTimeout(callback, 60);
    }
  };

  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  window.addEventListener(HASH_SYNC_EVENT, callback);
  document.addEventListener("click", onDocumentClick, true);
  return () => {
    if (clickTimer !== null) {
      window.clearTimeout(clickTimer);
    }
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
    window.removeEventListener(HASH_SYNC_EVENT, callback);
    document.removeEventListener("click", onDocumentClick, true);
  };
}

function getHashSnapshot(): string {
  return window.location.hash;
}

function getServerHashSnapshot(): string {
  return "";
}

export function GuidesHub() {
  const urlHash = useSyncExternalStore(
    subscribeToHash,
    getHashSnapshot,
    getServerHashSnapshot,
  );
  const activeTab: GuideTabId = parseHashTab(urlHash) ?? "pterodactyl";
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tabRefs = useRef<Partial<Record<GuideTabId, HTMLButtonElement | null>>>(
    {},
  );
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const allImages: LightboxImage[] = useMemo(() => {
    const list: LightboxImage[] = [];
    for (const step of PTERODACTYL_GUIDE_STEPS) {
      for (const img of step.images) {
        const dims = IMAGE_DIMENSIONS[img.src] ?? { width: 900, height: 600 };
        list.push({
          ...img,
          stepTitle: `Step ${step.stepNumber}: ${step.title}`,
          width: dims.width,
          height: dims.height,
        });
      }
    }
    return list;
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) {
      if (lastTriggerRef.current) {
        lastTriggerRef.current.focus();
        lastTriggerRef.current = null;
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % allImages.length,
        );
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + allImages.length) % allImages.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, allImages.length, closeLightbox]);

  const handleTabSelect = (id: GuideTabId) => {
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
      window.dispatchEvent(new Event(HASH_SYNC_EVENT));
    }
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    const lastIdx = GUIDE_TABS.length - 1;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = currentIndex === lastIdx ? 0 : currentIndex + 1;
    } else if (event.key === "ArrowLeft") {
      nextIndex = currentIndex === 0 ? lastIdx : currentIndex - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = lastIdx;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = GUIDE_TABS[nextIndex];
      handleTabSelect(nextTab.id);
      tabRefs.current[nextTab.id]?.focus();
    }
  };

  const openLightbox = (
    src: string,
    trigger?: HTMLElement | null,
  ) => {
    const idx = allImages.findIndex((item) => item.src === src);
    if (idx !== -1) {
      lastTriggerRef.current =
        trigger ??
        (document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null);
      setLightboxIndex(idx);
    }
  };

  const activeLightboxImage =
    lightboxIndex !== null ? allImages[lightboxIndex] : null;

  return (
    <div className="space-y-8">
      {/* Anchor targets for deep links */}
      <span id="pterodactyl" className="sr-only" />
      <span id="ssh" className="sr-only" />
      <span id="bolts" className="sr-only" />

      {/* Guide Selector Tabs */}
      <div
        role="tablist"
        aria-label="Operational guides"
        className="grid grid-cols-1 gap-3 md:grid-cols-3"
      >
        {GUIDE_TABS.map((tab, index) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              id={`guide-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`guide-panel-${tab.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => handleTabSelect(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={cn(
                "flex cursor-pointer flex-col justify-between gap-1.5 rounded-xl border p-4 text-left transition-colors",
                active
                  ? "border-blue-500 bg-[#0b1220] text-white"
                  : "border-white/[0.08] bg-[#07080b] text-neutral-300 hover:border-white/20 hover:text-white",
              )}
            >
              <span
                className={cn(
                  "font-mono text-[11px] uppercase tracking-wider",
                  active ? "text-blue-400" : "text-neutral-400",
                )}
              >
                {tab.meta}
              </span>
              <span className="text-sm font-semibold">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: 1-Click Pterodactyl + Cloudflare Tunnel Setup */}
      {activeTab === "pterodactyl" && (
        <div
          id="guide-panel-pterodactyl"
          role="tabpanel"
          aria-labelledby="guide-tab-pterodactyl"
          className="space-y-6"
        >
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#07080b] p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                Free · Zero-IPv4 · ~5 min QEMU Guest Agent install
              </p>
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                1-Click Pterodactyl Panel + Wings Over Cloudflare Tunnel
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-neutral-400">
                Vertex installs Nginx, MariaDB, Redis, PHP 8.3, Docker, Panel,
                Wings, and cloudflared inside your KVM server automatically.
                Select any screenshot to inspect it at full resolution.
              </p>
            </div>
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="panel-cta inline-flex h-10 shrink-0 items-center justify-center rounded-xl px-5 text-sm font-medium transition-all hover:brightness-110"
            >
              Deploy in Panel
            </a>
          </div>

          <ol className="space-y-6">
            {PTERODACTYL_GUIDE_STEPS.map((step) => (
              <li
                key={step.id}
                id={`step-${step.id}`}
                className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07080b] p-6 sm:p-7"
              >
                <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1">
                    <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                      Step {step.stepNumber}
                    </p>
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-white sm:text-xl">
                      {step.title}
                    </h3>
                    <p className="text-sm text-neutral-400">{step.summary}</p>
                  </div>
                  <span className="self-start font-mono text-xs text-neutral-400">
                    {step.images.length}{" "}
                    {step.images.length === 1 ? "screenshot" : "screenshots"}
                  </span>
                </div>

                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-300 marker:text-blue-400">
                  {step.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>

                {step.copyChips && step.copyChips.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {step.copyChips.map((chip) => (
                      <CopyChip
                        key={chip.value}
                        label={chip.label}
                        value={chip.value}
                      />
                    ))}
                  </div>
                )}

                {/* Natural Aspect-Ratio Screenshot Gallery */}
                <div
                  className={cn(
                    "mt-6 grid grid-cols-1 gap-4 items-start",
                    step.images.length === 2 && "md:grid-cols-2",
                    step.images.length >= 3 && "md:grid-cols-2 lg:grid-cols-3",
                  )}
                >
                  {step.images.map((image) => {
                    const dims = IMAGE_DIMENSIONS[image.src] ?? {
                      width: 900,
                      height: 600,
                    };
                    const ratio = dims.width / dims.height;
                    const isBanner = ratio >= 2.2;
                    const isPortrait = ratio < 0.95;

                    return (
                      <figure
                        key={image.src}
                        className={cn(
                          "overflow-hidden rounded-xl border border-white/[0.08] bg-black",
                          isBanner && step.images.length > 1 && "md:col-span-2 lg:col-span-2",
                        )}
                      >
                        <button
                          type="button"
                          onClick={(e) => openLightbox(image.src, e.currentTarget)}
                          aria-label={`Inspect full screenshot: ${image.alt}`}
                          className="flex w-full cursor-zoom-in items-center justify-center bg-black p-3 transition-opacity hover:opacity-90"
                        >
                          <Image
                            src={image.src}
                            alt={image.alt}
                            width={dims.width}
                            height={dims.height}
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className={cn(
                              "rounded-lg object-contain",
                              isBanner && "h-auto w-full max-h-40",
                              isPortrait && "h-auto w-auto max-h-80 max-w-full",
                              !isBanner && !isPortrait && "h-auto w-full max-h-72",
                            )}
                          />
                        </button>
                        <figcaption className="flex items-center justify-between gap-3 border-t border-white/[0.08] bg-plate px-3.5 py-2.5 text-xs leading-relaxed text-neutral-400">
                          <span>{image.caption}</span>
                          <button
                            type="button"
                            onClick={(e) =>
                              openLightbox(image.src, e.currentTarget)
                            }
                            aria-label={`Zoom ${image.caption}`}
                            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.08] bg-black px-2.5 py-1 font-mono text-[11px] font-medium text-neutral-200 transition-colors hover:border-white/25 hover:text-white"
                          >
                            <MagnifyingGlassPlusIcon
                              className="h-3.5 w-3.5 text-blue-400"
                              aria-hidden="true"
                            />
                            <span>Zoom</span>
                          </button>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* TAB 2: Zero-IPv4 SSH & Terminal Access */}
      {activeTab === "ssh" && (
        <div
          id="guide-panel-ssh"
          role="tabpanel"
          aria-labelledby="guide-tab-ssh"
          className="space-y-6"
        >
          <div className="rounded-2xl border border-white/[0.08] bg-[#07080b] p-6 sm:p-7">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                Always Included · Relay: {VERTEX_LINKS.sshHost}
              </p>
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                Zero-IPv4 SSH, tmate 1-Click Repair &amp; noVNC Fallback
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-neutral-400">
                Free Vertex KVM servers operate behind Zero-IPv4 NAT with full
                outbound connectivity. Choose from four independent terminal
                paths depending on whether you need native SSH, collaborative
                browser sharing, or out-of-band hypervisor rescue.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {SSH_COMMANDS.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between space-y-3 rounded-xl border border-white/[0.08] bg-black/50 p-4 sm:p-5"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-white">
                        {item.title}
                      </h3>
                      <span className="font-mono text-[11px] text-blue-400">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-neutral-400">
                      {item.description}
                    </p>
                  </div>
                  <CopyChip
                    label={item.title}
                    value={item.command}
                    multiline
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07080b] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            <div className="space-y-4 p-6 sm:p-7">
              <div className="space-y-1">
                <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                  QEMU Guest Agent Recovery
                </p>
                <h3 className="text-lg font-semibold text-white">
                  tmate Web SSH &amp; 7-Layer 1-Click Repair
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-neutral-400">
                If a tmate Web SSH session stalls after OS upgrades or firewall
                edits, click{" "}
                <span className="font-medium text-white">1-Click Repair</span>{" "}
                in your Vertex Panel console tab to run the 7-layer recovery
                pipeline without rebooting:
              </p>
              <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {[
                  "Verify QEMU Guest Agent health",
                  "Check DNS & outbound NAT routing",
                  "Validate redsocks / proxy rules",
                  "Reinstall or update tmate binary",
                  "Regenerate ephemeral SSH keys",
                  "Flush stale tmate socket locks",
                  "Spawn fresh Web SSH & CLI token",
                ].map((layer, idx) => (
                  <li
                    key={layer}
                    className="rounded-lg border border-white/[0.08] bg-black/50 px-3 py-2 font-mono text-[11px] text-neutral-200"
                  >
                    {idx + 1}. {layer}
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col justify-between space-y-5 p-6 sm:p-7">
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                    Out-of-Band Console
                  </p>
                  <h3 className="text-lg font-semibold text-white">
                    Proxmox noVNC / xterm.js Fallback
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-neutral-400">
                  Misconfigured <code className="font-mono text-white">ufw</code>
                  , <code className="font-mono text-white">iptables</code>, or{" "}
                  <code className="font-mono text-white">sshd_config</code>?
                  Open the native Proxmox noVNC or xterm.js (Coterm) console
                  inside{" "}
                  <span className="font-mono text-white">
                    dash.vertexnodes.top
                  </span>{" "}
                  at the virtual display/serial layer even if guest networking
                  is offline.
                </p>
                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                    Firewall Rescue Commands (Inside noVNC)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <CopyChip label="Reset UFW" value="sudo ufw disable" />
                    <CopyChip
                      label="Restart SSH"
                      value="sudo systemctl restart ssh"
                    />
                    <CopyChip
                      label="Check Agent"
                      value="systemctl status qemu-guest-agent"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-black/50 p-3.5 text-xs leading-relaxed text-neutral-400">
                <strong className="text-white">Paid Plans:</strong> Dedicated
                Public IPv4 plans expose unrestricted inbound ports while
                retaining 24/7 Proxmox noVNC rescue access.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Earning BOLTs & Keeping Free VPS Online */}
      {activeTab === "bolts" && (
        <div
          id="guide-panel-bolts"
          role="tabpanel"
          aria-labelledby="guide-tab-bolts"
          className="space-y-6"
        >
          {/* Rules Summary Strip */}
          <div className="grid grid-cols-2 divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07080b] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {[
              {
                label: "Account Cap",
                value: `${formatBolts(BOLTS_RULES.accountCap)} BOLTs`,
                sub: "Non-transferable",
              },
              {
                label: "Active Free VMs",
                value: `Up to ${BOLTS_RULES.maxActiveFreeInstances}`,
                sub: "30-day BOLTs cycle",
              },
              {
                label: "Activity Check",
                value: `Every ${BOLTS_RULES.activityCheckHours}h`,
                sub: "1 Shrinkme + Turnstile link",
              },
              {
                label: "Deletion Rule",
                value: `${BOLTS_RULES.suspensionDeletionDays} Days`,
                sub: "3 links to reactivate before purge",
              },
            ].map((stat) => (
              <div key={stat.label} className="p-4 sm:p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                  {stat.label}
                </p>
                <p className="mt-1.5 font-mono text-xl font-semibold text-white sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-neutral-400">{stat.sub}</p>
              </div>
            ))}
          </div>

          {/* Earning Methods */}
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07080b]">
            <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] p-6 sm:flex-row sm:items-end sm:p-7">
              <div className="space-y-1">
                <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                  BOLTs Economy
                </p>
                <h2 className="text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                  How to Earn BOLTs (1,000 – 8,000 BOLTs)
                </h2>
              </div>
              <a
                href={VERTEX_LINKS.panelEarn}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
              >
                Open Earn Dashboard
              </a>
            </div>

            <div className="grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-2 lg:grid-cols-3 lg:divide-x">
              {BOLTS_EARN_METHODS.map((method) => (
                <div
                  key={method.id}
                  className="flex flex-col justify-between space-y-2 p-5 sm:p-6"
                >
                  <div className="space-y-2">
                    <p className="font-mono text-xs font-medium text-blue-400">
                      {method.reward}
                    </p>
                    <h3 className="text-base font-semibold text-white">
                      {method.title}
                    </h3>
                    <p className="text-xs font-medium text-neutral-200">
                      {method.requirement}
                    </p>
                    <p className="text-xs leading-relaxed text-neutral-400">
                      {method.notes}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/[0.08] bg-black/50 px-6 py-4 text-xs leading-relaxed text-neutral-400">
              <strong className="text-white">Account Linking:</strong> Link your
              Discord account inside{" "}
              <span className="font-mono text-white">dash.vertexnodes.top</span>{" "}
              so valid invite, server boost, and chat milestone rewards credit
              automatically.
            </div>
          </div>

          {/* 72-Hour Renewal & 15-Day Deletion Lifecycle */}
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07080b]">
            <div className="space-y-1 border-b border-white/[0.08] p-6 sm:p-7">
              <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                Keeping Your Free VPS Online
              </p>
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                72-Hour Activity Check, Reactivation &amp; 15-Day Deletion
                Timeline
              </h2>
            </div>

            <div className="grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-4 md:divide-x md:divide-y-0">
              {[
                {
                  step: "Every 72 Hours",
                  title: "1-Link Activity Check",
                  body: "Complete 1 Shrinkme.io + Cloudflare Turnstile link inside dash.vertexnodes.top to reset your 72h uptime clock.",
                },
                {
                  step: "Timer Expires",
                  title: "30-Minute Grace Window",
                  body: "If you miss the 72h mark, a 30-minute grace window gives you a final chance to renew before the VM is suspended.",
                },
                {
                  step: "While Suspended",
                  title: "3-Link Reactivation",
                  body: "Your disk data stays intact while suspended. Complete 3 Shrinkme.io + Turnstile verification links to power it back on.",
                },
                {
                  step: "Day 15 Suspended",
                  title: "Permanent VM Deletion",
                  body: "VMs remaining suspended for 15 days are permanently deleted so unused Ryzen 9 5950X capacity returns to active users.",
                },
              ].map((stage) => (
                <div key={stage.title} className="space-y-2 p-5 sm:p-6">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-blue-400">
                    {stage.step}
                  </p>
                  <h3 className="text-sm font-semibold text-white">
                    {stage.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-neutral-400">
                    {stage.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Accessible Screenshot Lightbox Modal */}
      {activeLightboxImage && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxImage.alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/[0.16] bg-[#07080b]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] bg-black px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="truncate font-mono text-xs font-semibold text-blue-400">
                  {activeLightboxImage.stepTitle}
                </p>
                <p className="truncate text-xs text-neutral-400">
                  Screenshot {lightboxIndex + 1} of {allImages.length}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + allImages.length) % allImages.length,
                    )
                  }
                  aria-label="Previous screenshot"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-white/[0.12] bg-[#0c0e13] text-white transition-colors hover:border-white/30"
                >
                  <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % allImages.length)
                  }
                  aria-label="Next screenshot"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-white/[0.12] bg-[#0c0e13] text-white transition-colors hover:border-white/30"
                >
                  <ChevronRightIcon className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-white/[0.12] bg-[#0c0e13] text-white transition-colors hover:border-white/30"
                >
                  <XMarkIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div className="flex flex-1 items-center justify-center overflow-auto bg-black p-4 sm:p-6">
              <Image
                src={activeLightboxImage.src}
                alt={activeLightboxImage.alt}
                width={activeLightboxImage.width}
                height={activeLightboxImage.height}
                sizes="90vw"
                className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain"
                priority
              />
            </div>

            {/* Caption Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-black px-4 py-3 text-xs text-neutral-300 sm:px-6">
              <span>{activeLightboxImage.caption}</span>
              <span className="font-mono text-[11px] text-neutral-400">
                Left / Right arrow keys navigate · Esc closes
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
