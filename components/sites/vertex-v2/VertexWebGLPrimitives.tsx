"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import type { CatalogSource } from "@/lib/catalog-client";

/* ==========================================================================
   0. Reduced-Motion Hook (Stops Ticker Rotation & Tweens When Enabled)
   ========================================================================== */

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

/* ==========================================================================
   1. Static Architectural Dot-Matrix Backdrop (Zero WebGL / Zero Neon Orbs)
   ========================================================================== */

export function VertexPanelBackdrop() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#060607]"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,6,7,0.15) 0%, rgba(6,6,7,0.85) 60%, #060607 100%)",
        }}
      />
    </div>
  );
}

/* Keep minimal static grid shim if any route references VertexShaderCanvas */
export function VertexShaderCanvas({
  className = "",
}: {
  preset?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`vx-dot-grid opacity-30 pointer-events-none ${className}`}
    />
  );
}

/* ==========================================================================
   2. Industrial Action Wrapper (4px Sharp Frame — No Conic Beams or Pills)
   ========================================================================== */

export function LiquidMetalButton({
  children,
  className = "",
}: {
  children: React.ReactElement;
  preset?: string;
  strength?: number;
  className?: string;
}) {
  return <span className={`inline-flex ${className}`}>{children}</span>;
}

/* ==========================================================================
   3. Architectural Hairline Surface (2px Sharp Corner, 1px Border, Flat)
   ========================================================================== */

export function SpotlightSurface({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
  beam?: boolean;
  beamColor?: "blue" | "gold" | "emerald";
}) {
  return <div className={`vx-card ${className}`}>{children}</div>;
}

/* ==========================================================================
   4. Telemetry & Honest-Data Primitives:
      LiveSourceLabel, FreeLimitsStrip, SegmentedMeter, FluidPillTabs, CopyBar
   ========================================================================== */

export function LiveSourceLabel({
  source,
  className = "",
}: {
  source: CatalogSource;
  className?: string;
}) {
  const isLive = source === "live";
  return (
    <span
      className={`inline-flex items-center gap-2 vx-mono text-[11px] uppercase tracking-[0.08em] ${
        isLive ? "text-[#E4E4E7]" : "text-[#A1A1AA]"
      } ${className}`}
    >
      {isLive && <span className="vx-status-dot" aria-hidden="true" />}
      <span>{isLive ? "LIVE /API/CATALOG" : "FALLBACK SNAPSHOT"}</span>
    </span>
  );
}

export function FreeLimitsStrip({
  mode = "free",
  className = "",
}: {
  mode?: "free" | "paid";
  className?: string;
}) {
  const copy =
    mode === "free"
      ? "2 FREE VMs PER ACCOUNT · 8,000 BOLTs CAP · 72H ACTIVITY CHECK · ZERO-IPV4 NAT + TUNNEL"
      : "DEDICATED PUBLIC IPV4 · UNRESTRICTED TCP/UDP · NO 72H ACTIVITY CHECKS · LINUX, WINDOWS & CUSTOM ISOS";

  return (
    <div
      className={`w-full border border-[rgba(255,255,255,0.08)] bg-[#0B0B0D] px-4 py-3 vx-mono text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA] leading-relaxed ${className}`}
    >
      {copy}
    </div>
  );
}

export function SegmentedMeter({
  percent,
  segments = 20,
}: {
  percent: number;
  tone?: "blue" | "emerald" | "amber" | "mono";
  segments?: number;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const activeCount = Math.round((clamped / 100) * segments);

  return (
    <div className="flex items-center gap-[2px]" aria-label={`${clamped}%`}>
      {Array.from({ length: segments }).map((_, idx) => (
        <span
          key={idx}
          className={`h-2 flex-1 rounded-[1px] transition-colors duration-150 ${
            idx < activeCount ? "bg-[#E4E4E7]" : "bg-white/[0.08]"
          }`}
        />
      ))}
    </div>
  );
}

export function FluidPillTabs<T extends string>({
  tabs,
  value,
  onChange,
}: {
  tabs: { id: T; label: string; icon?: React.ReactNode; badge?: string }[];
  value: T;
  onChange: (next: T) => void;
  layoutId?: string;
}) {
  return (
    <div className="max-w-full overflow-x-auto">
      <div className="inline-flex items-center gap-[1px] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.08)] rounded-[4px] overflow-hidden">
        {tabs.map((tab) => {
          const active = tab.id === value;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={`inline-flex items-center gap-2 min-h-[44px] sm:min-h-0 px-3.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer border-0 ${
                active
                  ? "bg-[#F4F4F5] text-[#060607]"
                  : "bg-[#0B0B0D] text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#111114]"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={`vx-mono text-[11px] px-1.5 py-0.5 rounded-[2px] ${
                    active
                      ? "bg-[#060607]/10 text-[#060607]"
                      : "bg-white/[0.06] text-[#A1A1AA]"
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function CopyConfirmPill({
  value,
  label,
  className = "",
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(value);
    } catch {
      // Fallback ignored in restricted frames
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className={`inline-flex items-center justify-between gap-2 rounded-[4px] border border-[rgba(255,255,255,0.16)] bg-[#0B0B0D] p-1 pl-3 max-w-full ${className}`}
    >
      <span className="vx-mono text-[12.5px] text-[#E4E4E7] truncate">
        {label ?? value}
      </span>
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex items-center gap-1.5 shrink-0 min-h-[36px] sm:min-h-0 rounded-[4px] px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer border-0 ${
          copied
            ? "bg-[#F4F4F5] text-[#060607]"
            : "bg-[#111114] hover:bg-white/[0.12] text-[#F4F4F5]"
        }`}
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5" />
            Copied
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            Copy
          </>
        )}
      </button>
    </div>
  );
}

/* ==========================================================================
   5. Accessible Screenshot Lightbox (Focus Trap, Escape Close, Focus Restore)
   ========================================================================== */

export interface LightboxItem {
  src: string;
  alt: string;
  title: string;
}

export function ScreenshotLightbox({
  item,
  onClose,
}: {
  item: LightboxItem | null;
  onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!item) return;
    triggerRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "Tab") {
        // Single focusable control inside the dialog — trap focus cleanly
        e.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[110] bg-black/90 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full rounded-[4px] border border-[rgba(255,255,255,0.16)] bg-[#0B0B0D] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-[rgba(255,255,255,0.08)]">
          <span className="vx-mono text-[12px] text-[#E4E4E7] truncate">
            {item.title}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="w-9 h-9 sm:w-8 sm:h-8 rounded-[4px] border border-[rgba(255,255,255,0.16)] bg-[#111114] text-[#F4F4F5] hover:bg-[#1a1a1f] flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 bg-[#060607] flex items-center justify-center">
          <img
            src={item.src}
            alt={item.alt}
            width={1280}
            height={720}
            className="max-h-[78vh] w-auto h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   6. Brand SVG Helper & Monospace ISO Location Tag
   ========================================================================== */

export type BrandSlug =
  | "amd"
  | "proxmox"
  | "cloudflare"
  | "docker"
  | "nginx"
  | "redis"
  | "mariadb"
  | "php"
  | "linux"
  | "ubuntu"
  | "debian"
  | "almalinux"
  | "alpine"
  | "archlinux"
  | "windows"
  | "discord"
  | "bitcoin"
  | "ethereum"
  | "solana"
  | "litecoin"
  | "tether"
  | "pterodactyl"
  | "bash"
  | "openai"
  | "claude"
  | "gemini"
  | "deepseek"
  | "qwen"
  | "github";

const MONO_WHITE_ON_DARK = new Set<BrandSlug>([
  "amd",
  "github",
  "openai",
  "bash",
  "qwen",
]);

export function BrandIcon({
  slug,
  alt,
  monochrome = false,
  className = "w-5 h-5",
}: {
  slug: BrandSlug;
  alt?: string;
  monochrome?: boolean;
  className?: string;
}) {
  const forceMono = monochrome || MONO_WHITE_ON_DARK.has(slug);
  return (
    <img
      src={`/icons/brands/${slug}.svg`}
      alt={alt ?? slug}
      width={20}
      height={20}
      className={`object-contain shrink-0 ${forceMono ? "brightness-0 invert" : ""} ${className}`}
    />
  );
}

export function IsoLocationBadge({ code }: { code: string }) {
  return (
    <span className="vx-mono text-[11px] tracking-[0.06em] uppercase text-[#E4E4E7] bg-[#111114] border border-[rgba(255,255,255,0.12)] px-1.5 py-0.5 rounded-[2px] shrink-0">
      {code}
    </span>
  );
}
