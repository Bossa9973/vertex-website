# Vertex Nodes Website Merge & HidenCloud Clone — Full Context Handoff

> **Mirror of**: `d:\Downloads\Vertex-Panel\docs\WEBSITE_MERGE_HANDOFF.md`  
> **Created**: 2026-11-30  
> **Website Repo**: `https://github.com/Bossa9973/vertex-website.git` (`main`)  
> **Parent Panel Repo**: `https://github.com/Bossa9973/Vertex-Panel.git` (`main`)

---

## 1. Executive Summary & Exact User Goal

Build the next flagship **Vertex Nodes** English VPS hosting homepage (`/`) by:
1. **Keeping `/weirdhost`** as an untouched reference clone (already built and verified).
2. **Cloning `https://www.hidencloud.com/` (main landing page only)** at **`/hidencloud`** using the `clone-website` skill.
3. **Merging HidenCloud + Weirdhost + Authentic Vertex Panel UI** into the new **Vertex Nodes homepage (`/`)**, translated into English and refocused strictly on **VPS hosting** (bare-metal AMD Ryzen 9 5950X KVM VPS, Free via Discord BOLTs or Paid Dedicated IPv4).

**CRITICAL USER CONSTRAINT**:
- **Structure**: **HidenCloud** drives the top/header & pricing showcase; **Weirdhost** drives the rest of the page (scroll-scrubbed interactive console, diagonal scroll-reveal slam, dark-to-light editorial rhythm, animated spec counters, architecture section, closing CTA, footer).
- **Card & Component Styling**: **"the cards and stuff should be brought from the vertex panel looks"** — use the exact card surfaces, cobalt-blue glowing selection rings, amber BOLTs accents, emerald status badges, and recessed dark wells from the real Vertex Panel codebase (`../resources/scripts/components/dashboard/*` and `public/images/guides/pterodactyl/deploy-modal-ptero.jpg`, `deploy-status-ready.jpg`).
- **No Weirdhost/Minecraft Assets on `/`**: Zero Minecraft skins, ingots, netherite armor, dancing menu clips, or Minecraft tower video on the Vertex homepage.

---

## 2. Locked Decisions from `/grill-me` Interview

| # | Decision Branch | Locked User Choice |
| :--- | :--- | :--- |
| **1** | **Routes & Ownership** | Keep `/weirdhost` and add `/hidencloud` as isolated reference clones; **replace the main Vertex homepage (`/`)** with the merged Vertex VPS design. |
| **2** | **Visual Theme Blend** | Weirdhost's crisp dark (`#111111`) + light (`#f7f7f7`) alternating editorial rhythm and adaptive header tone, upgraded with **Vertex Panel's authentic card/component look** and electric cobalt blue / cyan / amber-BOLTs accents on dark sections. |
| **3** | **Weirdhost Scroll-Reveal Centerpiece (`hm-tw-track`)** | Keep Weirdhost's **diagonal scroll-reveal motion mechanic** (without the Minecraft tower video), replacing it with a crisp full-bleed Vertex hardware / datacenter typography slam: **`"Zero setup. Full root."`** |
| **4** | **Top-to-Bottom Section Merge + Card Look** | **HidenCloud top** (Navbar + Obsidian Hero + Trust Strip + Pricing Cards for Free BOLTs & Paid Dedicated IPv4) → **Weirdhost body** (Scroll-Scrubbed Proxmox KVM Panel Console + Diagonal `"Zero setup. Full root."` Slam + Dark-to-Light `"Why Free?"` Editorial Band + Animated Spec Counters + Zero-IPv4/DDoS Architecture + Closing CTA & Footer) — **with all cards, badges, toggles, and buttons styled directly after the real Vertex Panel UI**. |

### Remaining Minor Clarifications (Optional 1–2 Quick Questions Before Coding `/`)
1. **Navbar behavior on `/`**: HidenCloud single-bar nav + `Services` dropdown styled with Vertex Panel tokens + Weirdhost's adaptive `on-light` tone switch on scroll *(recommended)*, vs Weirdhost SVG-stem mega-menu.
2. **Pricing cards density on `/`**: Vertex Panel pill toggle (`Free (BOLTs)` vs `Paid (Dedicated IPv4)`) showing 4 flagship cards (or paginated 3-up matching `VpsDeployModal.tsx`) + link to `/plans` for all 10 Free tiers, followed by an honest 5-row Free vs. Paid trade-off strip.

---

## 3. Authentic Vertex Panel Design Tokens (Extracted from Real Panel Codebase)

Reference screenshots already in this repo:
- `public/images/guides/pterodactyl/deploy-modal-ptero.jpg`
- `public/images/guides/pterodactyl/deploy-status-ready.jpg`
- `public/images/guides/pterodactyl/deploy-status-installing.jpg`
- `public/images/guides/pterodactyl/deploy-modal-admin.png`

Reference source files in parent repo (`../resources/scripts/components/dashboard/`):
- `VpsDeployModal.tsx` (lines 1010–1260), `QuickServicesGrid.tsx`, `GlassWalletCard.tsx`, `PromoBannersRow.tsx`, `ServerCard.tsx`, `../resources/scripts/assets/css/tailwind.css`

### Exact Tailwind / Visual Recipes
- **Standard Card**: `bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900 border border-white/[0.06] rounded-2xl shadow-[0px_0px_60px_-20px_rgba(9,0,255,0.2)]`
- **Selected / Featured Plan Card**: `bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900 border border-blue-500 ring-2 ring-blue-500/40 shadow-[0_0_40px_-8px_rgba(37,99,235,0.45)] rounded-2xl` (panel modal uses `shadow-[0px_-13px_300px_0px_#0900ff]`)
- **Glass Highlight Card**: `rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900/90 via-blue-950/40 to-neutral-950/90 backdrop-blur-xl shadow-2xl hover:border-blue-500/40`
- **Atmospheric Hero / Grid**: `#0c0f18` / `#060b28` cobalt top glow + faint 24px grid `bg-[linear-gradient(to_right,#1f293d15_1px,transparent_1px),linear-gradient(to_bottom,#1f293d15_1px,transparent_1px)] bg-[size:24px_24px]` + subtle starfield dots
- **Recessed Console / Form Wells**: Card `#131416` (`border-white/[0.08]`), nested rows `#0a0b0d` (`border-white/[0.07]`), uppercase micro-labels (`text-[11px] uppercase tracking-wider text-zinc-400`), mono values
- **Pill Switcher**: Track `bg-[#0d0e11] border border-white/10 rounded-full`, active pill `bg-gradient-to-t from-blue-500 to-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.45)] text-white`
- **Primary Button**: `bg-gradient-to-t from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 border border-blue-400/80 shadow-lg shadow-blue-800/50 text-white font-bold rounded-xl`
- **Secondary Button**: `bg-gradient-to-t from-neutral-950 to-neutral-700 border border-neutral-800 hover:border-neutral-600 text-white font-bold rounded-xl`
- **Spec Dots**: Blue (`bg-blue-500` / `text-blue-400`) for vCPU, Emerald (`bg-emerald-500` / `text-emerald-400`) for RAM, Indigo (`bg-indigo-500` / `text-indigo-400`) for NVMe, Amber (`text-amber-400`) for BOLTs
- **Light Editorial Sections**: `#f7f7f7` / `#ececec` ground, `#141414` ink, `#4a4a4a` body, smooth `.hm-fade--to-light` & `.hm-fade--to-dark` bridges

---

## 4. Current Repo State & Recon Summary

- **`/weirdhost`**: Built & verified (`app/weirdhost/`, `components/sites/weirdhost/`, `public/sites/weirdhost/`). `8211px` desktop / `8778px` mobile, 0 errors, `npm run check && npm run build` pass.
- **`lib/vertex-data.ts`**: Single source of truth for all 10 Free BOLTs tiers (13 GB–96 GB DDR4 ECC, 1k–8k BOLTs), 4 Paid Dedicated IPv4 tiers ($14–$74/mo, crypto `USDT/SOL/BTC/LTC/ETH`), AMD Ryzen 9 5950X, Proxmox VE KVM, Frankfurt/New York/Singapore nodes, 1-click Pterodactyl over Cloudflare Tunnel, Incus Bot + VMGuard, honest 72h activity check & Zero-IPv4 constraints.
- **HidenCloud (`https://www.hidencloud.com/`) Recon**:
  - Root `/` returns HTTP 200 (`~6567px` desktop height). Do NOT touch `/service/free-server` (Cloudflare 520/403).
  - Use Playwright `waitUntil: 'load'` + 2.5s settle (NOT `networkidle`, which times out on live background scripts).
  - Chrome DevTools MCP had `DevToolsActivePort ENOENT`; use local `playwright-core` with `C:\Program Files\Google\Chrome\Application\chrome.exe` in headless mode.
  - Sections observed on `hidencloud.com/`: Promo Bar (`#bf2026-bar`), Navbar (104px, `Services` dropdown, language menu, `My Account`), Hero (`#services-header`, 678px), Trust Strip (268px), Flexible Pricing (1153px, 3 glass cards with billing switcher), 40+ Games Carousel (660px), Extra Features (414px), Popular Software Grid (388px), Brand Statement (308px), FAQ Accordion (608px), Closing Banner (261px), Footer (699px).

---

## 5. Next Execution Steps

1. **Clone `https://www.hidencloud.com/` → `/hidencloud`**:
   - Extract full DOM/CSS/assets at `1440×900` and `375×812` via Playwright (`waitUntil: 'load'`).
   - Save local assets in `public/sites/hidencloud/` and route map in `../docs/research/hidencloud/route-map.md`.
   - Build `app/hidencloud/{layout,page}.tsx` + `components/sites/hidencloud/{HidenCloudLanding.tsx,hidencloud.css}` scoped under `.hc-root`.
   - Verify side-by-side at `1440px` and `375px` against live source.
2. **Build Merged Vertex Nodes Homepage (`/`)**:
   - HidenCloud top (Navbar + Hero + Trust Strip + Pricing) styled with authentic Vertex Panel cards → Weirdhost body (Scroll-Scrubbed Proxmox KVM Panel Console + Diagonal `"Zero setup. Full root."` Slam + Dark-to-Light `"Why Free?"` Band + Animated Spec Counters + Zero-IPv4/DDoS Architecture Diagram + Closing CTA & Footer).
   - Never invent fake user counts or stats; use verified specs from `lib/vertex-data.ts`.
3. **Verify Everything**:
   - `npm run check && npm run build`
   - Playwright check on `/`, `/hidencloud`, and `/weirdhost` at `1440×900` and `375×812` (0 console/page errors, 0 broken images, 0 horizontal overflow).
