# Nodaroo — Page Topology & Assembly Blueprint

## Route Map
1. `/` (`src/app/page.tsx`) — Main landing page
2. `/privacy` (`src/app/privacy/page.tsx`) — Privacy policy (also `/privacy/index.html` redirected via `next.config.ts`)
3. `/terms` (`src/app/terms/page.tsx`) — Terms of service (also `/terms/index.html` redirected via `next.config.ts`, supports `#refunds` anchor)

## Landing Page (`/`) Section Order & Layering

| Order | Working Name | Selector | Component File | Positioning / z-index | Interaction Model |
|---|---|---|---|---|---|
| 0 | Skip Link | `a.skip` | `Header.tsx` | `fixed; z-index: 12` (on focus) | Focus-visible skip link |
| 1 | Header + Mobile Nav + Reading Progress | `header.topbar` | `Header.tsx` | `sticky; top: 0; z-index: 8` | Scroll-driven progress + click-driven mobile drawer |
| 2 | Hero + Layered Machine Stage | `section.hero` | `HeroSection.tsx` | Flow (`z-index: 2` copy, isolated stage) | Time entrance + scroll spread + pointer tilt + blueprint click toggle |
| 3 | Tech Strip | `div.techstrip` | `TechStrip.tsx` | Flow | Static |
| 4 | Platform Section | `section#platform` | `PlatformSection.tsx` | Flow | Hover SVG animation + click `<details>` |
| 5 | Credits Budget & Resource Calculator | `section#credits` | `CreditsSection.tsx` | Flow (dark surface `#171e2b`) | Click/radio interactive calculator |
| 6 | FAQ Section | `section#faq` | `FaqSection.tsx` | Flow | Click `<details>` accordions |
| 7 | Start CTA Band | `div.start-band` | `StartBand.tsx` | Flow (cobalt blue `#2454eb`) | Hover button |
| 8 | Site Footer | `footer.site-foot` | `Footer.tsx` | Flow | Hover link underlines |
| 9 | 3D Compute Node Viewer Modal | `dialog#viewer` | `ComputeNodeViewer.tsx` | Top-layer native `<dialog>` | Click open/close + Three.js OrbitControls + range slider |

## Legal Pages (`/privacy`, `/terms`) Topology
Shared `PolicyLayout` (`src/components/PolicyLayout.tsx`):
- `a.policy-skip` (skip link)
- `header.policy-header` (brand + Home + Dashboard CTA)
- `main#main.policy-main`
  - `header.policy-intro` (breadcrumb, H1 with blue period, intro lead, date)
  - `div.policy-layout` (2-column grid: sticky `<aside>` with `<details class="policy-toc" open>` + `<article class="policy-text">` sections)
- `footer.policy-footer` (brand + Terms / Privacy / Dashboard links)
