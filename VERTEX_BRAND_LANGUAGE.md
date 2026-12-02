# Vertex Nodes — Brand Language, Design System & AI Cross-Work Specification

> **Canonical Brand**: Vertex Nodes (`Vertex`)  
> **Primary Marketing Domain**: `https://vertexnodes.top`  
> **Control Plane (Vertex Panel)**: `https://dash.vertexnodes.top`  
> **Website Repository**: `https://github.com/Bossa9973/vertex-website` (`main`)  
> **Parent Panel Repository**: `https://github.com/Bossa9973/Vertex-Panel` (`main`)  
> **Download / Raw Mirrors**:  
> - Web Raw MD: `https://vertexnodes.top/brand-language.md`  
> - Web Viewer & 1-Click Download: `https://vertexnodes.top/brand/`  
> - GitHub Raw MD: `https://raw.githubusercontent.com/Bossa9973/vertex-website/main/VERTEX_BRAND_LANGUAGE.md`  
> **Last Updated**: 2026-12-02

---

## 0. How to Use This Document (For Any AI or Engineer)

This Markdown is a **self-contained brand, architecture, component, and data specification** built for cross-work handoffs across AI tools (Claude, GPT, Gemini, Cursor, v0) and surfaces (marketing pages, dashboards, Discord/reseller storefronts, documentation, and decks).

When handing this off to another AI:
1. Treat **Section 1–3 (Brand Language, Tokens, and "Why")** as non-negotiable visual and copy law.
2. Treat **Section 4 (Component & Primitive Library)** as the exact building blocks and CSS/JSX patterns to reuse rather than inventing new rounded cards, neon glows, or icon soups.
3. Treat **Section 5 (Single Source of Truth Data)** as the only allowed hardware, pricing, node, BOLTs, and URL facts—**never invent user counts, fake node names, or demo logs**.
4. Treat **Section 6 (Absolute Bans)** as a pre-ship linter checklist.
5. Check **Section 7 (Built-In References)** for live screenshots, brand SVG icons, guide captures, and source files.

---

## 1. Brand Positioning, Voice & "Why"

### 1.1 What Vertex Nodes Is
Vertex Nodes provides **bare-metal AMD Ryzen 9 5950X Proxmox VE KVM virtual servers** (`13 GB` to `96 GB` DDR4 ECC RAM, `100 GB` to `800 GB` NVMe Gen4 SSD) across three regions (`Frankfurt DE-FRA-01`, `New York US-NYC-01`, and `Singapore / Mumbai`).

It serves three intersecting audiences on identical silicon:
1. **Free Community Builders (BOLTs Track)**: Earn compute via Discord invites, server boosts, chat quests, and support tickets (`1,000` to `8,000` BOLTs/30d), running behind Zero-IPv4 NAT + Cloudflare Tunnels / `sish` / `tmate` / `sshx` / `noVNC` with a transparent 72-hour verification check.
2. **Paid Production & Dedicated IPv4 Users**: Crypto-settled (`USDT`, `SOL`, `BTC`, `LTC`, `ETH`) KVM servers from `$14/mo` to `$74/mo` with dedicated public IPv4, unrestricted TCP/UDP ports, custom ISOs (including Windows Server), and zero 72-hour checks.
3. **Crypto-Native VPS Resellers**: White-label partners (`Zero Cost` at `$0` upfront / up to `30%` markup, or `Own Inventory` at `100%` checkout revenue) backed by NOWPayments, Maxelpay, `/pay/{uuid}` links, `/store/{slug}` storefronts, Shadow DOM `embed.js`, and a zero-login client mini panel.

### 1.2 Brand Voice & Copywriting Rules
- **Tone**: Direct, technical, bare-metal, zero-hype, radically honest.
- **Show constraints upfront**: Never hide the 72-hour Shrinkme.io + Turnstile check, the 8,000 BOLTs cap, the 2-VM free limit, or Zero-IPv4 NAT restrictions. Honesty differentiates Vertex from scammy "unlimited free VPS" hosts.
- **Write like an infrastructure spec sheet**:
  - Good: `"13 GB to 96 GB DDR4 ECC. Same silicon on every tier."`
  - Good: `"Paste your Cloudflare Zero Trust tunnel token during deploy."`
  - Bad: `"Supercharge your cloud journey with blazing-fast next-gen AI servers!"`
- **Units & Formatting**:
  - Use `tabular-nums` for all RAM, vCPU, NVMe, BOLTs, USD, and utilization metrics.
  - Uppercase monospace (`10.5px`–`11.5px`, `letter-spacing: 0.08em`–`0.12em`) for telemetry tags, ISO node codes (`DE-FRA-01`, `US-NYC-01`, `IN-BOM-01`), and section eyebrows.
  - Always use canonical domain `vertexnodes.top` (`dash.vertexnodes.top`, `ssh.vertexnodes.top`, `support@vertexnodes.top`).

### 1.3 The "Why" Behind Vertex's Design Architecture

| Decision | What We Do | **Why** (Design & Engineering Rationale) |
| :--- | :--- | :--- |
| **Obsidian Structural Grid (`/vertex` v2)** | Pure `#060607` canvas, `1200px` `.vx-spine` border-inline frame, `1px` `rgba(255,255,255,0.08)` dividers (`gap: 1px`), `#0B0B0D` cells. | Free-tier hosting sites often look untrustworthy due to neon gradients, rounded pill spam, and stock illustrations. A monochrome hardware-rack grid signals bare-metal seriousness and zero-bullshit engineering. |
| **Kill Pill Geometry (`2px` / `4px` Radii)** | Cards use `2px` (`--radius-card`), controls/buttons/inputs use `4px` (`--radius-control`), sliders use `0px` square thumbs. | Rounded `16px–24px` pills soften density and read like consumer SaaS. Sharp `2px`/`4px` corners feel like machined rack equipment, CLI panes, and Proxmox telemetry. |
| **Flush `1px` Grid Cells (Zero Nested Cards)** | Use `.vx-hairline-grid` (`display: grid; gap: 1px; background-color: var(--border-hairline);`) instead of cards-inside-cards. | Nested rounded cards waste gutter space and create visual mud ("double borders"). A single `1px` divider grid creates crisp architectural alignment from header to footer. |
| **Strictly Semantic Color** | `#F4F4F5` monochrome primary CTA; `#22C55E` / `#10b981` **only** for live operational dots/telemetry; Cobalt `#2563eb` / Sky `#38bdf8` & Amber `#f59e0b` reserved for Panel/Storefront active states and BOLTs amounts. | When every badge and border glows blue or purple, nothing has priority. Restricting color to status dots, primary focus, and BOLTs currency makes real state changes scannable in milliseconds. |
| **Static Dot-Matrix Backdrop (Zero WebGL Blobs)** | `.vx-dot-grid` (`24px × 24px` 1px radial dot matrix) + subtle vertical gradient fade. | WebGL shaders, `blur-3xl` glow blobs, and fractal grain overlays hurt low-power browser frame rates and add AI-slop visual noise without conveying server specs. |
| **Live `/api/catalog` + Honest Fallback** | Hydrate from `GET /api/catalog` (4s timeout, schema-validated via `sanitizeCatalogPayload`), falling back to `lib/vertex-data.ts` with explicit `LIVE /API/CATALOG` vs `FALLBACK SNAPSHOT` labeling. | Visitors and resellers see real node capacity and stock without client crashes if upstream panel API is unreachable—and fallback data is never disguised as fake live telemetry. |
| **Real Panel Screenshots Over Fake Mocks** | Show actual captures from `public/images/guides/pterodactyl/` (with click-to-zoom lightbox) rather than synthetic terminal animations or fake macOS window dots. | Real UI proof (`deploy-status-ready.jpg`, `cf-tunnel-routes.png`, `discord-dm-ready.png`) eliminates guesswork during onboarding and proves the 1-click installer actually exists. |

---

## 2. Visual System & Design Tokens

Vertex maintains **two coordinated dark-mode design tracks** in `vertex-website`—both share `Geist Sans` + `Geist Mono`, `tabular-nums`, and identical product facts (`lib/vertex-data.ts`). **New bare-metal marketing & cross-work should default to Track A (`/vertex` v2 Structural Grid)** unless specifically targeting the Vertex Panel (`dash.vertexnodes.top`) or classic `/` storefront (Track B).

### 2.1 Track A — Bare-Metal Structural Grid (`/vertex`, `components/sites/vertex-v2/vertex-v2.css`) — **Primary Recommended**

```css
:root {
  color-scheme: dark;

  /* Surfaces */
  --bg-canvas: #060607;           /* Deep bare-metal ground */
  --bg-surface: #0b0b0d;          /* Primary structural cell & panel surface */
  --bg-elevated: #111114;         /* Hover / active dropdown & button surface */

  /* Hairlines */
  --border-hairline: rgba(255, 255, 255, 0.08);
  --border-strong: rgba(255, 255, 255, 0.16);

  /* Ink Hierarchy */
  --text-primary: #f4f4f5;        /* Headings, primary labels, active tab text */
  --text-spec: #e4e4e7;           /* Monospace values, ISO tags, key specs */
  --text-secondary: #a1a1aa;      /* Body copy, descriptions, inactive tabs */
  --text-muted: #71717a;          /* Eyebrows, table headers, subtle metadata */

  /* High-Contrast Monochrome CTA + Strict Semantic Status */
  --cta-bg: #f4f4f5;
  --cta-text: #060607;
  --status-online: #22c55e;       /* ONLY for live node / operational dots */

  /* Sharp Geometry */
  --radius-card: 2px;
  --radius-control: 4px;

  /* Spine & Motion */
  --vx-spine-max: 1200px;
  --vx-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
}
```

### 2.2 Track B — Panel Obsidian & Cobalt Signal (`dash.vertexnodes.top` & `app/globals.css`)
Use when designing directly inside **Vertex Panel** (`Vertex-Panel`) or updating shared subpages/storefront accents:

| Token / Role | Value | Usage |
| :--- | :--- | :--- |
| **Ground / Well** | `#06070a` (`--v-ground`, `--v-ink`) | Root canvas and inset `.panel-well` code/credential blocks |
| **Surface / Plate** | `#0c1018` (`--v-plate`, `--v-surface`) | Primary `.panel-surface` / `.vertex-card` background |
| **Raised Surface** | `#121826` (`--v-raised`) | Secondary buttons (`.panel-btn-secondary`), contrast bands |
| **Borders** | `rgb(255 255 255 / 0.09)` / `0.16` | Hairlines (`--v-line`, `--v-line-strong`) |
| **Cobalt / Sky Signal** | `#2563eb` / `#38bdf8` | Active tabs, `.vertex-card-featured` ring, `focus-visible` outline (`rgb(56 189 248 / 0.8)`), active nav underline |
| **Warm Amber (BOLTs)** | `#f59e0b` (`--v-amber`) | **Strictly** for BOLTs currency amounts paired with `BoltMark` |
| **Emerald (Live)** | `#10b981` (`--v-status-live`) | **Strictly** for live operational status & completed installer milestones |
| **Panel Modal Card (Tailwind)** | `bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900 border border-white/[0.06] rounded-2xl` | Authentic `VpsDeployModal.tsx` surface; selected card uses `border-blue-500 ring-2 ring-blue-500/40 shadow-[0_0_40px_-8px_rgba(37,99,235,0.45)]` |
| **Panel Primary CTA** | `bg-gradient-to-t from-blue-500 to-blue-600 border border-blue-400/80 shadow-lg shadow-blue-800/50 text-white font-bold rounded-xl` | Authentic Panel modal deploy CTA |

### 2.3 Typography & Scale
- **Font Stack**:
  - `--font-sans`: `var(--font-geist-sans), ui-sans-serif, system-ui, -apple-system, sans-serif` (`font-feature-settings: "ss01" on, "cv01" on`, `-webkit-font-smoothing: antialiased`)
  - `--font-mono`: `var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace` (`font-variant-numeric: tabular-nums`)
- **Scale (Track A `/vertex` v2)**:
  - **Hero H1 (`.vx-h1-hero`)**: `2.35rem` (`37.6px`, line-height `1.05`) mobile → `3.35rem` (`53.6px`, line-height `1.04`) desktop (`md+`), `font-weight: 600`, `letter-spacing: -0.03em`, `text-wrap: balance`.
  - **Page H1 (`.vx-h1`)**: `2.25rem` (`1.06`) mobile → `3.25rem` (`1.05`) desktop (`md+`).
  - **Section H2 (`.vx-h2`)**: `1.75rem` (`1.12`) mobile → `2.35rem` (`1.10`) desktop (`md+`).
  - **Eyebrow (`.eyebrow-tag` / `.vx-section-tag`)**: Bare monospace (`11px`, `500`, `uppercase`, `letter-spacing: 0.12em`, `color: #71717A`, `margin-bottom: 12px`). **No pill background, no border, no rounded badge**.
  - **Body Copy**: `15.5px`–`16.5px` (`line-height: 1.65`, `#A1A1AA`) for hero/section ledes; `13.5px`–`14.5px` (`#A1A1AA`) inside grid cells.

---

## 3. Brand Mark (Inline SVG — Ready for Any Repo)

Never approximate or substitute the Vertex logo. Use this exact geometric `V` path (`viewBox="0 0 245.25 214.5"`, extracted verbatim from `Vertex-Panel/public/favicon.svg` and `components/vertex-logo.tsx`). Use `fill="currentColor"` so it adapts cleanly across dark and light surfaces.

```tsx
export const VERTEX_LOGO_PATH =
  "m9.164 19.504 41.027-.035c5.563-.008 16.586-.36 21.66.191 2.993 4.883 8.012 16.746 10.778 22.567l25.086 53.34 8.629 18.25c1.562 3.351 4.015 9.035 5.773 12.07 8.57.164 18.934.62 27.29-.508 4.398-.598 9.769-15.317 11.566-19.258l13.425-29.246c1.942-4.184 3.895-9.008 6.036-13.023 6.039-.473 15.566-.145 21.918-.137l36.91.027c-7.653 16.188-14.82 32.664-22.446 48.785-1.152 2.778-4.566 10.387-6.207 12.653-4.093.492-11.168.261-15.445.246l-26.574-.114c-5.285-.019-14.778-1.41-17.598 3.782-2.734 5.031-5.066 10.754-7.36 16.054l-15.058 34.008c-1.765 3.95-5.816 13.711-7.887 17.035-1.425.133-2.878.18-4.308.172-9.137-.05-18.363.153-27.488-.074-3.106-5.809-5.79-12.16-8.48-18.2l-11.122-24.683-43.676-95.96c-1.547-3.368-16.988-37.067-16.968-37.65Zm0 0";
```

- **Brand Lockup**: `<VertexMark className="h-5 w-5 text-[#F4F4F5]" />` + `Vertex` (`16px` `font-semibold tracking-[-0.02em]`) + optional `KVM` mono tag (`10px` `tracking-[0.12em] uppercase text-[#71717A]`).
- **BOLTs Currency Mark (`BoltMark`)**: Reuses `<VertexMark />` (`currentColor`) paired with BOLTs amounts.

---

## 4. Component & Layout Primitives Catalog

Every component below exists in `components/sites/vertex-v2/` (with shared primitives in `components/vertex-logo.tsx` and `app/globals.css`). Reuse these exact patterns when building new pages, embeds, or cross-platform UI.

### 4.1 Layout & Structural Primitives
1. **Architectural Spine (`.vx-spine`)**:
   - `max-width: 1200px; margin-inline: auto; border-inline: 1px solid rgba(255, 255, 255, 0.08);`
   - Wraps main content and navbar (`.vx-navbar` shares `max-width: 1200px` and `border-inline: 1px solid`) so vertical rails align continuously down the entire viewport.
2. **Flush Hairline Grid (`.vx-hairline-grid` / `gap-[1px] bg-[rgba(255,255,255,0.08)]`)**:
   - Parent container sets `gap: 1px; background-color: rgba(255,255,255,0.08);`.
   - Child cells set `bg-[#060607]` or `bg-[#0B0B0D]` with zero borders and zero `rounded-*`.
   - Section boundaries use `border-b border-[rgba(255,255,255,0.08)]`.
3. **Static Backdrop (`VertexPanelBackdrop`)**:
   - Fixed `inset-0 bg-[#060607]` with `24px × 24px` `radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)` at `opacity-45` and linear fade to `#060607`.

### 4.2 Controls & Interactive Primitives
1. **Buttons (`.btn-primary`, `.btn-secondary`)**:
   - **Primary (`.btn-primary` / `.vx-btn-primary`)**: `#F4F4F5` fill, `#060607` ink, `1px solid #F4F4F5`, `4px` radius, `10px 18px` padding (`sm`: `13px`, `7px 14px`), `font-weight: 500`, `active { transform: translateY(1px) }`.
   - **Secondary (`.btn-secondary` / `.vx-btn-secondary`)**: `#0B0B0D` fill, `#F4F4F5` ink, `1px solid rgba(255,255,255,0.16)`, `4px` radius; hover shifts to `#111114` and `rgba(255,255,255,0.28)`.
2. **Segmented Tab Switcher (`FluidPillTabs`)**:
   - Outer frame: `inline-flex flex-wrap gap-[1px] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.08)] rounded-[4px] overflow-hidden`.
   - Active tab: `bg-[#F4F4F5] text-[#060607]`. Inactive: `bg-[#0B0B0D] text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#111114]`. Optional `vx-mono text-[11px]` count badge.
3. **Copy Bar (`CopyConfirmPill`)**:
   - Sharp `4px` container (`border-[rgba(255,255,255,0.16)] bg-[#0B0B0D]`), truncated `vx-mono text-[12.5px]` value (e.g., `ssh ssh.vertexnodes.top`), and `Copy` / `Copied` button (`1800ms` reset).
4. **Industrial Range Slider (`.vx-range`)**:
   - `2px` hairline track (`rgba(255,255,255,0.16)`), `0px` radius, `10px × 10px` square `#F4F4F5` thumb.
5. **Segmented Telemetry Meter (`SegmentedMeter`)**:
   - 18–20 discrete `h-2 flex-1 rounded-[1px]` bars (`gap-[2px]`), active bars `#E4E4E7`, inactive `bg-white/[0.08]`. Replaces blurry progress bars or glowing sparklines.
6. **ISO Location Badge (`IsoLocationBadge`)**:
   - `vx-mono text-[11px] tracking-[0.06em] uppercase text-[#E4E4E7] bg-[#111114] border border-[rgba(255,255,255,0.12)] px-1.5 py-0.5 rounded-[2px]` (e.g., `DE-FRA-01`, `US-NYC-01`, `IN-BOM-01`).
7. **Brand SVG Helper (`BrandIcon`)**:
   - Renders `/icons/brands/{slug}.svg` (`w-4 h-4` or `w-5 h-5`). Monochrome dark marks (`amd`, `github`, `openai`, `bash`, `qwen`) apply `brightness-0 invert`.

### 4.3 Navigation, Shell & Modals (`VertexV2Shell.tsx`)
- **28px Rotating Announcement Ticker (`.vx-announcement`)**: Rotates every `8000ms` across 3 items from `VERTEX_V2_CONFIG.announcements` with a single `6px` `#22C55E` dot and trailing `ArrowRight`.
- **56px Sticky Navbar (`.vx-navbar`)**: `rgba(6,6,7,0.85)` + `backdrop-filter: blur(12px)`. Links: `Compute` (dropdown), `Apps` (dropdown), `Resources` (dropdown), `Plans`, `Resellers`, plus `Cmd/Ctrl+K` Search trigger, `Discord` link, and `Panel` CTA.
- **Mega-Dropdowns (`.vx-dropdown-panel`)**: `#0B0B0D` surface, `rgba(255,255,255,0.16)` border, `vx-popover-in` `150ms` enter, `32px × 32px` `#060607` glyph wells (`NavItemGlyph`).
- **Command Search Modal (`Cmd/Ctrl+K`)**: `max-w-[580px]`, searches `VX_SEARCH_DIRECTORY` (13 routes/anchors) with category tags (`Home`, `Plans`, `Apps`, `Resellers`, `Status`, `Guides`, `FAQ`, `Legal`).
- **Paid IPv4 / Reseller Crypto Modal (`openSalesModal("paid" | "reseller")`)**: Interactive 5-coin selector (`USDT`, `SOL`, `BTC`, `LTC`, `ETH`) via NOWPayments & Maxelpay + direct `Open Discord Ticket` / `Open Panel` actions.
- **Global Footer (`.vx-footer`)**: 4-column link directory (`Compute`, `1-Click Apps`, `Resources`, `Community`), live node count pill (`X/Y NODES ONLINE`), `ZERO-IPV4 RELAY` `CopyConfirmPill`, and legal row.

### 4.4 Landing & Subpage Sections (`VertexV2Landing.tsx`, `VertexV2Plans.tsx`, `CommissionWebGLBanner.tsx`, `VertexV2Status.tsx`, `VertexV2Faq.tsx`, `VertexV2Guides.tsx`)
1. **Split Hero + Flush Panel Frame**: `lg:grid-cols-[1.05fr_0.95fr]`. Left cell: live node status link, `vx-h1-hero`, 2-line spec copy, primary/secondary CTAs, and `HARDWARE & AUTOMATION STACK` mono ticker. Right cell: `28px` monospace bar (`dash.vertexnodes.top/deploy` + `LIVE PANEL`), expandable `/images/guides/pterodactyl/deploy-status-ready.jpg` screenshot with click-to-zoom Lightbox, and flush 3-cell ISO location bar.
2. **Compute Configurator + Live Cluster Telemetry**: `FluidPillTabs` (`Free · BOLTs` vs `Paid · Dedicated IPv4`), tier selector buttons (`formatRamGb`), 4-cell spec strip using `@number-flow/react` (`<NumberFlow />`) for RAM / vCPU / NVMe / BOLTs or USD, OS icon strip (`BrandIcon`), and live regional node rows with `IsoLocationBadge` + `SegmentedMeter`.
3. **4-Step Onboarding Pipeline**: 4 flush columns (`01`–`04` in `#63636E` `32px` mono, title, concise description, bottom mono meta bar).
4. **Asymmetric 3-Cell Hypervisor Bento**:
   - **Full-width top cell**: 1-Click Pterodactyl over Cloudflare Tunnel + 3-stage pipeline schematic (`Cloudflare Edge TLS :443` → `cloudflared Daemon` → `Panel + Wings localhost:80 & :8080`) + 6-cell stack manifest (`Nginx`, `MariaDB`, `Redis`, `PHP 8.3`, `Docker`, `Pterodactyl`).
   - **Bottom-left cell**: Incus Containers + VMGuard tabular telemetry table with `TERMINATE_CONFIRMED` vs `ALERT_ONLY` policy toggle.
   - **Bottom-right cell**: Eon 24/7 AI & CLI interactive terminal switching across 5 LLM providers (`OpenAI FREE`, `Anthropic PRO`, `Google FREE`, `DeepSeek FREE`, `Alibaba PRO`).
5. **Reseller Margin & Commission Estimator (`CommissionWebGLBanner`)**: Two variants (`variant="brand"` for `$0` upfront / up to `30%` markup, `variant="commission"` for `10%` lifetime referrals) with `.vx-range` sliders and `<NumberFlow />` monthly/annual estimates.
6. **Data Tables (`.vx-table`)**: Uppercase `#71717A` mono headers on `#060607`, `13.5px` `#E4E4E7` rows on `#0B0B0D`, `#111114` row hover. Used on `/vertex/plans` for all 10 Free BOLTs tiers.
7. **Interactive BOLTs Calculator**: Target tier picker + Boost count (`0 / 1 / 2`) + Chat bonus → calculates exact remaining valid Discord invites needed (`Math.ceil(remaining / 200)`).
8. **FAQ Accordions**:
   - Track A (`/vertex/faq`): Search input + category tabs (`All`, `Free VPS & BOLTs`, `72h Activity & Renewals`, `Paid Dedicated IPv4`, `1 Click Apps & Zero IPv4`, `Resellers & Crypto`) + crisp bordered accordion rows.
   - Track B (`globals.css`): Native CSS `details.eon-faq` with `interpolate-size: allow-keywords` (`400ms --ease-out-expo`).

---

## 5. Single Source of Truth Data (`lib/vertex-data.ts` & `vertex-v2-config.ts`)

### 5.1 Canonical Endpoints & Contacts
- **Marketing Site**: `https://vertexnodes.top` (`/vertex` hosts the Bare-Metal Structural Grid v2 showcase)
- **Vertex Panel**: `https://dash.vertexnodes.top` (`/auth/login`, `/auth/register`, `/earn`, `/credits`, `/reseller`, `/guides/pterodactyl`, `/device`)
- **Live Catalog API**: `GET https://dash.vertexnodes.top/api/public/catalog` (proxied locally via `GET /api/catalog` with 4s timeout and `sanitizeCatalogPayload`)
- **Discord**: `https://discord.gg/freevps`
- **Reverse SSH Relay**: `ssh ssh.vertexnodes.top`
- **Support Email**: `support@vertexnodes.top`

### 5.2 Bare-Metal Hardware & Nodes
- **CPU**: AMD Ryzen 9 5950X (16 cores / 32 threads Zen 3, up to 4.9 GHz boost)
- **Memory & Storage**: DDR4 ECC RAM + NVMe Gen4 SSD
- **Hypervisor & Agent**: Proxmox VE KVM + QEMU Guest Agent
- **Fallback Nodes**:
  - `DE-FRA-01` — Node DE 1 · Frankfurt, Germany (`10 Gbps`)
  - `US-NYC-01` — Node US 1 · New York, USA (`10 Gbps`)
  - `IN-BOM-01` / `SG` — Mumbai, India / Singapore (`10 Gbps`; `lib/vertex-data.ts` lists `SG-1 Singapore`, `vertex-v2-config.ts` maps `IN` / `SG` to `IN-BOM-01 Mumbai, IN` — verify live `/api/catalog` `nodes[]` at runtime)

### 5.3 Free BOLTs KVM Tiers (10 Tiers, Linux-Only)
Supported OS templates: `Ubuntu 24.04 LTS`, `Ubuntu 22.04 LTS`, `Debian 12`, `AlmaLinux 9`, `Alpine Linux 3.19`, `Arch Linux`.

| ID | Plan | vCPU | DDR4 ECC RAM | NVMe Gen4 | BOLTs / 30d | Valid Invites |
| :--- | :--- | :---: | :--- | :--- | :---: | :---: |
| 1 | VPS Nano | 3 | 13 GB (`13312 MB`) | 100 GB | 1,000 | 5 |
| 2 | VPS Micro | 4 | 21 GB (`21504 MB`) | 160 GB | 1,600 | 8 |
| 3 | VPS Mini | 6 | 25 GB (`25600 MB`) | 200 GB | 2,000 | 10 |
| 4 | VPS Small | 6 | 30 GB (`30720 MB`) | 240 GB | 2,400 | 12 |
| 5 | VPS Medium *(Popular)* | 8 | 32 GB (`32768 MB`) | 300 GB | 3,000 | 15 |
| 6 | VPS Large | 8 | 40 GB (`40960 MB`) | 320 GB | 3,200 | 16 |
| 7 | VPS XL | 10 | 50 GB (`51200 MB`) | 400 GB | 4,000 | 20 |
| 8 | VPS XXL | 10 | 64 GB (`65536 MB`) | 500 GB | 5,000 | 25 |
| 9 | VPS Jumbo | 12 | 80 GB (`81920 MB`) | 650 GB | 6,000 | 30 |
| 10 | VPS Enterprise | 16 | 96 GB (`98304 MB`) | 800 GB | 8,000 | 40 |

**Free Economy & Lifecycle Rules (`BOLTS_RULES`)**:
- Account cap: `8,000` BOLTs (non-transferable). Max `2` active free VMs per account.
- Earning: `200` BOLTs/valid Discord invite (account age > 3 months; counter resets on claim); `1×` boost = `3,000` BOLTs/mo; `2×` boosts = `5,000` BOLTs/mo; chat milestones (`200` or `300` msgs) = `3,000` BOLTs when active; `2×` events / Happy Hour / `/redeem`; vetted support resolution = `22–30` BOLTs/ticket (up to `300`/day).
- Renewal: `30`-day BOLTs cycle + `72`-hour Shrinkme.io + Cloudflare Turnstile verification check (`30`-min grace window → suspended → `3` verification links to reactivate → permanent deletion after `15` days).

### 5.4 Paid Dedicated IPv4 KVM Tiers (4 Fallback Tiers, Crypto Settlement)
Includes dedicated public IPv4, unrestricted TCP/UDP ports, zero 72h checks, Linux + Windows Server + custom ISOs. Ordered via Discord sales tickets.

| ID | Plan | vCPU | DDR4 ECC RAM | NVMe Gen4 | Price (USD) |
| :--- | :--- | :---: | :--- | :--- | :---: |
| 101 | Dedicated KVM Starter | 4 | 16 GB (`16384 MB`) | 150 GB | `$14/mo` |
| 102 | Dedicated KVM Pro | 8 | 32 GB (`32768 MB`) | 300 GB | `$26/mo` |
| 103 | Dedicated KVM Cluster | 12 | 64 GB (`65536 MB`) | 500 GB | `$48/mo` |
| 104 | Dedicated KVM Ultra | 16 | 96 GB (`98304 MB`) | 800 GB | `$74/mo` |

### 5.5 1-Click Ecosystem & Reseller Economics
- **Pterodactyl + Wings (1-Click)**: Nginx, MariaDB, Redis, PHP 8.3, Docker, Panel, Wings, `cloudflared`. Maps `panel.yourdomain.com` → `http://localhost:80` and `node1.yourdomain.com` → `http://localhost:8080`. Credentials delivered to dashboard + Discord DM.
- **Incus Bot + VMGuard**: Nested LXD/LXC container hosting managed via Discord slash commands + Stratum (`3333 / 4444 / 14444 TCP`) & CPU anomaly anti-miner enforcement (`TERMINATE_CONFIRMED` / `ALERT_ONLY`).
- **Zero-IPv4 Terminal Stack**: `sish` (`ssh.vertexnodes.top`), 7-layer `tmate` repair, `sshx`, Proxmox `noVNC` / `xterm.js`.
- **Eon AI & CLI**: 24/7 Discord AI support + OAuth `/device` CLI (`dash.vertexnodes.top/device`) with `10` free LLM models + `2` Pro models unlocked on Paid Dedicated IPv4 plans.
- **Reseller Program**: `Zero Cost Partner` (`$0` upfront, up to `30%` markup, keep `100%` of markup) or `Own Inventory Partner` (prepaid wholesale, unlimited markup, keep `100%` of revenue). `10%` lifetime referral commission. Gateways: NOWPayments (primary), Maxelpay (fallback). Min payouts (~`$10` USD): `10 USDT`, `0.05 SOL`, `0.0002 BTC`, `0.15 LTC`, `0.003 ETH`.

---

## 6. Absolute Bans (Pre-Ship Checklist)

Never ship any Vertex asset, page, or prompt output containing:
1. **Fake Telemetry or Mocks**: No fabricated daemon logs, fake terminal streams pretending to be live, fake macOS red/yellow/green traffic-light dots, or strawman competitor comparison tables.
2. **AI-Slop Decoration**: No `blur-3xl` radial neon orbs, no SVG fractal grain overlays, no `backdrop-blur-xl` heavy glass cards in v2, no decorative `lucide-react` icon boxes (`h-9`..`h-12`) on feature steps, no `bg-clip-text` rainbow headlines, no emojis (`🚀`, `⚡`, `🔥`, flags, coins) in UI copy.
3. **Pill Overuse in v2**: No `rounded-full` pill buttons or bordered pill eyebrow badges in Track A (`/vertex`); stick to `2px` cards, `4px` controls, and bare monospace eyebrows.
4. **Double Borders / Nested Cards**: Never stack rounded cards inside bordered panels; use `gap: 1px` hairline grids.
5. **Unverified Numbers or Legacy Names**: Never invent customer counts, uptime SLAs (`99.99%` if not verified), or leftover Minecraft/Weirdhost copy on Vertex pages.
6. **Reduced Motion Violations**: Always honor `prefers-reduced-motion: reduce`.

---

## 7. Built-In References & Asset Index

### 7.1 Live Visual References (Viewable / Downloadable on Web)
- **Visual Reference Gallery (`/vertex` v2 Grid)**: `https://vertexnodes.top/screenshots/v2-grid/index.html`
  - `00-header.png` — Sticky Header & 28px Monochrome Ticker
  - `01-hero.png` — Split Hero & Flush Live Panel Frame
  - `02-configurator-telemetry.png` — Compute Configurator & Live Cluster Telemetry
  - `03-onboarding-pipeline.png` — 4-Step Onboarding Pipeline
  - `04-hypervisor-bento.png` — Asymmetric Hypervisor Automation Bento Grid
  - `05-reseller-estimator.png` — Bare-Metal Reseller Margin Estimator
  - `06-footer.png` — Global Footer & `CopyConfirmPill`
  - `07-mobile-hero.png` — Mobile Hero (`375×812`)
  - `00-full-desktop.png` — Full Desktop Capture (`1440px`)

### 7.2 Real Panel & Pterodactyl Guide Screenshots (`public/images/guides/pterodactyl/`)
- `cf-sidebar-tunnels.png` — Cloudflare Zero Trust → Networks → Tunnels
- `cf-create-tunnel.png` — Create a Cloudflared Tunnel
- `cf-tunnel-token.png` — Connector token (`eyJ...`)
- `deploy-modal-ptero.jpg` — Vertex Panel Deploy Modal (1-Click Pterodactyl enabled)
- `deploy-modal-admin.png` — Admin account configuration in Deploy Modal
- `deploy-status-installing.jpg` — Live QEMU Guest Agent install milestones
- `deploy-status-ready.jpg` — Completed deployment & credentials view
- `discord-dm-ready.png` — Automated Discord DM deployment notification
- `cf-tunnel-routes.png` — Public Hostname HTTP routes (`localhost:80` & `localhost:8080`)

### 7.3 Brand SVG Icons (`public/icons/brands/`)
29 crisp vector icons available at `/icons/brands/{slug}.svg`:  
`amd`, `proxmox`, `cloudflare`, `docker`, `nginx`, `redis`, `mariadb`, `php`, `linux`, `ubuntu`, `debian`, `almalinux`, `alpine`, `archlinux`, `windows`, `discord`, `bitcoin`, `ethereum`, `solana`, `litecoin`, `tether`, `pterodactyl`, `bash`, `openai`, `claude`, `gemini`, `deepseek`, `qwen`, `github`.

### 7.4 Repository Architecture Map (`Bossa9973/vertex-website`)
| File / Directory | Purpose |
| :--- | :--- |
| `lib/vertex-data.ts` | Single source of truth: URLs, 10 Free tiers, 4 Paid tiers, nodes, templates, apps, reseller specs, guide steps, FAQs, `sanitizeCatalogPayload` |
| `lib/catalog-client.ts` | Client hook `useVertexCatalog()` with deduplication & race-safe live/fallback state |
| `app/api/catalog/route.ts` | Live proxy to `https://dash.vertexnodes.top/api/public/catalog` (4s timeout) |
| `components/vertex-logo.tsx` | `VERTEX_LOGO_PATH`, `VertexMark`, `BoltMark`, `VertexLogo` |
| `components/sites/vertex-v2/vertex-v2.css` | Track A Bare-Metal Structural Grid tokens, `.vx-spine`, `.vx-header`, `.vx-table`, `.vx-range` |
| `components/sites/vertex-v2/vertex-v2-config.ts` | Hydratable ticker announcements, ISO node display specs (`resolveNodeIsoCode`), reseller estimator defaults |
| `components/sites/vertex-v2/vertex-v2-data.ts` | Navigation dropdown items, onboarding steps, workload showcase, search directory |
| `components/sites/vertex-v2/VertexWebGLPrimitives.tsx` | `VertexPanelBackdrop`, `FluidPillTabs`, `SegmentedMeter`, `CopyConfirmPill`, `BrandIcon`, `IsoLocationBadge` |
| `components/sites/vertex-v2/VertexV2Shell.tsx` | Sticky header, ticker, dropdowns, `Cmd+K` search modal, Crypto Sales modal, global footer |
| `components/sites/vertex-v2/VertexV2Landing.tsx` | `/vertex` bare-metal structural grid landing page + lightbox |
| `components/sites/vertex-v2/CommissionWebGLBanner.tsx` | Reseller Margin & Commission Estimators (`brand` & `commission` variants) |
| `components/sites/vertex-v2/VertexV2Plans.tsx` | `/vertex/plans` catalog table, paid grid, BOLTs calculator, OS template grid |
| `components/sites/vertex-v2/VertexV2Status.tsx` | `/vertex/status` live node telemetry & template list |
| `components/sites/vertex-v2/VertexV2Guides.tsx` | `/vertex/guides` step-by-step Pterodactyl Cloudflare Tunnel walkthrough |
| `components/sites/vertex-v2/VertexV2Faq.tsx` | `/vertex/faq` searchable & categorized knowledge base |
| `app/globals.css` | Track B Panel Obsidian + Cobalt tokens, `.container-page`, `details.eon-faq` |
| `VERTEX_WEBSITE_SPEC.md` | Track B execution spec & anti-slop guardrails |
| `HANDOFF.md` | Historical `/weirdhost` + `/hidencloud` + `/` merge handoff context |

---

## 8. Copy-Paste AI Cross-Work Handoff Prompt

Use the prompt block below whenever starting a new session with another AI (for new pages, reseller stores, panel views, docs, or decks):

```text
You are working on Vertex Nodes (https://vertexnodes.top / https://dash.vertexnodes.top).
Read and strictly obey the attached VERTEX_BRAND_LANGUAGE.md specification:
- Follow Track A (Bare-Metal Structural Grid: #060607 canvas, #0B0B0D surface, 1px rgba(255,255,255,0.08) hairline grid with gap: 1px, 1200px .vx-spine, 2px/4px sharp corners, #F4F4F5 primary CTA, #22C55E strictly for live dots, Geist Sans + Geist Mono tabular-nums).
- Reuse existing primitives (VertexMark, FluidPillTabs, SegmentedMeter, CopyConfirmPill, BrandIcon, IsoLocationBadge) and exact product facts from Section 5 (10 Free BOLTs tiers, 4 Paid Dedicated IPv4 tiers, Ryzen 9 5950X Proxmox KVM, Pterodactyl over Cloudflare Tunnel, Incus + VMGuard, Zero-IPv4 SSH, Eon AI, Reseller economics).
- Enforce every rule in Section 6 (zero fake telemetry, zero neon glow blobs, zero pill spam, zero emojis, zero invented stats).
Before writing code, state which existing components and tokens from Section 2 & 4 you are reusing.
```
