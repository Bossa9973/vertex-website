# VERTEX WEBSITE DESIGN & EXECUTION SPECIFICATION

Pure `#000000` obsidian canvas, `1px` `border-white/[0.08]` hairline geometry, single Cobalt `#2563eb` / `#3b82f6` accent, unified `.container-page` (`1152px`), and direct, factual bare-metal hosting copy across every route.

---

## 1. Visual Identity & Anti-Slop Principles

### Core UX Standard
Visitors see within three seconds what Vertex Nodes offers and how the model works:
- Bare-metal AMD Ryzen 9 5950X Proxmox KVM servers from `13 GB` to `96 GB` DDR4 ECC RAM and `100 GB` to `800 GB` NVMe Gen4 SSD.
- Community-earned BOLTs + 72-hour verification checks for free servers, or Paid Dedicated IPv4 plans from `$14/mo` in crypto with zero activity checks.
- Live catalog hydration from `/api/catalog` (`dash.vertexnodes.top/api/public/catalog`) with honest fallback labeling.

### Design System Tokens
- **Canvas**: Pure `#000000` obsidian (`--v-ground: #000000`, `bg-black`). No off-black slate drift (`#050506`, `#0b0c10`, `#0d0e11`, `#12141a`).
- **Layout Grid**: Unified `.container-page` (`1152px` content width + responsive `--gutter`) on every section, navigation bar, subpage, and footer.
- **Surfaces & Hairlines**: `1px` `border-white/[0.08]` hairlines (`divide-x` / `divide-y`), flat `#0a0a0a` `.panel-surface`, `#000000` `.panel-well`, and `rounded-xl` (`12px`) geometry throughout. Zero `.grain` SVG noise overlays, zero `backdrop-blur-xl` gloss, zero `grid-backdrop`, zero `plate-card` multi-layer card nesting, and zero `blur-3xl` radial glow blobs.
- **Primary Cobalt CTAs (`.panel-cta`)**: `bg-gradient-to-t from-blue-500 to-blue-600 border border-blue-500 rounded-xl text-white`.
- **Secondary Obsidian CTAs (`.panel-btn-secondary`)**: `bg-neutral-900/80 border border-white/[0.08] rounded-xl text-[#f4f5f8]`.
- **Semantic Signals**:
  - **Cobalt `#2563eb` / `#3b82f6`**: Primary actions, active tabs, and active navigation underline.
  - **Warm Amber `#f59e0b`**: Strictly on BOLTs amounts paired with bare `BoltMark` (`viewBox="0 0 245.25 214.5"`, `currentColor`).
  - **Emerald `#10b981`**: Strictly on live operational status text and completed installer states.

### Motion & Accordions
- **Immediate Visibility**: Zero `blur(10px)` `[data-reveal]` scroll-hiding lockouts; all sections render at full opacity immediately.
- **Native CSS FAQ Accordions**: `details.eon-faq` scoped inside `@layer components` (`interpolate-size: allow-keywords`, `400ms`), with a single shared top hairline and zero double borders.
- **Framer Motion & NumberFlow**: Smooth spring transitions for tier/mode switchers and `@number-flow/react` (`useGrouping: true`) for live tier specifications.
- **Reduced Motion**: Respects `prefers-reduced-motion: reduce` cleanly (`animation-iteration-count: 1 !important`).

### Absolute Bans
1. **Zero Fake Interactive Demos or Stock Renders**: No fake `RealPanelProof` mocks, no fabricated daemon logs or demo URLs, no strawman competitor comparison boxes, and no fake macOS window dots.
2. **Zero Emojis & Decorative Unicode**: No flag/coin/reaction emojis, no raw `✓`, `→`, `←`, `−`, or manual `•` bullets inside `<ul><li>`.
3. **Zero AI-Slop Iconography & Copy**: No `lucide-react` decorative icon soup (`Sparkles`, `Zap`, `Gift`, `CheckCircle2`), no square icon boxes (`h-9`..`h-12`), no decorative `h-1.5` status dots, no `TIER 01` / `01..04` numbering, no `bg-clip-text` gradient headlines, no multi-theme switcher, and no repetitive `"zero X"` marketing filler. Use `@heroicons/react/24/outline` strictly on interactive controls.
4. **Canonical Domain Only**: Always `vertexnodes.top` (`dash.vertexnodes.top`, `ssh.vertexnodes.top`, `support@vertexnodes.top`).

---

## 2. Landing & Subpage Architecture

### Landing Page (`/`)
1. **`BeastComparisonHero`**: Direct technical headline, concise 2-line spec summary, `.panel-cta` (`Open Panel`) + `.panel-btn-secondary` (`See all plans`), plus a live `/api/catalog`-hydrated tier preview (`13 GB / 32 GB / 50 GB / 96 GB`) with `<NumberFlow />` specs and live node availability.
2. **`HonestModelBand`**: 3 hairline-divided factual columns (`Community BOLTs`, `72-hour active check`, `Dedicated IPv4 & Resellers`).
3. **`PlanMatrixTable` (`#plans`)**: All 10 Free BOLTs tiers and 4 Paid Dedicated-IPv4 tiers with Cobalt tab switcher, desktop hairline table + stacked mobile rows, and attached Reseller strip.
4. **`HostingFaq` + `HostingClosingCta` + `SiteFooter`**: Smooth `details.eon-faq` questions, single-hairline closing CTA, and 4-column `#000000` footer.

### Subpages (`/plans`, `/apps`, `/resellers`, `/status`, `/guides`, `/faq`, `/privacy`, `/terms`)
- Unified `.container-page` (`1152px`), `#000000` obsidian + `1px` `border-white/[0.08]` hairlines, `rounded-xl` controls, `@heroicons/react/24/outline` on interactive controls only, and per-route `alternates.canonical` + `openGraph.url` metadata.

---

## 3. Real Product Facts (Single Source of Truth)

All copy and data stay 100% faithful to `lib/vertex-data.ts`:

- **Canonical URLs**:
  - Marketing Site: `https://vertexnodes.top`
  - Vertex Panel: `https://dash.vertexnodes.top` (`/auth/login`, `/auth/register`, `/earn`, `/credits`, `/reseller`, `/guides/pterodactyl`, `/device`)
  - Live Catalog API Proxy: `GET /api/catalog` (`app/api/catalog/route.ts` proxies `https://dash.vertexnodes.top/api/public/catalog` with 4s timeout, item-level schema validation, short-lived caching for live responses only, and `{ source: "live" | "fallback", ... }`; client dedup & signal/race-safe state in `lib/catalog-client.ts`)
  - Discord Community: `https://discord.gg/freevps`
  - Reverse SSH Relay: `ssh.vertexnodes.top`
  - Support Email: `support@vertexnodes.top`
- **Hardware**: AMD Ryzen 9 5950X (16-core / 32-thread Zen 3 up to 4.9 GHz), DDR4 ECC RAM, NVMe Gen4 SSD, Proxmox VE KVM, QEMU Guest Agent.
- **10 Free / BOLTs KVM Tiers** (Linux-only: `Ubuntu 24.04`, `Ubuntu 22.04`, `Debian 12`, `AlmaLinux 9`, `Alpine 3.19`, `Arch Linux`):
  | Plan | vCPU | DDR4 RAM | NVMe Disk | BOLTs / 30d | Discord Invites |
  | --- | --- | --- | --- | --- | --- |
  | VPS Nano | 3 | 13 GB (13312 MB) | 100 GB | 1,000 | 5 |
  | VPS Micro | 4 | 21 GB (21504 MB) | 160 GB | 1,600 | 8 |
  | VPS Mini | 6 | 25 GB (25600 MB) | 200 GB | 2,000 | 10 |
  | VPS Small | 6 | 30 GB (30720 MB) | 240 GB | 2,400 | 12 |
  | VPS Medium | 8 | 32 GB (32768 MB) | 300 GB | 3,000 | 15 |
  | VPS Large | 8 | 40 GB (40960 MB) | 320 GB | 3,200 | 16 |
  | VPS XL | 10 | 50 GB (51200 MB) | 400 GB | 4,000 | 20 |
  | VPS XXL | 10 | 64 GB (65536 MB) | 500 GB | 5,000 | 25 |
  | VPS Jumbo | 12 | 80 GB (81920 MB) | 650 GB | 6,000 | 30 |
  | VPS Enterprise | 16 | 96 GB (98304 MB) | 800 GB | 8,000 | 40 |
- **BOLTs & Free Lifecycle Rules**: 8,000 BOLTs non-transferable cap; 200 BOLTs per valid Discord invite (account > 3 months; counter resets on claim); 1× boost = 3,000 BOLTs/mo, 2× boosts = 5,000 BOLTs/mo; chat milestones 200/300 msgs = 3,000 BOLTs when active; 2× events / Happy Hour / `/redeem`; vetted support resolution 22–30 BOLTs/ticket (up to 300/day). Max 2 active free VMs, 30-day BOLTs renewal, 72-hour Shrinkme.io + Cloudflare Turnstile check, 30-min grace window, 3 verification links to reactivate suspended VM, permanent deletion after 15 days.
- **4 Paid Dedicated-IPv4 Fallback Tiers** (live hydrated from catalog API; ordered via Discord sales tickets; Linux + Windows custom ISOs; zero 72h checks; crypto `BTC`, `ETH`, `SOL`, `USDT`, `LTC`):
  - Dedicated KVM Starter: 4 vCPU / 16 GB DDR4 / 150 GB NVMe — `$14/mo`
  - Dedicated KVM Pro: 8 vCPU / 32 GB DDR4 / 300 GB NVMe — `$26/mo`
  - Dedicated KVM Cluster: 12 vCPU / 64 GB DDR4 / 500 GB NVMe — `$48/mo`
  - Dedicated KVM Ultra: 16 vCPU / 96 GB DDR4 / 800 GB NVMe — `$74/mo`
- **Fallback Nodes** (live hydrated from API): `Node DE-1` (`DE`, Frankfurt, Germany), `Node US-1` (`US`, New York, USA), `Node SG-1` (`SG`, Singapore).
- **1-Click Apps & Access**:
  - Pterodactyl Panel + Wings over Cloudflare Zero Trust Tunnel (`panel.yourdomain.com` to `http://localhost:80`, `node1.yourdomain.com` to `http://localhost:8080`, Nginx + PHP 8.3 + MariaDB + Redis + Docker + Wings + `cloudflared`, credentials delivered to dashboard + Discord DM).
  - Incus VPS Discord Bot + VMGuard (nested LXD/LXC container hosting via Discord slash commands + anti-abuse protection).
  - Zero-IPv4 Access: `sish` (`ssh.vertexnodes.top`), `tmate`, `sshx`, Proxmox `noVNC` / `xterm.js`.
  - Eon AI: 24/7 Discord AI support, automated ticket auditing, `/device` OAuth CLI auth.
- **Reseller Program**:
  - Zero-Cost Partner: `$0` upfront, up to `30%` custom markup over wholesale, keep `100%` of markup.
  - Own-Inventory Partner: prepaid wholesale capacity, unlimited markup, keep `100%` of checkout revenue.
  - `10%` lifetime referral commission on referred resellers' net profits.
  - Gateways: NOWPayments (primary), Maxelpay (fallback).
  - Payouts (~$10 USD min): `10 USDT` (TRC20/ERC20), `0.05 SOL`, `0.0002 BTC`, `0.15 LTC`, `0.003 ETH`.
- **Verified Public Assets**: `public/favicon.svg` + 9 real screenshots in `public/images/guides/pterodactyl/`.

---

## 4. Verification Checklist

Before final integration completion:
1. `npx tsc --noEmit` — zero TypeScript errors.
2. `npm run lint` — zero ESLint errors.
3. `npm run build` — clean Next.js production build across all routes.
4. Playwright visual & interactive inspection at desktop (`1440×900`) and mobile (`390×844`) verifying zero console/page errors, single deduplicated `/api/catalog` request, zero horizontal overflow, and consistent `#000000` obsidian + `#2563eb` cobalt hairlines across all routes.
