"use client";

import React from "react";
import { VERTEX_LOGO_PATH } from "@/components/vertex-logo";

export function VertexIsoHeroSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1120 760"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Isometric Vertex Nodes bare-metal architecture showing Ryzen 9 5950X Proxmox KVM nodes, Pterodactyl 1-click apps, Cloudflare Tunnel, Eon AI, NVMe Gen4 storage, and global FRA NYC SGP regions"
    >
      <defs>
        <linearGradient id="vx-board-top" x1="180" y1="120" x2="960" y2="620" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#091536" />
          <stop offset="50%" stopColor="#060c20" />
          <stop offset="100%" stopColor="#040817" />
        </linearGradient>
        <linearGradient id="vx-board-edge-l" x1="80" y1="390" x2="560" y2="690" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="vx-board-edge-r" x1="560" y1="690" x2="1040" y2="390" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e40af" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="vx-hub-bar" x1="485" y1="415" x2="645" y2="395" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
        <linearGradient id="vx-ryzen-grad" x1="550" y1="150" x2="600" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
        <radialGradient id="vx-center-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.38" />
          <stop offset="50%" stopColor="#2563eb" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#040712" stopOpacity="0" />
        </radialGradient>
        <filter id="vx-glow-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Ambient Star / Pixel Dust */}
      <g opacity="0.55">
        <rect x="92" y="136" width="4" height="4" fill="#38bdf8" className="vx-iso-pulse" />
        <rect x="218" y="92" width="3" height="3" fill="#93c5fd" />
        <rect x="960" y="108" width="4" height="4" fill="#38bdf8" />
        <rect x="1038" y="210" width="3" height="3" fill="#f59e0b" className="vx-iso-pulse" />
        <rect x="134" y="560" width="4" height="4" fill="#2563eb" />
        <rect x="925" y="618" width="4" height="4" fill="#10b981" className="vx-iso-pulse" />
        <rect x="330" y="655" width="3" height="3" fill="#93c5fd" />
      </g>

      {/* ── Isometric Base Platform Slab ───────────────────────────────── */}
      {/* Bottom Slab Side Bevels */}
      <polygon points="88,390 560,676 560,694 88,408" fill="url(#vx-board-edge-l)" opacity="0.9" />
      <polygon points="1032,390 560,676 560,694 1032,408" fill="url(#vx-board-edge-r)" opacity="0.9" />
      {/* Top Surface */}
      <polygon
        points="560,104 1032,390 560,676 88,390"
        fill="url(#vx-board-top)"
        stroke="#2563eb"
        strokeOpacity="0.45"
        strokeWidth="1.4"
      />

      {/* Isometric Grid Lines (8×8 lattice) */}
      <g stroke="#2563eb" strokeOpacity="0.24" strokeWidth="1">
        {[1, 2, 3, 4, 5, 6, 7].map((step) => {
          const t = step / 8;
          const x1 = 560 + (1032 - 560) * t;
          const y1 = 104 + (390 - 104) * t;
          const x2 = 88 + (560 - 88) * t;
          const y2 = 390 + (676 - 390) * t;

          const x3 = 560 + (88 - 560) * t;
          const y3 = 104 + (390 - 104) * t;
          const x4 = 1032 + (560 - 1032) * t;
          const y4 = 390 + (676 - 390) * t;
          return (
            <React.Fragment key={step}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} />
              <line x1={x3} y1={y3} x2={x4} y2={y4} />
            </React.Fragment>
          );
        })}
      </g>

      {/* Center Radial Aura */}
      <ellipse cx="565" cy="390" rx="220" ry="130" fill="url(#vx-center-glow)" />

      {/* ── Animated Data Bus Connections to Center Hub ────────────────── */}
      <g stroke="#38bdf8" strokeWidth="1.8" strokeOpacity="0.72" fill="none">
        {/* Ryzen 9 -> Hub */}
        <path d="M565 245 L565 340" className="vx-iso-flow" />
        {/* Proxmox KVM -> Hub */}
        <path d="M350 375 L505 385" className="vx-iso-flow" />
        {/* Pterodactyl -> Hub */}
        <path d="M445 305 L530 355" className="vx-iso-flow" />
        {/* Cloudflare Tunnel -> Hub */}
        <path d="M415 480 L520 420" className="vx-iso-flow" />
        {/* Hub -> Global FRA/NYC/SGP */}
        <path d="M635 355 L780 285" className="vx-iso-flow" />
        {/* Hub -> NVMe Gen4 */}
        <path d="M635 420 L745 480" className="vx-iso-flow" />
        {/* Hub -> Eon AI */}
        <path d="M565 440 L565 525" className="vx-iso-flow" />
      </g>

      {/* Animated Signal Dots along Bus */}
      <g>
        <circle cx="485" cy="330" r="3.8" fill="#10b981" className="vx-iso-pulse" />
        <circle cx="515" cy="348" r="3.5" fill="#38bdf8" className="vx-iso-pulse" />
        <circle cx="675" cy="335" r="3.8" fill="#38bdf8" className="vx-iso-pulse" />
        <circle cx="715" cy="316" r="3.5" fill="#10b981" className="vx-iso-pulse" />
        <circle cx="688" cy="449" r="3.8" fill="#f59e0b" className="vx-iso-pulse" />
        <circle cx="468" cy="449" r="3.8" fill="#38bdf8" className="vx-iso-pulse" />
      </g>

      {/* Floating Binary / Telemetry Streams */}
      <g fill="#93c5fd" fillOpacity="0.45" fontFamily="Departure Mono, monospace" fontSize="10.5">
        <text x="646" y="318" transform="rotate(28 646 318)">1011001 · KVM</text>
        <text x="415" y="422" transform="rotate(-28 415 422)">TLS:443 · TUNNEL</text>
        <text x="642" y="458" transform="rotate(28 642 458)">NVME GEN4 · ECC</text>
      </g>

      {/* ── TOP LEFT BANNER: VERTEX INFRASTRUCTURE ─────────────────────── */}
      <g transform="translate(335, 224) skewY(-29)">
        <rect x="0" y="0" width="154" height="24" rx="4" fill="#091536" stroke="#38bdf8" strokeOpacity="0.45" />
        <text x="10" y="16" fill="#e2e8f0" fontFamily="Departure Mono, monospace" fontSize="10.5" letterSpacing="0.8">
          VERTEX INFRASTRUCTURE
        </text>
      </g>

      {/* ── TOP NODE: RYZEN 9 5950X TOWER ──────────────────────────────── */}
      <g transform="translate(534, 152)">
        {/* Isometric Server Tower */}
        <polygon points="30,0 56,15 30,30 4,15" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1" />
        <polygon points="4,15 30,30 30,96 4,81" fill="#0b1532" stroke="#3b82f6" strokeOpacity="0.6" />
        <polygon points="56,15 30,30 30,96 56,81" fill="url(#vx-ryzen-grad)" opacity="0.92" />
        {/* Dual Fans */}
        <circle cx="17" cy="40" r="7" fill="#040712" stroke="#38bdf8" strokeWidth="1.2" />
        <circle cx="17" cy="64" r="7" fill="#040712" stroke="#38bdf8" strokeWidth="1.2" />
        {/* Label */}
        <g transform="translate(-8, 92) skewY(-29)">
          <rect x="0" y="0" width="76" height="19" rx="3" fill="#091536" stroke="#38bdf8" strokeOpacity="0.45" />
          <text x="8" y="13" fill="#ffffff" fontFamily="Departure Mono, monospace" fontSize="9.5">
            RYZEN 9
          </text>
        </g>
        <g transform="translate(74, 24) skewY(29)">
          <rect x="0" y="0" width="84" height="19" rx="3" fill="#0b1d45" stroke="#60a5fa" strokeOpacity="0.5" />
          <text x="7" y="13" fill="#93c5fd" fontFamily="Departure Mono, monospace" fontSize="9.5">
            4.9 GHZ ECC
          </text>
        </g>
      </g>

      {/* ── MID-LEFT NODE: PTERODACTYL 1-CLICK ─────────────────────────── */}
      <g transform="translate(404, 260)">
        <polygon points="36,0 72,20 36,40 0,20" fill="#0f2557" stroke="#38bdf8" strokeWidth="1.1" />
        <polygon points="0,20 36,40 36,68 0,48" fill="#09132d" stroke="#2563eb" strokeOpacity="0.6" />
        <polygon points="72,20 36,40 36,68 72,48" fill="#172554" stroke="#38bdf8" strokeOpacity="0.5" />
        {/* Status bars */}
        <rect x="12" y="34" width="4" height="14" fill="#38bdf8" />
        <rect x="19" y="31" width="4" height="19" fill="#10b981" />
        <rect x="26" y="36" width="4" height="16" fill="#2563eb" />
        <g transform="translate(10, 56) skewY(-29)">
          <rect x="0" y="0" width="90" height="19" rx="3" fill="#091536" stroke="#38bdf8" strokeOpacity="0.45" />
          <text x="8" y="13" fill="#ffffff" fontFamily="Departure Mono, monospace" fontSize="9.5">
            PTERODACTYL
          </text>
        </g>
      </g>

      {/* ── FAR-LEFT NODE: PROXMOX KVM RACK ────────────────────────────── */}
      <g transform="translate(274, 314)">
        {/* 3 Stacked KVM Cubes */}
        <g transform="translate(20, 0)">
          <polygon points="24,0 48,14 24,28 0,14" fill="#172554" stroke="#60a5fa" strokeWidth="1" />
          <polygon points="0,14 24,28 24,52 0,38" fill="#081028" stroke="#3b82f6" strokeOpacity="0.5" />
          <polygon points="48,14 24,28 24,52 48,38" fill="#101e46" stroke="#60a5fa" strokeOpacity="0.4" />
        </g>
        <g transform="translate(0, 32)">
          <polygon points="24,0 48,14 24,28 0,14" fill="#1e3a8a" stroke="#38bdf8" strokeWidth="1" />
          <polygon points="0,14 24,28 24,54 0,40" fill="#081028" stroke="#3b82f6" strokeOpacity="0.6" />
          <polygon points="48,14 24,28 24,54 48,40" fill="#112250" stroke="#38bdf8" strokeOpacity="0.5" />
          <rect x="8" y="25" width="3" height="11" fill="#10b981" />
          <rect x="14" y="29" width="3" height="11" fill="#38bdf8" />
        </g>
        <g transform="translate(40, 32)">
          <polygon points="24,0 48,14 24,28 0,14" fill="#1e3a8a" stroke="#38bdf8" strokeWidth="1" />
          <polygon points="0,14 24,28 24,54 0,40" fill="#081028" stroke="#3b82f6" strokeOpacity="0.6" />
          <polygon points="48,14 24,28 24,54 48,40" fill="#112250" stroke="#38bdf8" strokeOpacity="0.5" />
          <rect x="8" y="25" width="3" height="11" fill="#f59e0b" />
          <rect x="14" y="29" width="3" height="11" fill="#38bdf8" />
        </g>
        <g transform="translate(22, 86) skewY(-29)">
          <rect x="0" y="0" width="90" height="19" rx="3" fill="#091536" stroke="#38bdf8" strokeOpacity="0.45" />
          <text x="7" y="13" fill="#ffffff" fontFamily="Departure Mono, monospace" fontSize="9.5">
            PROXMOX KVM
          </text>
        </g>
      </g>

      {/* ── BOTTOM-LEFT NODE: CLOUDFLARE TUNNEL / ZERO IPV4 ────────────── */}
      <g transform="translate(342, 464)">
        <ellipse cx="46" cy="40" rx="44" ry="24" fill="#091536" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.2" />
        <ellipse cx="70" cy="28" rx="34" ry="19" fill="#0d1e48" stroke="#60a5fa" strokeOpacity="0.5" strokeWidth="1.1" />
        <text x="20" y="44" fill="#93c5fd" fontFamily="Departure Mono, monospace" fontSize="10.5">
          CF TUNNEL
        </text>
        <g transform="translate(-14, 62) skewY(29)">
          <rect x="0" y="0" width="96" height="19" rx="3" fill="#091536" stroke="#38bdf8" strokeOpacity="0.45" />
          <text x="8" y="13" fill="#ffffff" fontFamily="Departure Mono, monospace" fontSize="9.5">
            ZERO IPV4 NAT
          </text>
        </g>
      </g>

      {/* ── CENTER HERO HUB: VERTEX ONE CONTROL PLANE ──────────────────── */}
      <g transform="translate(495, 336)" filter="url(#vx-glow-soft)">
        {/* Glowing Platform Slab */}
        <polygon points="70,0 140,40 70,80 0,40" fill="#0b1736" stroke="#38bdf8" strokeWidth="1.8" />
        <polygon points="0,40 70,80 70,92 0,52" fill="#2563eb" />
        <polygon points="140,40 70,80 70,92 140,52" fill="url(#vx-hub-bar)" />

        {/* Authentic Vertex Geometric V Emblem on Hub */}
        <g transform="translate(50, 20) scale(0.165)">
          <path d={VERTEX_LOGO_PATH} fill="#ffffff" />
        </g>

        {/* Floating Control Plane Status Badges */}
        <text x="70" y="-12" textAnchor="middle" fill="#e2e8f0" fontFamily="Departure Mono, monospace" fontSize="11" letterSpacing="1">
          VERTEX PANEL
        </text>
        <text x="70" y="114" textAnchor="middle" fill="#ffffff" fontFamily="Departure Mono, monospace" fontSize="11" letterSpacing="1">
          ONE CONTROL PLANE
        </text>

        {/* 3 Micro Mode Pills */}
        <g transform="translate(-8, 124)">
          <rect x="0" y="0" width="48" height="18" rx="3" fill="#064e3b" stroke="#10b981" strokeOpacity="0.8" />
          <text x="24" y="12.5" textAnchor="middle" fill="#a7f3d0" fontFamily="Departure Mono, monospace" fontSize="9">
            DEPLOY
          </text>

          <rect x="54" y="0" width="48" height="18" rx="3" fill="#1e3a8a" stroke="#38bdf8" strokeOpacity="0.8" />
          <text x="78" y="12.5" textAnchor="middle" fill="#bae6fd" fontFamily="Departure Mono, monospace" fontSize="9">
            TUNNEL
          </text>

          <rect x="108" y="0" width="48" height="18" rx="3" fill="#451a03" stroke="#f59e0b" strokeOpacity="0.8" />
          <text x="132" y="12.5" textAnchor="middle" fill="#fde68a" fontFamily="Departure Mono, monospace" fontSize="9">
            BOLTS
          </text>
        </g>
      </g>

      {/* ── BOTTOM-CENTER NODE: EON AI + CLI ───────────────────────────── */}
      <g transform="translate(514, 526)">
        <rect x="30" y="0" width="42" height="30" rx="7" fill="#0b1736" stroke="#38bdf8" strokeWidth="1.4" />
        <circle cx="44" cy="15" r="3" fill="#10b981" />
        <circle cx="58" cy="15" r="3" fill="#38bdf8" />
        <rect x="0" y="42" width="104" height="30" rx="4" fill="#091536" stroke="#2563eb" strokeOpacity="0.65" />
        <text x="52" y="55" textAnchor="middle" fill="#ffffff" fontFamily="Departure Mono, monospace" fontSize="9.5">
          EON AI + CLI
        </text>
        <text x="52" y="67" textAnchor="middle" fill="#93c5fd" fontFamily="Departure Mono, monospace" fontSize="8.5">
          10 FREE · +2 PRO
        </text>
      </g>

      {/* ── TOP-RIGHT NODE: GLOBAL 3-REGION GLOBE (FRA · NYC · SGP) ────── */}
      <g transform="translate(756, 178)">
        <circle cx="64" cy="64" r="52" fill="#08132f" fillOpacity="0.8" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.2" />
        <ellipse cx="64" cy="64" rx="26" ry="52" stroke="#2563eb" strokeOpacity="0.55" strokeWidth="1" />
        <ellipse cx="64" cy="64" rx="52" ry="22" stroke="#2563eb" strokeOpacity="0.55" strokeWidth="1" />
        <line x1="12" y1="64" x2="116" y2="64" stroke="#38bdf8" strokeOpacity="0.4" />
        {/* 3 Live Region Nodes */}
        <circle cx="44" cy="48" r="5" fill="#10b981" className="vx-iso-pulse" />
        <circle cx="66" cy="70" r="5" fill="#38bdf8" className="vx-iso-pulse" />
        <circle cx="88" cy="54" r="5" fill="#10b981" className="vx-iso-pulse" />
        <g transform="translate(116, 18) skewY(29)">
          <rect x="0" y="0" width="96" height="30" rx="3" fill="#091536" stroke="#38bdf8" strokeOpacity="0.45" />
          <text x="8" y="13" fill="#ffffff" fontFamily="Departure Mono, monospace" fontSize="9.5">
            FRA · NYC · SGP
          </text>
          <text x="8" y="25" fill="#93c5fd" fontFamily="Departure Mono, monospace" fontSize="8.5">
            3 GLOBAL REGIONS
          </text>
        </g>
      </g>

      {/* ── BOTTOM-RIGHT NODE: NVME GEN4 + INCUS/VMGUARD STORAGE ───────── */}
      <g transform="translate(724, 444)">
        {[0, 18, 36].map((dy) => (
          <g key={dy} transform={`translate(0, ${dy})`}>
            <polygon points="48,0 96,26 48,52 0,26" fill="#0f214f" stroke="#60a5fa" strokeWidth="1.1" />
            <polygon points="0,26 48,52 48,64 0,38" fill="#071026" stroke="#2563eb" strokeOpacity="0.6" />
            <polygon points="96,26 48,52 48,64 96,38" fill="#152c66" stroke="#38bdf8" strokeOpacity="0.45" />
          </g>
        ))}
        <g transform="translate(6, 98) skewY(29)">
          <rect x="0" y="0" width="96" height="19" rx="3" fill="#091536" stroke="#38bdf8" strokeOpacity="0.45" />
          <text x="8" y="13" fill="#ffffff" fontFamily="Departure Mono, monospace" fontSize="9.5">
            13–96 GB ECC
          </text>
        </g>
        <g transform="translate(96, 86) skewY(-29)">
          <rect x="0" y="0" width="84" height="19" rx="3" fill="#091536" stroke="#10b981" strokeOpacity="0.5" />
          <text x="8" y="13" fill="#a7f3d0" fontFamily="Departure Mono, monospace" fontSize="9.5">
            NVME GEN4
          </text>
        </g>
      </g>
    </svg>
  );
}
