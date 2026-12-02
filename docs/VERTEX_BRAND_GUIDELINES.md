# Vertex Nodes — Canonical Brand Guidelines, Design System & AI Handoff Specification

> **Canonical Brand**: Vertex Nodes (`Vertex`)  
> **Visual Baseline**: **Panel Obsidian + Cobalt Blue** (extracted from `vertex-website` commit `27d265f`, verified against `screenshots/01-landing-desktop.png` – `09-privacy-desktop.png`)  
> **Primary Marketing Domain**: `https://vertexnodes.top`  
> **Control Plane (Vertex Panel)**: `https://dash.vertexnodes.top`  
> **SSH Relay**: `ssh.vertexnodes.top`  
> **Support & Community**: `https://discord.gg/freevps` · `support@vertexnodes.top`  
> **Scope**: `vertex-website` canonical marketing & documentation site (with explicit inheritance mapping from `Vertex-Panel` so marketing + control plane read as one continuous product)  
> **Important Exclusion**: Do **NOT** use the reverted monochrome black/white structural grid (`#060607` / white `#f4f4f5` rectangular CTAs / `2px` sharp corners from commits `de603ab`–`8d684ef`). That direction was explicitly rejected. **Blue Panel Obsidian is the canonical brand.**

---

## 0. AI Quick-Start Briefing (Read This First)

If you are an AI agent (Claude, GPT, Gemini, Cursor, v0, etc.) asked to design, extend, or audit any Vertex Nodes page or component, internalize these **7 laws** before writing a single line of code:

1. **The Visual Identity in One Sentence**: Pure `#000000` obsidian void lit from above by a soft **Vertex Panel cobalt orbital halo (`#3131f5` + `#206ce8`)**, crisp `16px`-rounded carbon cards (`#0a0a0a` with `rgba(255,255,255,0.09)` borders), **white-to-silver gradient headings** (never blue headings), and **luminous cobalt blue pill CTAs (`#2563eb` → `#3b82f6`)**.
2. **Color Is Strictly Semantic**:
   - **Cobalt Blue (`#2563eb` / `#3b82f6` / `#3131f5`)** = Primary actions, active infrastructure states, RAM meters, Eon AI, and hero ambient glow.
   - **Emerald (`#10b981` / `#22c55e`)** = Live operational status dots, In-Stock badges, NVMe utilization meters, VMGuard security, and subtle top sparkles.
   - **Amber / Molten Gold (`#f59e0b` / `#fde68a`)** = **Exclusively** the BOLTs free currency economy and White-Label Reseller / Commission economics (`$0 upfront`, `10% lifetime`).
   - **Discord Blurple (`#5865f2`)** = Discord community/OAuth actions only.
3. **Why Pill Buttons + 16px Cards (Not 2px Sharp Boxes)**: Vertex Nodes serves developers, game server hosts, and young resellers transitioning directly from our marketing site into `dash.vertexnodes.top` (the Vertex Panel). The real panel uses rounded dark cards (`rounded-2xl`), cobalt glowing buttons, and recessed `#0a0a0a` wells. Using pill CTAs (`rounded-full`) and `16px` cards makes the website feel like an authentic extension of the live control plane—never a cold, lifeless wireframe.
4. **Prevent Card-Grid Fatigue**: Never stack wall-to-wall boxes down an entire landing page. Alternate framed `SpotlightSurface` bento modules (Pricing/Telemetry, Plans Table, Reseller Banner) with **Runpod-style open-canvas 50/50 splits** (`vx-split-row`) separated by a subtle fading `1px` vertical center hairline.
5. **Atmosphere Discipline**: Use lightweight CSS orbital cobalt glows by default (`VertexPanelBackdrop`). Reserve **WebGL GLSL shaders** (`VertexShaderCanvas`) strictly for **2 focal moments**: the Hero backdrop (`hero` preset) and the Reseller/Commission banner (`commission` preset)—always with `IntersectionObserver` pausing and a static CSS / single-frame `prefers-reduced-motion` fallback.
6. **Tactile Motion Physics**: Follow Emil Kowalski's motion discipline—snappy deceleration (`cubic-bezier(0.23, 1, 0.32, 1)`), subtle press feedback (`transform: scale(0.975)` at `140ms`), spring-animated pill tab indicators, and **strict hover gating** (`@media (hover: hover) and (pointer: fine)`) so touch devices never get stuck hover states.
7. **Radical Honesty & Zero Fake Data**: Never hide constraints (72h Shrinkme + Turnstile activity check, Zero-IPv4 NAT on free tiers, 8,000 BOLTs cap, 2-VM free limit). Never invent user counts, fake latencies, or unverified hardware specs. Pull all facts exclusively from Section 9 (`lib/vertex-data.ts`) and label `live /api/catalog` vs `fallback snapshot` honestly.

---

## 1. Brand Identity, Positioning, Logo & Voice ("The Why")

### 1.1 What Vertex Nodes Is
**Vertex Nodes** (`Vertex`) provides bare-metal **AMD Ryzen 9 5950X Proxmox VE KVM** virtual servers (`13 GB` to `96 GB` DDR4 ECC RAM, `100 GB` to `800 GB` NVMe Gen4 SSD) across **Frankfurt (`DE`), New York (`US`), and Singapore (`SG`)**.

All three audiences run on the **same bare-metal silicon**:
1. **Free Community Builders (BOLTs Track)**: Earn up to `96 GB` DDR4 ECC KVM compute via Discord invites (`200 BOLTs/invite`), server boosts (`3,000–5,000 BOLTs/mo`), chat milestones (`3,000 BOLTs`), events, and support ticket resolutions—running behind Zero-IPv4 NAT (`sish`, 7-layer `tmate`, `sshx`, Cloudflare Tunnels, Proxmox `noVNC`) with a transparent 72-hour renewal check.
2. **Paid Dedicated IPv4 Users (Crypto-Native)**: Unmetered Ryzen 9 5950X KVM servers from `$14/mo` to `$74/mo` settled in crypto (`USDT`, `SOL`, `BTC`, `LTC`, `ETH`) with dedicated public IPv4, unrestricted ports, Windows/custom ISOs, `+2` Eon Pro LLM models, and **zero** 72-hour checks.
3. **White-Label VPS Resellers**: Launch a hosting brand with `$0` upfront (`Zero Cost`, up to `30%` markup) or `Own Inventory` (`100%` checkout revenue), powered by automated Proxmox provisioning, NOWPayments + Maxelpay crypto checkout, `/store/{slug}`, `/pay/{uuid}`, Shadow DOM `embed.js`, a zero-login client mini panel, and `10%` lifetime partner referral commission.

### 1.2 Official Naming & Brand Mark
- **Full Name**: `Vertex Nodes`
- **Short Wordmark (Navbar & Footer)**: `Vertex` (paired with `VertexMark` V icon)
- **Control Plane Name**: `Vertex Panel` (`dash.vertexnodes.top`)
- **Currency Name**: `BOLTs` (exact casing: uppercase `BOLT`, lowercase `s`)
- **Avoid Legacy Drift**: Do not write `Vertex Cloud` or `vertexnodes.net` in new website copy (legacy footer remnants from older panel builds). Always use `Vertex Nodes` and `vertexnodes.top`.

#### Verbatim Brand Mark SVG (`VertexMark` & `BoltMark`)
Extracted directly from `Vertex-Panel/public/favicon.svg` (`components/vertex-logo.tsx`). Render in pure `#ffffff` (`fill="currentColor"`) at `20px × 20px` (`h-5 w-5`) beside the `Vertex` wordmark (`font-semibold text-white tracking-[-0.02em]`).

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 245.25 214.5" fill="currentColor" aria-hidden="true">
  <path d="m9.164 19.504 41.027-.035c5.563-.008 16.586-.36 21.66.191 2.993 4.883 8.012 16.746 10.778 22.567l25.086 53.34 8.629 18.25c1.562 3.351 4.015 9.035 5.773 12.07 8.57.164 18.934.62 27.29-.508 4.398-.598 9.769-15.317 11.566-19.258l13.425-29.246c1.942-4.184 3.895-9.008 6.036-13.023 6.039-.473 15.566-.145 21.918-.137l36.91.027c-7.653 16.188-14.82 32.664-22.446 48.785-1.152 2.778-4.566 10.387-6.207 12.653-4.093.492-11.168.261-15.445.246l-26.574-.114c-5.285-.019-14.778-1.41-17.598 3.782-2.734 5.031-5.066 10.754-7.36 16.054l-15.058 34.008c-1.765 3.95-5.816 13.711-7.887 17.035-1.425.133-2.878.18-4.308.172-9.137-.05-18.363.153-27.488-.074-3.106-5.809-5.79-12.16-8.48-18.2l-11.122-24.683-43.676-95.96c-1.547-3.368-16.988-37.067-16.968-37.65Zm0 0" />
</svg>
```

### 1.3 Why "Panel Obsidian + Cobalt Blue" Is the Brand (And Why the Monochrome Black Grid Was Rejected)

Another AI looking at git history may see the reverted monochrome black/white structural grid (`de603ab`–`8d684ef`). **Understand why that direction failed and why `27d265f` won**:

| Design Dimension | Canonical Brand (**Panel Obsidian Blue — `27d265f`**) | Rejected Direction (Monochrome Black Grid — `de603ab`) | **Why Canonical Wins** |
| :--- | :--- | :--- | :--- |
| **Brand Signature** | Pure `#000000` canvas + `#3131f5` orbital cobalt arc + `#2563eb`/`#3b82f6` glowing cobalt pills | Stark `#060607` flat void + `#f4f4f5` white buttons + zero blue | The cobalt glow and blue primary buttons are the single most recognizable visual thread tying `vertexnodes.top` to `dash.vertexnodes.top`. Stripping blue erased Vertex's identity and made it look like a generic Vercel template. |
| **Corner Geometry** | `9999px` pill buttons & eyebrow tags, `16px` (`rounded-2xl`) cards, `12px` nested items | `2px` card corners, `4px` buttons, `0px` sliders, killed all pills | The real Vertex Panel (`VpsDeployModal`, `GlassWalletCard`, `QuickServicesGrid`) is built on `rounded-2xl` cards and pill switchers. Sharp `2px` wireframe boxes clashed violently with the real Panel UI embedded right inside the hero! |
| **Visual Warmth & Depth** | Subtle cursor-tracking `SpotlightSurface`, conic `vx-border-beam` on focal cards, molten gold reseller banner (`#f59e0b`), blue-to-emerald step track | Flat `#0b0b0d` cells separated by 1px hairline grids, monochrome everywhere | Hosting buyers scan visually for hierarchy: **Cobalt** says "deploy / act here", **Emerald** says "nodes are live & healthy", **Gold** says "earn BOLTs / reseller profit". Removing color hierarchy flattened scanning speed and made the Reseller program feel invisible. |
| **Atmospheric Energy** | Authentic `VertexPanelBackdrop` (orbital `#3131f5` halo + subtle emerald sparkles) + scoped WebGL shaders on hero & reseller banner | Static dot-matrix everywhere, zero depth | Subtle controlled luminance makes `#000000` feel like a high-precision dark control room rather than an empty dark spreadsheet. |

### 1.4 Brand Voice & Copywriting Law
- **Tone**: Technical, bare-metal, transparent, confident, zero-hype.
- **Show Real Mechanics, Not Marketing Fluff**:
  - **Good**: `"Bare-metal Ryzen 9 KVM, free or paid in crypto."`
  - **Good**: `"13 GB to 96 GB DDR4 ECC. Same silicon on every tier."`
  - **Good**: `"Paste your Cloudflare Zero Trust tunnel token during deploy. QEMU Guest Agent installs Nginx, MariaDB, Redis, PHP 8.3, Docker, Panel, Wings, and cloudflared automatically—no public IPv4 required."`
  - **Bad**: `"Supercharge your cloud journey with blazing-fast next-gen AI-powered hosting!"`
- **Radical Honesty**: Always state real trade-offs right beside the free offer (`72h Shrinkme + Turnstile check (30m grace)`, `Zero-IPv4 NAT + Tunnel`, `Linux templates only on Free`, `Up to 2 active VMs`, `8,000 BOLTs cap`).
- **Formatting Discipline**:
  - Always apply `font-variant-numeric: tabular-nums` (`vx-mono`) to RAM, vCPU, NVMe, BOLTs, USD, percentages, and timers.
  - Keep headings crisp and balanced (`text-wrap: balance`), typically 4–9 words, sentence case (never shouty ALL-CAPS hero H1s).

---

## 2. Panel-to-Website Inheritance Architecture ("How & Why They Connect")

The website design system is explicitly named **Panel Obsidian** because every major visual primitive on `vertexnodes.top` is intentionally distilled from the live **Vertex Panel** (`dash.vertexnodes.top` in `/root/Vertex-Panel`). When a user clicks **`Open Panel ↗`** or **`Create free server ↗`**, the transition from marketing site to dashboard must feel seamless—like stepping from the lobby into the cockpit of the same machine.

### Exact Inheritance Map (`Vertex-Panel` → `vertex-website`)

| Visual Element | Live Vertex Panel Origin (`Vertex-Panel`) | Website Translation (`vertex-website` `27d265f`) | **Why This Translation Exists** |
| :--- | :--- | :--- | :--- |
| **Global Canvas & Ambient Sky** | `GlobalBackground.tsx`: `bg-black` (`#000`), blurred `#3131f5` orbital ellipse (`border: 200px solid #3131f5; filter: blur(92px); opacity: 0.25`), `#206ce8` radial multiply, emerald `#22c55e`/`#4ade80` top sparkles | `VertexPanelBackdrop` in `VertexWebGLPrimitives.tsx`: `bg-black` (`#000`), `#3131f5` blurred orbital arc (`190px`, `blur(96px)`, `opacity: 0.22`), `#206ce8` top radial (`0.22`), lightweight CSS emerald sparkle dots (zero tsparticles overhead) | Delivers the **exact unmistakable Panel atmosphere** at 60fps on marketing landing pages without shipping a heavy particle engine to first-time visitors. |
| **Primary Cobalt CTA** | `VpsDeployModal.tsx`: `from-blue-500 to-blue-600`, `border-blue-400/80`, `shadow-lg shadow-blue-800/50`, `font-bold text-white` | `.vx-btn-primary`: pill (`9999px`), `#2563eb` (`--vx-accent`) with subtle top white specular gradient (`rgba(255,255,255,0.16)` → `0`), hover `#3b82f6`, `box-shadow: 0 1px 0 rgba(255,255,255,0.2) inset, 0 8px 28px -8px rgba(37,99,235,0.65)` | Preserves the iconic glowing electric-cobalt Vertex action button while refining the marketing shape to a cleaner pill with Emil Kowalski press physics (`scale(0.975)`). |
| **Dark Carbon Cards** | `QuickServicesGrid.tsx` & `GlassWalletCard.tsx`: `rounded-2xl`, `border-white/[0.06]`–`white/10`, `#0a0b0d`/`#131416` dark recessed wells, `shadow-[0px_0px_60px_-20px_rgba(9,0,255,0.2)]` | `.vx-card` + `SpotlightSurface`: `border-radius: 16px`, `rgba(10,10,10,0.88)`, `1px solid rgba(255,255,255,0.09)`, pointer-following subtle radial tint (`rgba(37,99,235,0.09)`), optional conic `vx-border-beam` | Keeps the exact `16px` rounded obsidian silhouette and recessed inner wells (`bg-black/70 border-neutral-800/90`) while keeping copy contrast crisp for marketing legibility. |
| **BOLTs & Wallet Gold** | `GlassWalletCard.tsx`: `bg-amber-500/15`, `text-amber-400`, `border-amber-500/30` with `BoltSvgIcon` | Gold semantic channel (`#f59e0b`, `amber-400`, `amber-200`): Free BOLTs badges, BOLTs Calculator (`beamColor="gold"`), and `CommissionWebGLBanner` (`$0` / `10%` reseller gold shader) | Trains users on the website that **amber/gold = value & currency** (BOLTs & reseller profit), matching their BOLTs Wallet the second they log into the panel. |
| **Live Operational Telemetry** | `QuickServicesGrid.tsx` (`24/7 Live` emerald dot), `PterodactylStatusPage.tsx` (emerald completion checks), `VpsDeployModal.tsx` (`bg-emerald-500` RAM/status) | Emerald (`#10b981`, `emerald-400`/`emerald-500`): `3/3 Ryzen 9 bare-metal nodes online`, `In Stock` pills, `Live Panel UI` badge, NVMe `SegmentedMeter`, VMGuard defense chart | Reinforces instant trust: green **always** means live, verified, healthy infrastructure—never decorative marketing accents. |
| **Embedded Real Panel Proofs** | Actual screenshots of `VpsDeployModal.tsx` & `PterodactylStatusPage.tsx` (`deploy-status-ready.jpg`, `deploy-modal-ptero.jpg`, `deploy-status-installing.jpg`) | Hero focal browser frame (`dash.vertexnodes.top/deploy`) and `/apps` + `/guides` walkthrough steps | Showing the real panel directly inside a matching `vx-border-beam` obsidian frame proves the product is real and visually unifies both codebases. |

> **Rule for Future Panel ↔ Website Consistency**: Whenever the Panel adds a new product module (e.g., Eon CLI `/device`, Incus Bot, Pterodactyl 1-click), represent it on the website using **real Panel terminology, real routes (`dash.vertexnodes.top/...`), and the exact semantic color slot** (Blue = compute/AI, Emerald = defense/telemetry, Gold = BOLTs/reseller).

---

## 3. Color System & Strict Semantic Law

### 3.1 Master Color Token Table

| Token (`vertex-v2.css`) | Hex / RGBA Value | Role & Exact Usage |
| :--- | :--- | :--- |
| **`--vx-bg`** | `#000000` | Global root page canvas (`bg-black`). Never use grey-wash `#18181b` or slate `#0f172a` as the page canvas. |
| **Footer Ground** | `#050505` | Recessed footer band (`.vx-footer`) to visually anchor the bottom of every page. |
| **`--vx-surface`** | `#0a0a0a` (`rgba(10,10,10,0.88)`) | Primary card background (`.vx-card`, `.vx-table-wrap`, `.vx-faq-item`). |
| **Recessed Well** | `rgba(0,0,0,0.60)` – `rgba(0,0,0,0.75)` | Inner stat tiles, node telemetry rows, code panes, and sub-wells inside a `#0a0a0a` card. |
| **`--vx-surface-raised`** | `#121212` | Secondary buttons (`.vx-btn-secondary`), floating nav pill (`rgba(12,12,12,0.82)`), elevated controls. |
| **`--vx-surface-hover`** | `#171717` / `#1c1c1c` | Hover fill for secondary buttons, interactive chips, and dropdown links (`rgba(255,255,255,0.06)`). |
| **`--vx-border`** | `rgba(255,255,255,0.09)` | Default card border, section dividers (`.vx-divider`), table headers, eyebrow pill border. |
| **`--vx-border-strong`** | `rgba(255,255,255,0.16)` – `0.24` | Interactive hover border, active FAQ item (`0.18`), secondary button hover (`0.24`), search modal frame. |
| **Subtle Row Hairline** | `rgba(255,255,255,0.05)` | Table body row dividers (`tbody tr`), subtle internal separators. |
| **`--vx-text`** | `#fafafa` / `#ffffff` | Primary headlines, active controls, numeric KPI values, active nav links. |
| **`--vx-text-secondary`** | `#a3a3a3` (`neutral-400`) | Body paragraphs, subtitles, footer links, table column headers. |
| **`--vx-text-muted`** | `#737373` (`neutral-500`) | Captions, legal metadata, timestamps, fallback snapshot tags, inactive step labels. |
| **`--vx-accent`** | `#2563eb` (`blue-600`) | **Primary Brand Cobalt** — primary CTA fill, active tier highlight, RAM meter bars, slider thumb border, blue conic border beam start. |
| **`--vx-accent-bright`** | `#3b82f6` (`blue-500`) / `#60a5fa` (`blue-400`) | Primary CTA hover fill (`#3b82f6`), inline links & technical labels (`text-blue-400`), border beam highlight (`#60a5fa`). |
| **`--vx-accent-orbital`** | `#3131f5` (+ `#206ce8`) | **Panel Ambient Sky Glow** — used strictly for `VertexPanelBackdrop` blurred orbital arc and hero WebGL shader blend. Never use `#3131f5` for body text. |
| **`--vx-emerald`** | `#10b981` (`emerald-500`) / `#22c55e` | **Operational Telemetry** — live node dots, `In Stock` pills (`bg-emerald-500/10 border-emerald-500/25 text-emerald-300`), NVMe meters, VMGuard defense, step track completion. |
| **`--vx-gold`** | `#f59e0b` (`amber-500`) / `#fde68a` (`amber-200`) | **BOLTs & Reseller Economy** — BOLTs badges, Free tier BOLTs selector ring, BOLTs Calculator gold border beam, `$0` / `10%` reseller hero figures and gold slider thumb. |
| **Discord Blurple** | `#5865f2` | Discord icon tint & Discord OAuth/support badges only. |

### 3.2 Heading Gradients (No Blue-Tinted Headings!)
Headings must always stay **pure metallic white-to-silver** so they never look muddy or "AI-template cyan":
- **Hero H1 (`.vx-heading-hero`)**: `linear-gradient(90deg, #ffffff 0%, #e5e5e5 55%, #9b9b9b 100%)`
- **Section H2 (`.vx-heading-gradient`)**: `linear-gradient(180deg, #ffffff 15%, #a3a3a3 100%)`
- **Reseller Display Metric (`$0` / `10%`)**: `linear-gradient(180deg, #fef3c7 0%, #fcd34d 50%, #f59e0b 100%)` (`from-amber-100 via-amber-300 to-amber-500`) — used **only** for the oversized reseller focal numeral.

### 3.3 Color Ratio Rule (60 / 30 / 10)
- **~85% Monochrome Obsidian & Ink**: `#000000` canvas, `#0a0a0a` cards, `#121212` controls, `#ffffff`/`#a3a3a3` text.
- **~10% Cobalt Blue**: Primary CTAs, active tier selector, RAM meters, top ambient halo, focal card border beam.
- **~5% Semantic Accents (Emerald + Amber)**: Strictly scoped to live status/telemetry (Emerald) and BOLTs/reseller economics (Amber).

---

## 4. Typography System

### 4.1 Font Families
Loaded via `next/font/google` in `app/layout.tsx`:
- **Primary UI & Display Sans**: `Geist` (`--font-geist-sans`, fallback `ui-sans-serif, system-ui, -apple-system, sans-serif`)
  - OpenType features enabled globally on `.vx-root`: `font-feature-settings: "ss01" on, "cv01" on;`
  - Antialiasing: `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;`
- **Technical / Telemetry / Spec Mono**: `Geist Mono` (`--font-geist-mono`, fallback `ui-monospace, SFMono-Regular, Menlo, monospace`)
  - Always paired with `font-variant-numeric: tabular-nums;` (`.vx-mono`) so numbers in tables, calculators, sliders, and meters never jitter horizontally when values change.

### 4.2 Type Scale & Hierarchy

| Role / Class | Mobile (`<768px`) | Desktop (`>=768px`) | Weight | Line Height | Tracking | Color / Fill |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Landing Hero H1** (`.vx-h1-hero`) | `2.5rem` (`40px`) | `3.75rem` (`60px`) | `600` | `1.06` / `1.04` | `-0.035em` | `.vx-heading-hero` |
| **Subpage Hero H1** (`.vx-h1`) | `2.25rem` (`36px`) | `3.5rem` (`56px`) | `600` | `1.08` / `1.06` | `-0.035em` | `.vx-heading-hero` |
| **Section H2** (`.vx-h2`) | `1.875rem` (`30px`) | `2.75rem` (`44px`) | `600` | `1.12` / `1.10` | `-0.03em` | `.vx-heading-gradient` |
| **Feature / Card H3** | `1.375rem`–`1.5rem` (`22–24px`) | `1.5rem`–`1.75rem` (`24–28px`) | `600` | `1.20` | `-0.02em` | `#ffffff` |
| **Compact Card / Legal H2** | `1.125rem` (`18px`) | `1.125rem`–`1.25rem` (`18–20px`) | `600` | `1.30` | `-0.015em` | `#ffffff` |
| **Reseller Hero Figure (`$0` / `10%`)** | `3.375rem` (`54px`) | `4.375rem` (`70px`) | `600` | `1.00` | `-0.04em` | Gold gradient |
| **Hero Lead Subtitle** | `1rem` (`16px`) | `1.0625rem`–`1.125rem` (`17–18px`) | `400` | `1.60` | `0` | `#a3a3a3` (`neutral-400`) |
| **Body Copy** | `0.9375rem` (`15px`) | `0.9375rem` (`15px`) | `400` | `1.60` | `0` | `#a3a3a3` / `#d4d4d4` |
| **Nav Link / Table Cell** | `0.84375rem` (`13.5px`) | `0.875rem` (`14px`) | `500` | `1.40` | `0` | `#d4d4d4` / `#e5e5e5` |
| **Eyebrow Tag (`.vx-section-tag`)** | `12px` | `12px` | `500` | `1.20` | `-0.01em` | `#d4d4d4` |
| **Mono Telemetry / Step Label** | `11px`–`12px` | `11px`–`12px` | `500` | `1.30` | `0.06em`–`0.08em` (uppercase for `STEP 01`, table/spec labels) | `#a3a3a3` or semantic tint |

> **Why `font-weight: 600` (Semibold) instead of `800/900` (Extrabold)**: Geist at `600` with `-0.035em` tracking reads sleek, engineered, and Swiss-modern. Heavy `800/900` weights look bulky and cheap on pure black backgrounds.

---

## 5. Spacing, Containers, Grids & Radius Hierarchy

### 5.1 Container Widths
Every section lives inside one of three centered containers with responsive horizontal gutters:

| Class | Max Width | Mobile Inline Padding | Desktop (`>=768px`) Inline Padding | When To Use |
| :--- | :--- | :--- | :--- | :--- |
| **`.vx-container`** | `80rem` (`1280px`) | `20px` | `2.5rem` (`40px`) | Default across all pages: navbar, heroes, pricing/telemetry bento, open-canvas split rows, plans table, status grid, reseller banner, footer. |
| **`.vx-container-md`** | `68rem` (`1088px`) | `20px` | `2.5rem` (`40px`) | Focused two-column comparisons (e.g., Free vs. Paid side-by-side summary on `/plans`). |
| **`.vx-container-sm`** | `52rem` (`832px`) | `20px` | `20px` | Single-column reading & search flows: `/faq` accordion stack, `/terms` & `/privacy` legal cards. |

### 5.2 Vertical Page & Section Cadence
Spacing follows an intentional, airy rhythm so dense hardware specs never feel cramped:

| Structural Slot | Tailwind / CSS Spec | Pixel Equivalent | **Why** |
| :--- | :--- | :--- | :--- |
| **Fixed Header Height** | `38px` announcement + `70px` navbar (`~108px` total) | `108px` | Keeps global navigation + live fleet announcement accessible without blocking content. |
| **Hero Top Clearance** | `pt-32 md:pt-36` | `128px` mobile / `144px` desktop | Guarantees generous dark sky above the eyebrow pill below the `108px` fixed header so the orbital glow breathes cleanly. |
| **Hero Bottom Padding** | `pb-20 md:pb-24` (landing) / `pb-14`–`pb-16` (subpages) + `border-b border-neutral-900` | `80px–96px` / `56px–64px` | Separates hero from operational content with a clean horizontal anchor. |
| **Primary Section Rhythm** | `py-20 md:py-24` + `.vx-divider` (`border-top: 1px solid rgba(255,255,255,0.09)`) | `80px` mobile / `96px` desktop | Gives every major capability block clear breathing space. |
| **Compact Subpage Rhythm** | `py-16 md:py-20` | `64px` mobile / `80px` desktop | Tighter cadence for utility/reading pages (`/guides`, `/faq`, `/terms`, `/privacy`). |
| **Anchor Scroll Offset** | `scroll-mt-24` | `96px` | Prevents hash links (`#tiers`, `#calculator`, `#pterodactyl`) from landing underneath the sticky navbar. |
| **Section Header → Body Gap** | `space-y-8` to `space-y-10` or `mb-14` | `32px–56px` | Separates eyebrow + H2 header block cleanly from the interactive module below. |
| **Runpod Open-Canvas Split Row** | `.vx-split-row`: `gap: 3rem; padding-block: 4rem;` (mobile) → `gap: 5.5rem; padding-block: 5.25rem;` (`>=1024px`) | `48px` / `88px` col gap; `64px` / `84px` vertical | Wide `5.5rem` (`88px`) horizontal gap around the `1px` vertical fading center hairline gives open-canvas architecture diagrams gallery-level breathing room. |
| **Footer Padding** | `padding-top: 4.5rem; padding-bottom: 2.5rem;` | `72px` top / `40px` bottom | Balanced close with space for the 5-column sitemap + operational SSH bar + legal line. |

### 5.3 Card & Grid Internal Spacing Scale
- **Compact Utility Tile** (OS template chip, node region mini-tile): `p-3` to `p-4` (`12px–16px`), `gap-3`.
- **Standard Feature / Status / Pricing Card**: `p-6` (`24px`), vertical rhythm `space-y-5`, grid gap `gap-6` (`24px`).
- **Flagship Bento / Calculator / Walkthrough Card**: `p-6 md:p-8` or `p-6 md:p-9` (`24px` mobile / `32–36px` desktop).
- **Focal Reseller Banner (`CommissionWebGLBanner`)**: `p-7 md:p-10` (`28px` / `40px`), inner grid `lg:grid-cols-[1.15fr_0.85fr] gap-8`.
- **Hero Asymmetric Grid**: `grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-10 items-center`.
- **Pricing + Telemetry Bento Grid**: `grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 items-stretch`.

### 5.4 Border-Radius Hierarchy (Concentric & Intentional)
Never use random radii. Every element belongs to one of 5 concentric tiers:

| Tier | Radius | Elements |
| :--- | :--- | :--- |
| **Full Pill** | `9999px` (`rounded-full`) | Primary & secondary buttons, floating nav pill, nav items, eyebrow tags (`.vx-section-tag`), `FluidPillTabs` track & active thumb, status badges (`Live Panel UI`, `3/3 online`), range slider tracks & thumbs, Copy pills. |
| **Outer Card / Surface** | `16px` (`rounded-2xl`) | `.vx-card`, `SpotlightSurface`, `.vx-dropdown-panel`, `.vx-table-wrap`, `CommissionWebGLBanner`, hero Panel browser frame, modals. |
| **Accordion / Sub-card** | `14px` | `.vx-faq-item` accordion shells. |
| **Inner Nested Well / Chip** | `12px` (`rounded-xl`) | Tier selector buttons, recessed spec boxes (`DDR4 ECC RAM`, `Ryzen vCPU`), dropdown link hover plates, regional node pills inside hero frame, Eon CLI box. |
| **Micro Glyph & Badge** | `8px` (`rounded-lg`) / `6px` (`rounded-md`) | `32px × 32px` nav dropdown icon boxes (`rounded-lg`), `In Stock` / `Free` inline tags (`rounded-md`), keyboard hint badges (`⌘K`). |
| **Telemetry Bar Segment** | `2px` (`rounded-[2px]`) | Individual LED bars inside `SegmentedMeter` (`h-2.5 flex-1 rounded-[2px]`). |

> **Concentricity Check**: When nesting an inner box (`12px`) inside a `16px` outer card with `12px–16px` padding, the corners visually align. Never put `2px` square boxes inside `16px` rounded cards (except LED meter ticks).

---

## 6. Component & Primitive Library (Anatomy & Recipes)

All website UI is built from **10 composable primitives** defined in `vertex-v2.css`, `VertexV2Shell.tsx`, `VertexWebGLPrimitives.tsx`, and `CommissionWebGLBanner.tsx`. Reuse these instead of inventing one-off components.

### 6.1 Global Shell (`VertexV2Shell`)
1. **Announcement Strip (`.vx-announcement`)**:
   - Fixed top bar (`min-height: 38px`), `rgba(8,8,8,0.88)` + `blur(14px)`, `border-bottom: 1px solid rgba(255,255,255,0.08)`.
   - Centered `13px` medium `#e5e5e5` link with a single `6px` emerald dot + trailing `→`, auto-rotating through 3 verified announcements every `8000ms`.
2. **Sticky Navbar (`.vx-navbar`)**:
   - `min-height: 70px`, max-width `80rem`. Transparent over hero top, transitions to `rgba(0,0,0,0.84)` + `blur(18px)` + bottom `1px` border once `window.scrollY > 80` (`.is-past-hero`).
   - **Left**: `VertexMark` (`20px`) + `Vertex` (`font-semibold text-white`).
   - **Center (Desktop `lg:`)**: Floating `.vx-nav-pill` (`rgba(12,12,12,0.82)`, `blur(20px)`, `border: 1px solid rgba(255,255,255,0.11)`, `rounded-full`, `padding: 4px 6px`, `shadow: 0 8px 32px rgba(0,0,0,0.55)`) holding:
     - `Compute ▾` (dropdown: 4 left items + right featured `Vertex Panel` card)
     - `Apps ▾` (dropdown: 4 items with `32×32` `rounded-lg` glyph boxes)
     - `Resources ▾` (dropdown: 4 items)
     - `Plans` (direct link)
     - `Resellers` (direct link)
   - **Right**: Compact `⌘K` search button (opens Command Search Modal), `Discord` ghost pill with Discord SVG icon, and primary `.vx-btn-primary.vx-btn-primary-sm` **`Open Panel ↗`**.
3. **Interactive Modals**:
   - **Command Search (`⌘K` / `Ctrl+K`)**: Instant filter over `VX_SEARCH_DIRECTORY` (plans, apps, guides, FAQ, status, resellers) with `Esc` close.
   - **Sales / Dedicated IPv4 / Reseller Inquiry Modal**: Selectable crypto rail pills (`USDT`, `SOL`, `BTC`, `LTC`, `ETH` with brand SVG icons) linking straight to Discord sales tickets.
4. **5-Column Footer (`.vx-footer`)**:
   - Ground `#050505`, `border-top: 1px solid rgba(255,255,255,0.09)`.
   - 5 columns (`Brand + 4 stack icons [AMD, Proxmox, Cloudflare, Docker]` | `Compute` | `1-Click Apps` | `Resources` | `Community`).
   - **Operational Utility Bar**: Full-width rounded `14px` dark strip below the columns showing live status pill (`3/3 Ryzen 9 nodes operational`), Eon Discord help link, and `CopyConfirmPill` for `ssh ssh.vertexnodes.top`.
   - **Bottom Row**: `© 2026 Vertex Nodes. Cookieless marketing site.` on left; `Terms of Service · Privacy Policy · Status` on right.

### 6.2 Buttons & CTAs
- **Primary Button (`.vx-btn-primary`)**:
  ```css
  border-radius: 9999px;
  background-color: #2563eb;
  background-image: linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 100%);
  border: 1px solid rgba(255,255,255,0.14);
  color: #ffffff;
  font-weight: 600;
  font-size: 15px;
  padding: 12px 22px;
  box-shadow: 0 1px 0 0 rgba(255,255,255,0.2) inset, 0 8px 28px -8px rgba(37,99,235,0.65);
  /* hover (fine pointer only): bg #3b82f6, stronger blue shadow */
  /* active: transform: scale(0.975) */
  ```
- **Secondary Button (`.vx-btn-secondary`)**:
  ```css
  border-radius: 9999px;
  background-color: #121212;
  border: 1px solid rgba(255,255,255,0.12);
  color: #f5f5f5;
  font-weight: 500;
  font-size: 14.5px;
  padding: 12px 20px;
  /* hover (fine pointer only): bg #1c1c1c, border rgba(255,255,255,0.24) */
  /* active: transform: scale(0.975) */
  ```
- **LiquidMetalButton**: Optional wrapper for the single highest-priority focal CTA in a hero or reseller banner (`chromatic` cobalt rim `#3b82f6`/`#93c5fd`, `gold` rim `#f59e0b`/`#fef3c7`, or `silver` rim). Always 100% SSR-visible on frame 0 with animated conic rim (`4.2s`) and subtle outer glow. **Limit to 1 per viewport.**

### 6.3 Crisp Carbon Eyebrow Pill (`.vx-section-tag`)
Used above every major H1/H2 to orient the reader in 2–4 words without clutter:
- `display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 9999px;`
- `border: 1px solid rgba(255,255,255,0.09); background-color: rgba(16,16,16,0.9);`
- `font-size: 12px; font-weight: 500; letter-spacing: -0.01em; color: #d4d4d4;`
- Always pair with one `14px` (`w-3.5 h-3.5`) semantic icon (Cobalt for infra/AI, Emerald for status/security, Amber for BOLTs/reseller).

### 6.4 `SpotlightSurface` & Conic Border Beam (`.vx-card` + `.vx-border-beam`)
- **Base Card (`.vx-card`)**: `rounded-2xl` (`16px`), `border: 1px solid rgba(255,255,255,0.09)`, `background: rgba(10,10,10,0.88)`.
- **Cursor Spotlight**: Tracks pointer position inside card and paints a subtle `360px` radial tint:
  - `blue`: `rgba(37, 99, 235, 0.09)`
  - `gold`: `rgba(245, 158, 11, 0.08)`
  - `emerald`: `rgba(16, 185, 129, 0.08)`
- **Animated Conic Border Beam (`.vx-border-beam`)**: Enable `beam={true}` **only on hero focal frames or flagship interactive modules** (never on every card in a 6-card grid). Uses CSS `@property --vx-beam-angle` spinning smoothly (`6s`–`7s linear infinite`) masked to the `1px` perimeter:
  - `blue`: `#2563eb` → `#60a5fa` (`7s`)
  - `gold`: `#f59e0b` → `#fde68a` (`6s`)
  - `emerald`: `#10b981` → `#6ee7b7` (`7s`)

### 6.5 `FluidPillTabs`
Used for mode switches (`Free · BOLTs [10]` vs `Paid · Dedicated IPv4 [4]`, or Guide tabs):
- Track: `rounded-full border border-neutral-800 bg-neutral-950/90 p-1`.
- Active indicator: Framer Motion `layoutId` spring (`stiffness: 320, damping: 28, mass: 0.8`) rendering `bg-neutral-800 border border-white/10 shadow-sm rounded-full`.
- Optional count pill inside tab: `vx-mono text-[11px] px-1.5 py-0.5 rounded-full bg-white/10 text-neutral-300`.

### 6.6 `SegmentedMeter` (Live Telemetry Bars)
Signature hardware-rack visual motif for RAM & NVMe utilization across Landing Telemetry and `/status`:
- Renders `20` or `22` discrete LED segments (`flex items-center gap-[3px]`, each `h-2.5 flex-1 rounded-[2px]`).
- Active segments use `bg-blue-500` (DDR4 ECC RAM), `bg-emerald-500` (NVMe Gen4 SSD), or `bg-amber-400` (high utilization warning); inactive segments use `bg-neutral-800/90`.
- Always paired with right-aligned `vx-mono` percentage (`64%`, `52%`).

### 6.7 Data Tables (`.vx-table-wrap` / `.vx-table`), Accordions & Sliders
- **Tables**: `rounded-2xl`, `border: 1px solid rgba(255,255,255,0.09)`, `bg: rgba(10,10,10,0.92)`, `overflow-x: auto`, `min-width: 680px`. Header `12px` `#a3a3a3` on `rgba(255,255,255,0.02)`; cells `14px` `#e5e5e5` with `padding: 15px 18px` and `tabular-nums` on every numeric column.
- **FAQ Accordions (`.vx-faq-item`)**: `rounded-[14px]`, `border: 1px solid rgba(255,255,255,0.09)`, switches border to `rgba(255,255,255,0.18)` when `data-open="true"`.
- **Range Sliders (`.vx-range` / `.vx-range-gold`)**: `5px` `rounded-full` `#262626` track; `16px` circular `#ffffff` thumb with `2px solid #2563eb` + blue glow (or `#f59e0b` + amber glow for BOLTs/reseller sliders).
- **Copy Confirm Pill (`CopyConfirmPill`)**: Compact `vx-mono` command box with instant `Copy` → emerald `Copied ✓` confirmation state.

### 6.8 `CommissionWebGLBanner` (Reseller & Referral Showcase)
Reusable full-width `rounded-2xl` dark banner (`border-amber-400/25`, `bg-black`) with two variants:
- `variant="brand"` (Landing page): **`$0 Start your own hosting brand`** + interactive `Active KVM clients` & `Custom markup (0–30%)` sliders calculating animated `NumberFlow` Monthly & Annualized USD profit.
- `variant="commission"` (`/resellers` page): **`10% lifetime referral commission`** + interactive `Referred resellers` & `Avg. monthly profit` sliders.
- Always layered with: (1) `VertexShaderCanvas preset="commission"` at `opacity-85`, (2) dark readability veil `bg-gradient-to-r from-black/88 via-black/72 to-black/55`, (3) top `1px` amber specular hairline `via-amber-300/60`.

---

## 7. Atmosphere, WebGL Shaders & Motion Physics

### 7.1 Layered Atmosphere Rule (CSS Default, WebGL Strictly Scoped)
To keep pages fast, legible, and unmistakably Vertex without falling into laggy GPU bloat:

1. **Global CSS Backdrop (`VertexPanelBackdrop`) — Always On, Zero WebGL**:
   - Fixed `z-0`, `pointer-events-none`, `bg-black`.
   - Top blurred `#3131f5` orbital ellipse (`border: 190px solid #3131f5; filter: blur(96px); opacity: 0.22`).
   - Top radial `#206ce8` depth glow (`radial-gradient(circle at 50% 18%, rgba(32,108,232,0.22) 0%, transparent 65%)`).
   - Sparse static emerald sparkle dots (`1.4px`–`2px`, `box-shadow: 0 0 8px rgba(34,197,94,0.85)`) masked radially in the top `520px`.
2. **WebGL GLSL Shader (`VertexShaderCanvas`) — Reserved ONLY for 2 Focal Bands**:
   - **Allowed locations**: (a) Landing Hero background (`preset="hero"`), and (b) `CommissionWebGLBanner` (`preset="commission"`). Do **not** scatter WebGL canvases across standard cards, subpage headers, or footers.
   - **Exact Preset Palettes**:
     - `hero`: Deep void `[0.02,0.02,0.03]` + Cobalt `[0.145,0.388,0.922]` (`#2563eb`) + Orbital `[0.192,0.192,0.961]` (`#3131f5`) + Deep Navy `[0.06,0.14,0.36]`, `warp: 0.24`, `vignette: 0.72`, `grain: 0.075`, `timeScale: 0.65`.
     - `commission`: Obsidian `[0.04,0.035,0.03]` + Molten Gold `[0.92,0.62,0.08]` + Warm Champagne `[0.98,0.84,0.42]` + Cobalt anchor `[0.145,0.388,0.922]`, `warp: 0.32`, `vignette: 0.56`, `grain: 0.07`, `timeScale: 0.75`.
     - `obsidian` (optional subtle variant): Void + Deep Cobalt + Emerald hint, `warp: 0.18`, `timeScale: 0.55`.
   - **Mandatory Performance & Fallback Contract**:
     - Always pause `requestAnimationFrame` via `IntersectionObserver` when scrolled offscreen.
     - Always render a **single static frame** when `prefers-reduced-motion: reduce` is active.
     - Always pair with a dark readability veil (`from-black/88 via-black/72 to-black/55`) so body contrast exceeds WCAG AA (`>= 4.5:1`) even if WebGL fails or is disabled (graceful fallback to CSS radial cobalt/amber gradient on `#000000`).

### 7.2 Motion & Interaction Physics (Emil Kowalski Standard)
| Token / Interaction | Exact Value | **Why** |
| :--- | :--- | :--- |
| **`--vx-ease-out`** | `cubic-bezier(0.23, 1, 0.32, 1)` | Crisp, confident deceleration with zero sluggish tail. Used for buttons, cards, popovers, navbar transitions. |
| **`--vx-ease-in-out`** | `cubic-bezier(0.77, 0, 0.175, 1)` | Symmetrical path/scroll progress sweeps. |
| **`--vx-ease-drawer`** | `cubic-bezier(0.32, 0.72, 0, 1)` | Apple-style sheet/drawer open and dismiss curve. |
| **Button Tactile Press** | `transform: scale(0.975)` (`140ms`) | Gives immediate physical click feedback without bouncing like a toy. |
| **Card Interactive Lift** | `transform: translateY(-2px)` (`220ms`) + border brightening | Subtle elevation cue; never `scale(1.05)` or excessive `-8px` jumps. |
| **Dropdown Popover Entry** | `180ms` from `opacity: 0; translateY(-6px) scale(0.97)` with `transform-origin: top left` | Feels anchored to the trigger button, not floating out of nowhere. |
| **Fluid Tab Spring** | Framer Motion `stiffness: 320, damping: 28, mass: 0.8` | Responsive pill glide with zero wobble. |
| **SVG Signal Dash Pulse** | `stroke-dasharray: 6 10`, `1.8s linear infinite` (`vx-beam-line`) | Shows live data flow in Cloudflare Tunnel & onboarding pipeline diagrams. |
| **Touch Hover Gating** | Wrap **all** `:hover` visual shifts in `@media (hover: hover) and (pointer: fine)` | Prevents sticky/stuck hover highlights on iOS & Android touchscreens. |
| **Reduced Motion** | `@media (prefers-reduced-motion: reduce)` disables beam spin, dash flow, card lift, and press transforms | Accessibility non-negotiable. |

---

## 8. Page-by-Page Blueprints (All 9 Canonical Routes)

Every page wraps inside `VertexV2Shell` (Announcement Bar + Sticky Floating Pill Navbar + `VertexPanelBackdrop` + 5-Column Footer + Operational SSH Bar). Two hero archetypes govern the entire site: **Asymmetric Split Hero** (flagship product/commercial pages) and **Centered Editorial Hero** (catalog, telemetry, guides, FAQ, legal).

### 8.1 Landing Page (`/` — Blueprint from `/vertex`)
**Goal**: Prove bare-metal hardware credibility, demonstrate the real Panel UI, let visitors inspect specs & live node load immediately, show the 4-step path, explain 3 flagship automations without card fatigue, and close with the reseller engine.

1. **Hero (Asymmetric Split — `pt-32 md:pt-36 pb-20 md:pb-24`)**:
   - **Left (`1.05fr`)**: Live node status pill (`● 3/3 Ryzen 9 bare-metal nodes online →`), `vx-h1-hero` (`"Bare-metal Ryzen 9 KVM, free or paid in crypto."`), 2-line factual subtitle, `LiquidMetalButton` primary cobalt pill **`Create free server ↗`** + secondary **`Compare all 14 plans →`**, and monochrome brand trust strip (`Ryzen 9 5950X · Proxmox KVM · Cloudflare Tunnel · Pterodactyl · Docker`).
   - **Right (`0.95fr`)**: `SpotlightSurface` with cobalt `vx-border-beam` framing a dark browser chrome (`dash.vertexnodes.top/deploy` + emerald `● Live Panel UI` pill), authentic `deploy-status-ready.jpg` screenshot (click-to-zoom lightbox), and 3 compact regional status tiles (`DE`, `US`, `SG`) below.
2. **Interactive Compute & Live Telemetry Bento (`py-20 md:py-24`)**:
   - Header row: `Bare-Metal Compute Fleet` eyebrow + `vx-h2` (`"13 GB to 96 GB DDR4 ECC. Same silicon on every tier."`) on left; `FluidPillTabs` (`Free · BOLTs [10]` | `Paid · Dedicated IPv4 [4]`) on right.
   - 2-column bento (`lg:grid-cols-[1.1fr_0.9fr] gap-6`):
     - **Left Card**: Interactive tier selector chips (`13 GB`, `21 GB`, `32 GB` active cobalt ring, `64 GB`, `96 GB`), 4 recessed spec wells (`DDR4 ECC RAM`, `Ryzen vCPU`, `NVMe Gen4`, `Monthly BOLTs` / `USD`), OS/network summary bar, and **`Explore all 14 tiers →`** cobalt CTA.
     - **Right Card**: `Live Cluster Telemetry` (`3/3 Online` emerald badge) displaying DE, US, and SG nodes with `In Stock` pills and dual `SegmentedMeter` bars (Blue for DDR4 ECC RAM, Emerald for NVMe Gen4).
3. **4-Step Horizontal Onboarding Track (`py-20 md:py-24 vx-divider`)**:
   - Eyebrow `Zero-Friction Onboarding` + H2 `"From Discord join to bare-metal KVM in minutes."` + `Open Panel ↗` secondary button.
   - Scroll-linked horizontal blue-to-emerald gradient line (`STEP 01` → `STEP 04`) above a 4-column grid (`Earn BOLTs or pay in crypto` → `Pick region & OS image` → `1-click QEMU auto-deploy` → `Connect from anywhere`).
4. **3 Flagship Capabilities — Runpod-Style Open-Canvas Splits (`pt-20 md:pt-24 pb-8 vx-divider`)**:
   - Centered header: `Hypervisor Automation` eyebrow + H2 `"Production KVM without the hyperscaler bill."`
   - 3 stacked `.vx-split-row` bands (alternating diagram/text sides, separated by fading `1px` center hairlines—**NO outer enclosing box**):
     - **Row 1**: Interactive QEMU Guest Agent → Cloudflare Tunnel → `Panel + Wings` SVG flow diagram + 6 stack chips (`Nginx`, `MariaDB`, `Redis`, `PHP 8.3`, `Docker`, `Pterodactyl`) ↔ Copy + `Read Pterodactyl guide →`.
     - **Row 2**: Copy for `Incus Containers + VMGuard Defense` + `Explore Incus & VMGuard →` ↔ Live interactive VMGuard heuristic chart with toggleable `TERMINATE_CONFIRMED` / `ALERT_ONLY` policy pills.
     - **Row 3**: Interactive Eon AI model switcher (`10 Free + 2 Pro`: OpenAI, Anthropic, Google, DeepSeek, Alibaba) + live `$ eon chat` CLI terminal snippet ↔ Copy + `Explore Eon ecosystem →`.
5. **Reseller Showcase (`py-20 md:py-24 vx-divider`)**:
   - Full-width `<CommissionWebGLBanner variant="brand" />` (`$0 Start your own hosting brand` + live profit sliders).

### 8.2 Plans Page (`/plans`)
- **Hero (Centered Editorial — `max-w-[780px]`)**: Eyebrow `AMD Ryzen 9 5950X · Proxmox VE KVM`, H1 `"Ryzen 9 5950X KVM Plans"`, primary cobalt **`Create free server ↗`** + secondary **`Order Dedicated IPv4 →`**, and 4 anchor jump pills (`All 14 Tiers`, `BOLTs Calculator`, `OS Templates`, `Free vs. Paid`).
- **Section 1 (`#tiers`, `py-20`)**: `Catalog Matrix` eyebrow + H2 + `FluidPillTabs` toggling the full `.vx-table-wrap` of 10 Free BOLTs tiers vs. 4 Paid Dedicated IPv4 tiers.
- **Section 2 (`#calculator`, `py-20 vx-divider`)**: Full-width `SpotlightSurface` with `beam beamColor="gold"`: left side lists all 6 BOLTs earning methods in recessed dark rows; right side provides interactive tier chips (gold active ring), Discord Boost pills (`0`, `1 Boost (+3k)` cobalt active, `2+ Boosts (+5k)`), chat BOLTs gold slider, and live `Required BOLTs` + `Additional invites needed` readout.
- **Section 3 (`#templates`, `py-20 vx-divider`)**: 4-column grid of `SpotlightSurface` (`p-4`) OS template cards (`Ubuntu 24.04`, `Ubuntu 22.04`, `Debian 12`, `AlmaLinux 9`, `Alpine 3.19`, `Arch Linux`) with real brand SVGs.
- **Section 4 (`#compare`, `py-20 vx-divider`, `vx-container-md`)**: Centered H2 `"Free vs. Paid at a glance"` + 2-column honest comparison cards (`Free · BOLTs` with amber icon vs `Paid · Dedicated IPv4` with cobalt icon) + `Read FAQ →` link.

### 8.3 Apps & Ecosystem Page (`/apps`)
- **Hero (Asymmetric Split)**: Left eyebrow `1-Click Hypervisor Ecosystem`, H1 `"Zero-SSH apps & nested automation."`, cobalt **`Deploy in Panel ↗`** + **`Read Pterodactyl guide →`**; Right cobalt `vx-border-beam` frame showing `deploy-status-ready.jpg` + 4 compact KPI tiles (`~5 min Pterodactyl`, `VMGuard Anti-miner`, `4 layers Zero-IPv4`, `10 + 2 Eon LLMs`).
- **Section 1 (`#pterodactyl`, `py-20`)**: Wide `SpotlightSurface` pairing stack pills (`Cloudflare`, `Nginx`, `MariaDB`, `Redis`, `PHP 8.3`, `Docker`, `Pterodactyl`) with real side-by-side deploy screenshots (`deploy-modal-ptero.jpg`, `deploy-status-installing.jpg`).
- **Section 2 (`#incus-bot`, `py-16 vx-divider`)**: 2-column equal-height `SpotlightSurface` cards: Left `Incus Bot + VMGuard` (emerald accent, `TERMINATE_CONFIRMED` / `ALERT_ONLY` bullets); Right `4-Layer Zero-IPv4 Shell Stack` (`sish`, `7-Layer tmate`, `sshx`, `noVNC` 2×2 recessed wells + `CopyConfirmPill` for `ssh ssh.vertexnodes.top`).
- **Section 3 (`#eon-ai`, `py-20 vx-divider`)**: Full-width cobalt `beam` card explaining `10 Free LLM models + 2 Pro bonus models` + OAuth `/device` terminal readout (`$ eon auth login --device`).

### 8.4 Resellers Page (`/resellers`)
- **Hero (Asymmetric Split)**: Left gold eyebrow `B2B Reseller Infrastructure`, H1 `"White-label bare-metal KVM reselling."`, cobalt **`Apply on Discord →`** + **`Reseller Portal ↗`**; Right gold `beam` `SpotlightSurface` displaying `Partner economics at a glance` 2×2 color-coded KPI grid (`$0` White, `100%` Blue, `10%` Gold, `$10` Emerald) + crypto coin badges.
- **Section 1 (`py-20`)**: 2-column comparison cards (`Zero Cost Partner` neutral/secondary CTA vs `Own Inventory Partner` highlighted cobalt badge & full-width cobalt primary CTA).
- **Section 2 (`py-16 vx-divider`)**: `<CommissionWebGLBanner variant="commission" />` (`10% lifetime referral commission` + passive payout sliders).
- **Section 3 (`py-20 vx-divider`)**: 3-column infrastructure pillar cards (`Zero-Login Client Mini Panel`, `Automated Crypto Settlement`, `Dedicated Wholesale Support`) + closing link bar to `/plans`.

### 8.5 Infrastructure Status Page (`/status`)
- **Hero (Centered Editorial — `max-w-[740px]`)**: Live operational eyebrow pill (`● 3/3 Ryzen 9 nodes operational`), H1 `"Infrastructure Status"`, cobalt **`Refresh telemetry`** pill button beside honest monospace source label (`Source: live /api/catalog` or `Source: fallback snapshot`).
- **Section 1 (`py-20`)**: 3-column regional node cards (`Node DE 1 · Frankfurt`, `Node US 1 · New York`, `Node SG 1 · Singapore`) with flag badge, `In Stock` emerald pill, hardware line, and dual 20-segment `SegmentedMeter` bars (Blue RAM, Emerald NVMe).
- **Section 2 (inside same container, divided)**: `Verified OS Images` 4-column card grid.

### 8.6 Operational Guides Page (`/guides`)
- **Hero (Centered Editorial — `max-w-[780px]`)**: Eyebrow `Operational Runbooks`, H1, subtitle, and `FluidPillTabs` switching cleanly between `Pterodactyl + Cloudflare Tunnel`, `Zero-IPv4 SSH Access`, and `72h Activity Check & Renewal`.
- **Body (`py-16 md:py-20`)**:
  - Pterodactyl tab: Numbered `SpotlightSurface` step cards pairing instructions + real annotated Cloudflare & Panel screenshots (`cf-sidebar-tunnels.png`, `cf-create-tunnel.png`, `cf-tunnel-token.png`, `cf-tunnel-routes.png`, `deploy-modal-ptero.jpg`, `deploy-modal-admin.png`, `deploy-status-installing.jpg`, `deploy-status-ready.jpg`, `discord-dm-ready.png`).
  - Zero-IPv4 & Renewal tabs: Structured `SpotlightSurface` cards with copyable commands and transparent 72h / 30m grace / 15-day deletion timelines.

### 8.7 FAQ Page (`/faq`)
- **Hero (Centered Editorial — `max-w-[740px]`)**: Eyebrow, H1 `"Questions? Answers."`, rounded pill search input, and category filter pills.
- **Body (`py-16 md:py-20`, `vx-container-sm`)**: Stacked `.vx-faq-item` accordions (`space-y-3`) + closing `SpotlightSurface` Discord/Eon support bar.

### 8.8 & 8.9 Legal Pages (`/terms` & `/privacy`)
- **Hero (Centered — `vx-container-sm`)**: Eyebrow + H1 (`Terms of Service` / `Privacy Policy`) + last-updated metadata.
- **Body (`py-16 md:py-20`, `vx-container-sm`)**: Stacked `SpotlightSurface` cards (`p-6 md:p-7`, `space-y-5`) with crisp `18px` white H2 headings and `15px` relaxed neutral copy.

---

## 9. Single Source of Truth — Verified Product Data & Assets

**Never invent stats, user counts, fake node names, or fake pricing.** Every page must strictly match `lib/vertex-data.ts`:

### 9.1 Canonical URLs & Hardware
- **Marketing**: `https://vertexnodes.top` · **Panel**: `https://dash.vertexnodes.top` · **Catalog API**: `https://dash.vertexnodes.top/api/public/catalog`
- **Panel Deep Links**: `/auth/login`, `/auth/register`, `/earn`, `/credits`, `/reseller`, `/guides/pterodactyl`, `/device`
- **Community & Support**: `https://discord.gg/freevps` · `support@vertexnodes.top` · `ssh.vertexnodes.top`
- **Hardware**: `AMD Ryzen 9 5950X` (16c/32t Zen 3, up to 4.9 GHz) · `DDR4 ECC RAM` · `NVMe Gen4 SSD` · `Proxmox VE KVM` · `QEMU Guest Agent`
- **Regions**: `DE` (`Frankfurt, Germany`), `US` (`New York, USA`), `SG` (`Singapore`)

### 9.2 All 10 Free BOLTs KVM Tiers
| Tier | vCPU | DDR4 ECC RAM | NVMe Gen4 | Cost / 30d | Invites Equivalent |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **VPS Nano** | 3 | 13 GB | 100 GB | 1,000 BOLTs | 5 |
| **VPS Micro** | 4 | 21 GB | 160 GB | 1,600 BOLTs | 8 |
| **VPS Mini** | 6 | 25 GB | 200 GB | 2,000 BOLTs | 10 |
| **VPS Small** | 6 | 30 GB | 240 GB | 2,400 BOLTs | 12 |
| **VPS Medium** *(Popular)* | 8 | 32 GB | 300 GB | 3,000 BOLTs | 15 |
| **VPS Large** | 8 | 40 GB | 320 GB | 3,200 BOLTs | 16 |
| **VPS XL** | 10 | 50 GB | 400 GB | 4,000 BOLTs | 20 |
| **VPS XXL** | 10 | 64 GB | 500 GB | 5,000 BOLTs | 25 |
| **VPS Jumbo** | 12 | 80 GB | 650 GB | 6,000 BOLTs | 30 |
| **VPS Enterprise** | 16 | 96 GB | 800 GB | 8,000 BOLTs | 40 |

- **BOLTs Rules**: `8,000` BOLTs account cap · `200` BOLTs/valid invite (account age > 3 months) · `1× Boost = 3,000 BOLTs/mo` · `2× Boosts = 5,000 BOLTs/mo` · Chat milestones `3,000 BOLTs` · Support tickets `22–30 BOLTs/ticket (up to 300/day)` · Max `2` active free VMs · `30-day` cycle · `72-hour` Shrinkme + Turnstile activity check (`30-min` grace, `3` links to reactivate if missed, `15-day` suspension deletion window) · Non-transferable.

### 9.3 All 4 Paid Dedicated IPv4 KVM Tiers (Crypto-Settled)
| Tier | vCPU | DDR4 ECC RAM | NVMe Gen4 | Price / 30d | Highlights |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Dedicated KVM Starter** | 4 | 16 GB | 150 GB | **$14/mo** | Dedicated IPv4 · Zero 72h checks · Custom ISOs |
| **Dedicated KVM Pro** | 8 | 32 GB | 300 GB | **$26/mo** | Dedicated IPv4 · Zero 72h checks · Custom ISOs |
| **Dedicated KVM Cluster** | 12 | 64 GB | 500 GB | **$48/mo** | Dedicated IPv4 · Zero 72h checks · Custom ISOs |
| **Dedicated KVM Ultra** | 16 | 96 GB | 800 GB | **$74/mo** | Dedicated IPv4 · Zero 72h checks · Custom ISOs |

- **Accepted Crypto Rails**: `USDT`, `SOL`, `BTC`, `LTC`, `ETH` (via Discord sales tickets / NOWPayments & Maxelpay for resellers).

### 9.4 Verified Local Visual Assets (Already in `public/`)
- **29 Brand SVG Icons (`public/icons/brands/*.svg`)**: `almalinux`, `alpine`, `amd`, `archlinux`, `bash`, `bitcoin`, `claude`, `cloudflare`, `debian`, `deepseek`, `discord`, `docker`, `ethereum`, `gemini`, `github`, `linux`, `litecoin`, `mariadb`, `nginx`, `openai`, `php`, `proxmox`, `pterodactyl`, `qwen`, `redis`, `solana`, `tether`, `ubuntu`, `windows`. Always use these crisp SVGs via `BrandIcon`—never random emojis for OS/crypto/stack logos.
- **Verified Panel & Cloudflare Screenshots (`public/images/guides/pterodactyl/`)**: `deploy-status-ready.jpg`, `deploy-status-installing.jpg`, `deploy-modal-ptero.jpg`, `deploy-modal-admin.png`, `cf-sidebar-tunnels.png`, `cf-create-tunnel.png`, `cf-tunnel-token.png`, `cf-tunnel-routes.png`, `discord-dm-ready.png`.
- **Canonical Reference Screenshots (`screenshots/01-landing-desktop.png` – `09-privacy-desktop.png` & mobile pairs)**: Visual ground truth for all 9 pages in commit `27d265f`.

---

## 10. Absolute Do / Don't Pre-Ship Linter Checklist

Run every new design or PR against this checklist before shipping:

### DO
- **DO** use `#000000` obsidian ground with `VertexPanelBackdrop` (`#3131f5` orbital arc + `#206ce8` radial glow + subtle emerald sparkles).
- **DO** use glowing **cobalt blue pill CTAs (`#2563eb` → `#3b82f6`)** for primary actions and dark carbon pill CTAs (`#121212`) for secondary actions.
- **DO** use `16px` (`rounded-2xl`) cards (`rgba(10,10,10,0.88)`) with `rgba(255,255,255,0.09)` borders, `SpotlightSurface`, and concentric `12px` inner wells.
- **DO** use white-to-silver gradient headings (`.vx-heading-hero`, `.vx-heading-gradient`) with Geist `600` weight and `-0.03em` to `-0.035em` tracking.
- **DO** reserve **Gold/Amber (`#f59e0b`)** exclusively for BOLTs & Reseller economics and **Emerald (`#10b981`)** exclusively for operational telemetry, In-Stock, NVMe, and VMGuard.
- **DO** alternate bento cards with open-canvas `.vx-split-row` hairlines on long marketing pages.
- **DO** gate all hover animations inside `@media (hover: hover) and (pointer: fine)` and respect `prefers-reduced-motion`.
- **DO** use `tabular-nums` (`vx-mono`) on all numbers, specs, prices, and telemetry bars.
- **DO** label live API vs fallback snapshot honestly when hydrating `/api/catalog`.

### DON'T (Hard Bans)
- **NEVER** revert to the rejected monochrome black/white structural grid (`#060607` flat canvas, `#f4f4f5` white rectangular CTAs, `2px` sharp corners, zero blue, zero pills).
- **NEVER** use purple/violet/indigo SaaS gradients (`from-purple-500 to-pink-500`) or baby-blue/cyan-tinted headings.
- **NEVER** put `vx-border-beam` or `VertexShaderCanvas` on every card—conic beams belong on 1–2 focal containers per page; WebGL belongs **only** on the Hero and `CommissionWebGLBanner`.
- **NEVER** render light-mode white/beige editorial sections inside the canonical Panel Obsidian site (the brand is permanently dark-mode, matching `ThemeProvider.tsx` in `Vertex-Panel`).
- **NEVER** invent fake user counts (`"50,000+ happy gamers!"`), fake uptime claims, or stock illustrations/3D mascots.
- **NEVER** hide the 72-hour renewal check, Zero-IPv4 NAT rules, or BOLTs caps in fine print.
- **NEVER** mix emoji icons into technical specs where a real SVG in `public/icons/brands/` or Lucide icon belongs.

---

## 11. Copy-Pasteable Design Tokens Appendix

### 11.1 Canonical CSS Custom Properties (`27d265f` Panel Obsidian Blue)
```css
:root {
  /* Surfaces */
  --vx-bg: #000000;
  --vx-footer-bg: #050505;
  --vx-surface: #0a0a0a;
  --vx-surface-raised: #121212;
  --vx-surface-hover: #171717;

  /* Borders */
  --vx-border: rgba(255, 255, 255, 0.09);
  --vx-border-strong: rgba(255, 255, 255, 0.16);
  --vx-border-row: rgba(255, 255, 255, 0.05);

  /* Typography */
  --vx-text: #fafafa;
  --vx-text-secondary: #a3a3a3;
  --vx-text-muted: #737373;

  /* Semantic Accents */
  --vx-accent: #2563eb;          /* Cobalt Primary CTA & Compute */
  --vx-accent-bright: #3b82f6;   /* Cobalt Hover & Active Highlight */
  --vx-accent-orbital: #3131f5;  /* Panel Orbital Backdrop Arc */
  --vx-accent-radial: #206ce8;   /* Panel Top Radial Depth */
  --vx-emerald: #10b981;         /* Live Telemetry, In-Stock, NVMe, VMGuard */
  --vx-gold: #f59e0b;            /* BOLTs Currency & Reseller Economics */

  /* Radii */
  --vx-radius-pill: 9999px;
  --vx-radius-card: 16px;
  --vx-radius-faq: 14px;
  --vx-radius-well: 12px;
  --vx-radius-glyph: 8px;
  --vx-radius-meter: 2px;

  /* Motion */
  --vx-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --vx-ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --vx-ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
}
```

### 11.2 Machine-Readable Token Summary (JSON)
```json
{
  "brand": {
    "name": "Vertex Nodes",
    "shortName": "Vertex",
    "theme": "Panel Obsidian + Cobalt Blue (commit 27d265f)",
    "mode": "dark-only",
    "domains": {
      "marketing": "https://vertexnodes.top",
      "panel": "https://dash.vertexnodes.top",
      "ssh": "ssh.vertexnodes.top",
      "discord": "https://discord.gg/freevps"
    }
  },
  "colors": {
    "canvas": "#000000",
    "footer": "#050505",
    "surface": "#0a0a0a",
    "surfaceRaised": "#121212",
    "surfaceHover": "#171717",
    "border": "rgba(255, 255, 255, 0.09)",
    "borderStrong": "rgba(255, 255, 255, 0.16)",
    "textPrimary": "#fafafa",
    "textSecondary": "#a3a3a3",
    "textMuted": "#737373",
    "cobalt": "#2563eb",
    "cobaltBright": "#3b82f6",
    "cobaltOrbital": "#3131f5",
    "cobaltRadial": "#206ce8",
    "emerald": "#10b981",
    "gold": "#f59e0b"
  },
  "typography": {
    "sans": "Geist",
    "mono": "Geist Mono",
    "headingWeight": 600,
    "heroDesktopPx": 60,
    "h1DesktopPx": 56,
    "h2DesktopPx": 44,
    "bodyPx": 15
  },
  "layout": {
    "containers": { "default": "80rem", "md": "68rem", "sm": "52rem" },
    "gutterPx": { "mobile": 20, "desktop": 40 },
    "headerHeightPx": 108,
    "heroTopPaddingPx": { "mobile": 128, "desktop": 144 },
    "sectionPaddingY": { "mobile": 80, "desktop": 96 }
  },
  "radii": {
    "pill": "9999px",
    "card": "16px",
    "faq": "14px",
    "well": "12px",
    "glyph": "8px",
    "meterSegment": "2px"
  },
  "motion": {
    "easeOut": "cubic-bezier(0.23, 1, 0.32, 1)",
    "easeInOut": "cubic-bezier(0.77, 0, 0.175, 1)",
    "easeDrawer": "cubic-bezier(0.32, 0.72, 0, 1)",
    "buttonActiveScale": 0.975,
    "hoverPointerGate": "@media (hover: hover) and (pointer: fine)"
  }
}
```
