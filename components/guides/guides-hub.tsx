"use client";

import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cloud,
  Copy,
  Gift,
  Maximize2,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Terminal,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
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
  "/images/guides/pterodactyl/cf-sidebar-tunnels.png": { width: 229, height: 415 },
  "/images/guides/pterodactyl/cf-create-tunnel.png": { width: 1024, height: 107 },
  "/images/guides/pterodactyl/cf-tunnel-token.png": { width: 652, height: 76 },
  "/images/guides/pterodactyl/deploy-modal-ptero.jpg": { width: 863, height: 980 },
  "/images/guides/pterodactyl/deploy-modal-admin.png": { width: 724, height: 287 },
  "/images/guides/pterodactyl/deploy-status-installing.jpg": { width: 838, height: 611 },
  "/images/guides/pterodactyl/deploy-status-ready.jpg": { width: 874, height: 1024 },
  "/images/guides/pterodactyl/discord-dm-ready.png": { width: 679, height: 420 },
  "/images/guides/pterodactyl/cf-tunnel-routes.png": { width: 1024, height: 462 },
};

const GUIDE_TABS: readonly {
  id: GuideTabId;
  label: string;
  badge: string;
  icon: typeof Cloud;
}[] = [
  {
    id: "pterodactyl",
    label: "1-Click Pterodactyl + Cloudflare Tunnel",
    badge: "9 Screenshots",
    icon: Cloud,
  },
  {
    id: "ssh",
    label: "Zero-IPv4 SSH & Terminal Access",
    badge: "sish · tmate · noVNC",
    icon: Terminal,
  },
  {
    id: "bolts",
    label: "Earning BOLTs & 72h Renewals",
    badge: "Free VPS Rules",
    icon: Zap,
  },
] as const;

const SSH_COMMANDS = [
  {
    title: "Primary Reverse SSH Tunnel (sish)",
    badge: "Recommended",
    description:
      "Connect directly to your Zero-IPv4 Vertex VM from any terminal using the alias shown in your server overview.",
    command: `ssh root@<vm-alias>.${VERTEX_LINKS.sshHost} -p 2222`,
  },
  {
    title: "SSH Config Shortcut (~/.ssh/config)",
    badge: "Convenience",
    description:
      "Save your Vertex VM host locally so you can connect with a short `ssh vertex-vm` command.",
    command: `Host vertex-vm\n  HostName <vm-alias>.${VERTEX_LINKS.sshHost}\n  Port 2222\n  User root\n  ServerAliveInterval 30`,
  },
  {
    title: "Upload Files Over SCP via sish",
    badge: "File Transfer",
    description:
      "Transfer configs, plugins, or Docker Compose files securely without needing a dedicated IPv4.",
    command: `scp -P 2222 ./docker-compose.yml root@<vm-alias>.${VERTEX_LINKS.sshHost}:/root/`,
  },
  {
    title: "Instant Browser Sharing with sshx",
    badge: "Collaborative",
    description:
      "Launch an encrypted, low-latency multiplayer browser terminal for quick debugging or pair ops.",
    command: "curl -sSf https://sshx.io/get | sh && sshx",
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
      <div className="overflow-hidden rounded-control border border-line bg-ink">
        <div className="flex items-center justify-between border-b border-line bg-surface/60 px-3.5 py-2">
          <span className="font-mono text-[11px] text-muted">
            {label ?? "Command"}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-capsule border border-line bg-plate px-2.5 py-1 font-mono text-[11px] font-medium text-text transition-colors hover:border-line-strong"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-success" aria-hidden="true" />
                <span className="text-success">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
        <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-text">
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
      className="group inline-flex cursor-pointer items-center gap-2 rounded-row border border-line bg-surface px-3 py-1.5 text-left transition-colors hover:border-line-strong hover:bg-raised"
    >
      {label && (
        <span className="text-[11px] font-medium text-muted">{label}:</span>
      )}
      <code className="font-mono text-xs font-medium text-text">{value}</code>
      {copied ? (
        <Check className="h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
      ) : (
        <Copy
          className="h-3.5 w-3.5 shrink-0 text-faint transition-colors group-hover:text-accent"
          aria-hidden="true"
        />
      )}
    </button>
  );
}

function parseHashTab(hash: string): GuideTabId | null {
  const clean = hash.replace("#", "").toLowerCase();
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

function subscribeToHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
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
  const [manualTab, setManualTab] = useState<GuideTabId>("pterodactyl");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeTab: GuideTabId = parseHashTab(urlHash) ?? manualTab;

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

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % allImages.length,
        );
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + allImages.length) % allImages.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, allImages.length]);

  const handleTabSelect = (id: GuideTabId) => {
    setManualTab(id);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  };

  const openLightbox = (src: string) => {
    const idx = allImages.findIndex((item) => item.src === src);
    if (idx !== -1) setLightboxIndex(idx);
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
        {GUIDE_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleTabSelect(tab.id)}
              className={cn(
                "flex cursor-pointer items-start gap-3.5 rounded-card border p-4 text-left transition-all",
                active
                  ? "border-accent bg-plate shadow-[0_0_0_1px_var(--v-accent)]"
                  : "border-line bg-plate/60 hover:border-line-strong hover:bg-plate",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-row border",
                  active
                    ? "border-accent/40 bg-accent text-accent-contrast"
                    : "border-line bg-surface text-muted",
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <span className="inline-block rounded-capsule border border-line bg-surface px-2 py-0.5 font-mono text-[10.5px] text-muted">
                  {tab.badge}
                </span>
                <p className="mt-1.5 text-sm font-semibold text-text">
                  {tab.label}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* TAB 1: 1-Click Pterodactyl + Cloudflare Tunnel Setup */}
      {activeTab === "pterodactyl" && (
        <div className="space-y-8">
          <div className="plate-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-capsule bg-success-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-success">
                  Free · Zero-IPv4
                </span>
                <span className="rounded-capsule border border-line bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted">
                  ~5 min QEMU Guest Agent install
                </span>
              </div>
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-text sm:text-2xl">
                1-Click Pterodactyl Panel + Wings Over Cloudflare Tunnel
              </h2>
              <p className="max-w-3xl text-sm text-muted">
                No SSH or public IPv4 needed. Vertex automatically installs Nginx, MariaDB, Redis, PHP 8.3, Docker, Panel, Wings, and cloudflared inside your KVM server. Click any screenshot below to inspect it in full resolution.
              </p>
            </div>
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-capsule bg-accent px-5 text-sm font-semibold text-accent-contrast transition-all hover:brightness-110"
            >
              <span>Deploy in Panel</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <ol className="space-y-6">
            {PTERODACTYL_GUIDE_STEPS.map((step) => (
              <li
                key={step.id}
                id={`step-${step.id}`}
                className="plate-card p-5 sm:p-7"
              >
                <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-row bg-accent font-mono text-sm font-bold text-accent-contrast">
                      0{step.stepNumber}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold tracking-[-0.02em] text-text sm:text-xl">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted">{step.summary}</p>
                    </div>
                  </div>
                  <span className="self-start rounded-capsule border border-line bg-surface px-3 py-1 font-mono text-[11px] text-faint">
                    {step.images.length}{" "}
                    {step.images.length === 1 ? "screenshot" : "screenshots"}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                  {step.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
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

                {/* Real Screenshot Gallery */}
                <div
                  className={cn(
                    "mt-6 grid grid-cols-1 gap-4",
                    step.images.length === 2 && "md:grid-cols-2",
                    step.images.length >= 3 && "md:grid-cols-3",
                  )}
                >
                  {step.images.map((image) => {
                    const dims = IMAGE_DIMENSIONS[image.src] ?? {
                      width: 900,
                      height: 600,
                    };
                    return (
                      <figure
                        key={image.src}
                        className="group overflow-hidden rounded-card border border-line bg-surface/60 transition-colors hover:border-line-strong"
                      >
                        <button
                          type="button"
                          onClick={() => openLightbox(image.src)}
                          aria-label={`Zoom screenshot: ${image.alt}`}
                          className="relative flex h-56 w-full cursor-zoom-in items-center justify-center overflow-hidden bg-ink/80 p-3 sm:h-64"
                        >
                          <Image
                            src={image.src}
                            alt={image.alt}
                            width={dims.width}
                            height={dims.height}
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="max-h-full max-w-full rounded-inset object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-capsule border border-line bg-plate/90 px-2.5 py-1 font-mono text-[10.5px] font-medium text-text opacity-90 backdrop-blur-md transition-opacity group-hover:opacity-100">
                            <Maximize2 className="h-3 w-3 text-accent" aria-hidden="true" />
                            <span>Zoom</span>
                          </span>
                        </button>
                        <figcaption className="border-t border-line px-3.5 py-2.5 text-xs leading-relaxed text-muted">
                          {image.caption}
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
        <div className="space-y-6">
          <div className="plate-card p-6 sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-capsule bg-accent/15 px-3 py-0.5 font-mono text-[11px] font-semibold text-accent">
                Always Included
              </span>
              <span className="rounded-capsule border border-line bg-surface px-3 py-0.5 font-mono text-[11px] text-muted">
                Relay: {VERTEX_LINKS.sshHost}
              </span>
            </div>
            <h2 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-text sm:text-2xl">
              Zero-IPv4 SSH, tmate 1-Click Repair &amp; noVNC Fallback
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
              Free Vertex KVM servers operate behind Zero-IPv4 NAT with full outbound connectivity. Choose from four independent terminal paths depending on whether you want native SSH, browser sharing, or out-of-band hypervisor rescue.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {SSH_COMMANDS.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between space-y-3 rounded-card border border-line bg-surface/60 p-4 sm:p-5"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-text">
                        {item.title}
                      </h3>
                      <span className="rounded-capsule border border-line bg-plate px-2.5 py-0.5 font-mono text-[10.5px] text-accent">
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-muted">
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

          {/* tmate 7-Layer 1-Click Repair & noVNC */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="plate-card space-y-4 p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-row border border-line bg-surface text-bolts">
                  <Wrench className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-text">
                    tmate Web SSH &amp; 7-Layer 1-Click Repair
                  </h3>
                  <p className="font-mono text-xs text-muted">
                    Automated guest recovery via QEMU Guest Agent
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                If a tmate Web SSH session stalls after OS upgrades or network tweaks, click{" "}
                <span className="font-semibold text-text">1-Click Repair</span> in your Vertex Panel console tab. Vertex runs a 7-layer repair pipeline inside your VM without rebooting:
              </p>
              <ol className="grid grid-cols-1 gap-2 text-xs text-muted sm:grid-cols-2">
                {[
                  "1. Verify QEMU Guest Agent health",
                  "2. Check DNS & outbound NAT routing",
                  "3. Validate redsocks / proxy rules",
                  "4. Reinstall or update tmate binary",
                  "5. Regenerate ephemeral SSH keys",
                  "6. Flush stale tmate socket locks",
                  "7. Spawn fresh Web SSH & CLI token",
                ].map((layer) => (
                  <li
                    key={layer}
                    className="rounded-row border border-line bg-surface/70 px-3 py-2 font-mono text-[11px] text-text"
                  >
                    {layer}
                  </li>
                ))}
              </ol>
            </div>

            <div className="plate-card flex flex-col justify-between space-y-4 p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-row border border-line bg-surface text-accent">
                    <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-text">
                      Proxmox noVNC / xterm.js Fallback
                    </h3>
                    <p className="font-mono text-xs text-muted">
                      Out-of-band hypervisor rescue console
                    </p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-muted">
                  Misconfigured <code className="font-mono text-text">ufw</code>,{" "}
                  <code className="font-mono text-text">iptables</code>, or{" "}
                  <code className="font-mono text-text">sshd_config</code>? Open the native Proxmox noVNC or xterm.js (Coterm) console inside{" "}
                  <span className="font-mono text-text">dash.vertexnodes.top</span> — it connects at the virtual graphics/serial layer even if guest networking is completely offline.
                </p>
                <div className="space-y-2">
                  <p className="font-mono text-[11px] font-semibold text-faint uppercase">
                    Quick Firewall Rescue Commands (Inside noVNC)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <CopyChip label="Reset UFW" value="sudo ufw disable" />
                    <CopyChip label="Restart SSH" value="sudo systemctl restart ssh" />
                    <CopyChip label="Check Agent" value="systemctl status qemu-guest-agent" />
                  </div>
                </div>
              </div>

              <div className="rounded-control border border-line bg-surface/70 p-3.5 text-xs text-muted">
                <strong className="text-text">Pro Tip:</strong> Paid Dedicated-IPv4 plans expose a direct public IPv4 with unrestricted ports, while still keeping Proxmox noVNC rescue available 24/7.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Earning BOLTs & Keeping Free VPS Online */}
      {activeTab === "bolts" && (
        <div className="space-y-6">
          {/* Rules Summary Strip */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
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
              <div
                key={stat.label}
                className="plate-card p-4 sm:p-5"
              >
                <p className="font-mono text-[11px] text-faint uppercase">
                  {stat.label}
                </p>
                <p className="mt-1.5 font-mono text-xl font-bold text-text sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted">{stat.sub}</p>
              </div>
            ))}
          </div>

          {/* Earning Methods Grid */}
          <div className="plate-card p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-3 border-b border-line pb-5 sm:flex-row sm:items-end">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 rounded-capsule bg-bolts-soft px-3 py-0.5 font-mono text-[11px] font-semibold text-bolts">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>BOLTs Economy</span>
                </div>
                <h2 className="text-xl font-semibold tracking-[-0.02em] text-text sm:text-2xl">
                  How to Earn BOLTs (1,000 – 8,000 BOLTs)
                </h2>
              </div>
              <a
                href={VERTEX_LINKS.panelEarn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                <span>Open Earn Dashboard</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {BOLTS_EARN_METHODS.map((method) => (
                <div
                  key={method.id}
                  className="flex flex-col justify-between rounded-card border border-line bg-surface/60 p-4 sm:p-5"
                >
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 rounded-capsule bg-bolts-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-bolts">
                      <Gift className="h-3 w-3" aria-hidden="true" />
                      <span>{method.reward}</span>
                    </span>
                    <h3 className="text-base font-semibold text-text">
                      {method.title}
                    </h3>
                    <p className="text-xs font-medium text-text/85">
                      {method.requirement}
                    </p>
                    <p className="text-xs leading-relaxed text-muted">
                      {method.notes}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-control border border-line bg-surface/70 p-4 text-xs leading-relaxed text-muted">
              <strong className="text-text">Bonus:</strong> Verifying your email on{" "}
              <span className="font-mono text-text">dash.vertexnodes.top</span> also grants a{" "}
              <span className="font-mono font-semibold text-bolts">+10 BOLTs</span> verification bonus alongside Eon CLI access. Link your Discord account at{" "}
              <span className="font-mono text-text">/account</span> so invite, boost, and chat rewards credit automatically.
            </div>
          </div>

          {/* 72-Hour Renewal & 15-Day Deletion Lifecycle */}
          <div className="plate-card p-6 sm:p-7">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-medium tracking-wider text-bolts uppercase">
                Keeping Your Free VPS Online
              </p>
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-text sm:text-2xl">
                72-Hour Activity Check, Reactivation &amp; 15-Day Deletion Timeline
              </h2>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
              {[
                {
                  step: "Every 72 Hours",
                  title: "1-Link Activity Check",
                  icon: Clock,
                  tone: "text-success bg-success-soft",
                  body: "Complete 1 Shrinkme.io + Cloudflare Turnstile link inside dash.vertexnodes.top to reset your 72h uptime clock.",
                },
                {
                  step: "Timer Expires",
                  title: "30-Minute Grace Window",
                  icon: RefreshCw,
                  tone: "text-bolts bg-bolts-soft",
                  body: "If you miss the 72h mark, a 30-minute grace window gives you a final chance to renew before the VM is suspended.",
                },
                {
                  step: "While Suspended",
                  title: "3-Link Reactivation",
                  icon: AlertTriangle,
                  tone: "text-warning bg-bolts-soft",
                  body: "Your disk data stays intact while suspended. Complete 3 Shrinkme.io + Turnstile verification links to power it back on.",
                },
                {
                  step: "Day 15 Suspended",
                  title: "Permanent VM Deletion",
                  icon: ShieldAlert,
                  tone: "text-danger bg-danger/15",
                  body: "VMs remaining suspended for 15 days are permanently deleted so unused Ryzen 9 5950X capacity returns to active users.",
                },
              ].map((stage) => {
                const Icon = stage.icon;
                return (
                  <div
                    key={stage.title}
                    className="rounded-card border border-line bg-surface/60 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex h-8 w-8 items-center justify-center rounded-row",
                          stage.tone,
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10.5px] font-semibold text-faint uppercase">
                        {stage.step}
                      </span>
                    </div>
                    <h3 className="mt-3 text-sm font-semibold text-text">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {stage.body}
                    </p>
                  </div>
                );
              })}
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-panel border border-line-strong bg-plate shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-line bg-surface px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="truncate font-mono text-xs font-semibold text-accent">
                  {activeLightboxImage.stepTitle}
                </p>
                <p className="truncate text-xs text-muted">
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
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-capsule border border-line bg-plate text-text transition-colors hover:border-line-strong"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % allImages.length)
                  }
                  aria-label="Next screenshot"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-capsule border border-line bg-plate text-text transition-colors hover:border-line-strong"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-capsule border border-line bg-plate text-text transition-colors hover:border-line-strong"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div className="flex flex-1 items-center justify-center overflow-auto bg-ink p-4 sm:p-6">
              <Image
                src={activeLightboxImage.src}
                alt={activeLightboxImage.alt}
                width={activeLightboxImage.width}
                height={activeLightboxImage.height}
                sizes="90vw"
                className="max-h-[68vh] w-auto max-w-full rounded-row object-contain"
                priority
              />
            </div>

            {/* Caption Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-surface px-4 py-3 text-xs text-muted sm:px-6">
              <span>{activeLightboxImage.caption}</span>
              <span className="font-mono text-[11px] text-faint">
                ← / → navigate · Esc close
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
