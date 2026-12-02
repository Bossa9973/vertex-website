"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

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
   4. Industrial Telemetry Primitives: SegmentedMeter, FluidPillTabs, CopyBar
   ========================================================================== */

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
    <div className="inline-flex flex-wrap items-center gap-[1px] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.08)] rounded-[4px] overflow-hidden">
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-[13px] font-medium transition-colors cursor-pointer border-0 ${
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
      className={`inline-flex items-center gap-2 rounded-[4px] border border-[rgba(255,255,255,0.16)] bg-[#0B0B0D] p-1 pl-3 ${className}`}
    >
      <span className="vx-mono text-[12.5px] text-[#E4E4E7] truncate max-w-[240px]">
        {label ?? value}
      </span>
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex items-center gap-1.5 rounded-[3px] px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer border-0 ${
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
   5. Brand SVG Helper & Monospace ISO Location Tag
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
  className = "w-5 h-5",
}: {
  slug: BrandSlug;
  alt?: string;
  className?: string;
}) {
  return (
    <img
      src={`/icons/brands/${slug}.svg`}
      alt={alt ?? slug}
      className={`object-contain shrink-0 ${MONO_WHITE_ON_DARK.has(slug) ? "brightness-0 invert" : ""} ${className}`}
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
