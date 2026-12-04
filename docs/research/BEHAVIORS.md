# Nodaroo — Behaviors & Interaction Bible

> Extracted from `nodaroo.com` (`app.js`, `style.css`, `motion.css`, `viewer.js`, `legal.css`).

## Global Scroll & Motion Patterns
- **Smooth scroll:** Native CSS `scroll-behavior: smooth; scroll-padding-top: 95px` (700px mobile: `80px`). No Lenis or Locomotive Scroll.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables all animations/transitions (`0.01ms !important`), resets `.machine-art` transform, and forces `.reveal.pending` to `opacity: 1; transform: none`. JS also checks `matchMedia("(prefers-reduced-motion: reduce)")`.
- **Reading progress bar (`.reading-progress`):**
  - **Trigger:** `window` scroll (`passive: true`) + `ResizeObserver` on `document.body`, throttled via `requestAnimationFrame`.
  - **Behavior:** `transform: scaleX(clamp(0, scrollY / max(1, scrollHeight - innerHeight), 1))`, `transform-origin: left`, `height: 2px`, `background: var(--blue)` (`#2454eb`), pinned at bottom edge of sticky `.topbar` (`inset: auto 0 -1px`).
- **Scroll-triggered section reveals (`.reveal`):**
  - **Trigger:** `IntersectionObserver({ threshold: 0.06 })`.
  - **Before:** Elements below viewport on load (`rect.top > innerHeight`) receive `.pending` (`opacity: 0; transform: translateY(18px)`).
  - **After:** Removing `.pending` transitions `opacity 0.65s, transform 0.65s cubic-bezier(0.2, 0.7, 0.2, 1)`. `.runtime.docker.reveal` has `transition-delay: 65ms`.

## Per-Section Interaction Models

### 1. Topbar & Mobile Navigation (`header.topbar`)
- **Interaction model:** Sticky + click-driven mobile drawer + keyboard Escape.
- **Sticky:** `position: sticky; top: 0; z-index: 8; background: rgba(247, 248, 250, 0.95); backdrop-filter: blur(14px); border-bottom: 1px solid var(--line)`.
- **Nav link hover:** Animated underline `::after` (`scaleX(0) -> scaleX(1)`, `0.25s`, `transform-origin: left`).
- **Mobile drawer (`<= 700px`):** `.mobile-toggle` toggles `#mobile-nav` `hidden` attribute, updates `aria-expanded`, swaps icon (`#menu` <-> `#close`), closes on link click or `Escape` key (returning focus to `.mobile-toggle`).

### 2. Hero & Layered Hardware Stage (`section.hero`)
- **Interaction model:** Time-driven entrance + scroll-driven parallax/exploded spread + pointer-driven 3D tilt + click-driven blueprint mode + click-driven 3D modal trigger.
- **Headline entrance:** `.line-mask > span` animates `typeset-in` (`translateY(109%) rotate(2deg) -> translateY(0) rotate(0)`, `0.92s cubic-bezier(.16,1,.3,1)`), 2nd line delayed `105ms`.
- **Layered hardware images:** Starts with `.combined` (`/assets/hardware/server.webp`), dynamically loads `bottom.webp`, `middle.webp`, `top.webp` and fades `.combined` to `opacity: 0`. Each layer floats (`float-layer 7s ease-in-out infinite`, `--lift: 4px / -2px / -8px`).
- **Scroll-driven spread:** `travel = min(1, scrollY / max(1, stage.offsetHeight))`; sets `--scroll: travel * 18px` and `--spread: travel * 39px`. `.top` translates `0 calc(-1 * var(--spread))`, `.bottom` translates `0 calc(0.65 * var(--spread))`.
- **Pointer 3D tilt (mouse only):** `pointermove` sets `--tilty: x * 6deg`, `--tiltx: -y * 4deg`, `--shiftx: x * 5px`, `--shifty: y * 4px`; `pointerleave` resets to `0`.
- **Blueprint wipe & toggle (`#blueprint`):**
  - Loads `/assets/hardware/blueprint.webp` and plays a 1500ms intro clip-path wipe (`inset(0 0% 0 0)` -> `inset(0 100% 0 0)`).
  - Clicking `#blueprint` toggles `.drawing-mode` on `.machine-stage` and `aria-pressed`: reveals blueprint (`clip-path: inset(0 0% 0 0)`), fades `.layer` to `opacity: 0`, and animates caliper `.drawing-guide` lines (`.guide-top`, `.guide-side` `scale(0) -> scale(1)`).

### 3. Interactive 3D Compute Node Viewer (`dialog#viewer`)
- **Interaction model:** Click-driven native `<dialog>` modal + Three.js OrbitControls + range slider + keyboard controls.
- **Open/Close:** `#inspect` opens modal (`showModal()`) and locks `documentElement.style.overflow = "hidden"`. Closes via `.view-close`, backdrop click, or `Escape`; restores scroll and focus to `#inspect`.
- **3D Scene:** Loads `/assets/hardware/server.glb` via `GLTFLoader`, `ACESFilmicToneMapping` (exposure `1.15`), `RoomEnvironment` via `PMREMGenerator`, 2 directional lights (`0xfff5e4` @ 2.6, `0xe3ecff` @ 1.5), `PerspectiveCamera(29)`, `OrbitControls` (`enablePan: false`, `minDistance: 4`, `maxDistance: 25`), keyboard rotation/zoom (`Arrow*`, `+`/`=`/`-`), `#layer-spacing` range (`0..100`, default `35`, offset `(v - 35) * 0.009` on `top` and `bottom` meshes), and `#reset-view` button.

### 4. Platform Runtime Cards (`section#platform`)
- **Interaction model:** Hover-driven SVG module animation + click-driven `<details>` accordion.
- **Hover:** `.runtime:is(:hover, :focus-within)` elevates `.module-part` isometric plates (`translateY(-6px)` with staggered `--module-delay`) and loops `.pulse` stroke-dashoffset animation infinitely (`1.6s linear infinite`).
- **Details:** Native `<details>` rotates `.roundplus .icon` `45deg` and fills `.roundplus` dark (`var(--ink)`).

### 5. Credit Budget & Resource Calculator (`section#credits`)
- **Interaction model:** Click/input-driven interactive calculator with animated number transitions and allocation meter.
- **Top-up radios:** `$5` (5,000 cr, default), `$10` (11,000 cr), `$25` (30,000 cr), `$50` (65,000 cr).
- **Resource steppers:** 7 rows (Memory 500, CPU 350, Storage 250, Server slot 600, Extra port 250, Public IPv4 2500, Location choice 150). `-` disabled when quantity is 0.
- **Derived state:** Updates `#spent`, `#balance-label` ("Remaining " vs "Over budget "), `#remaining`, `#reset` disabled state, `.allocation-meter` `--allocation: min(total / credits, 1)`, and animates `.budget-summary b` via Web Animations API (`opacity: 0.48, translateY(5px)` -> `1, 0`, `280ms`).

### 6. FAQ, CTA Band & Footer (`section#faq`, `.start-band`, `footer.site-foot`)
- **Interaction model:** Click-driven native `<details>` accordions + hover states on links/buttons.

### 7. Legal Pages (`/privacy`, `/terms`)
- **Interaction model:** Sticky collapsible `<details class="policy-toc" open>` table of contents with anchor links (`scroll-margin-top: 2rem`).

## Responsive Breakpoints
- **Desktop (`>= 951px`, tested at 1440px):** 2-column hero, 1-row flex techstrip, 2-column platform grid, 2-column budget calculator, 2-column FAQ, horizontal footer.
- **Tablet (`701px–950px`, tested at 768px):** Adjusted hero grid (`1.04fr 1fr`), smaller stage (`390px`), tighter padding (`20px` in budget), wrapping footer.
- **Mobile (`<= 700px`, tested at 390px):** `--gutter: 22px`, desktop nav hidden + `.mobile-toggle` shown, stacked hero column, 3-column grid techstrip, 1-column platform & budget, 2x2 grid top-up offers, 1-column FAQ, stacked CTA & footer.
- **Small Mobile (`<= 360px`):** `--gutter: 15px`, tighter padding.
