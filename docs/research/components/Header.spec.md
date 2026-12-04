# Header Specification

## Overview
- **Target file:** `src/components/Header.tsx`
- **Interaction model:** Sticky header + scroll-driven reading progress bar + click/Escape-driven mobile drawer

## DOM Structure
- `a.skip[href="#main"]` ("Skip to content")
- `header.topbar`
  - `span.reading-progress[aria-hidden="true"]`
  - `div.shell.navrow`
    - `Link.wordmark[href="/"]` (`img[src="/mark.png"]` + "Nodaroo")
    - `nav.desktop-nav[aria-label="Main navigation"]` (Platform `#platform`, Credits `#credits`, FAQ `#faq`)
    - `div.nav-actions`
      - `a.btn.dark[href="https://free.nodaroo.com/"]` (`<ConsoleIcon />` + "Dashboard")
      - `button.mobile-toggle` (`aria-expanded`, `aria-controls="mobile-nav"`, `aria-label`, `<MenuIcon />` / `<CloseIcon />`)
  - `nav#mobile-nav[aria-label="Mobile navigation"][hidden]` (Platform, Credits, FAQ)

## Computed Styles & Behaviors
- Sticky topbar: `height: 79px` desktop, `65px` mobile (`<= 700px`), `background: rgba(247, 248, 250, 0.95)`, `backdrop-filter: blur(14px)`, `border-bottom: 1px solid #d3d8e0`.
- Reading progress: `transform: scaleX(scrollY / max(1, scrollHeight - innerHeight))` updated via `requestAnimationFrame` on `scroll` + `ResizeObserver`.
- Mobile drawer: toggles `hidden`, closes on link click or `Escape` (returning focus to `.mobile-toggle`).

## Assets & Text
- `/mark.png`, `ConsoleIcon`, `MenuIcon`, `CloseIcon`
- Verbatim links: `Platform`, `Credits`, `FAQ`, `Dashboard`, `Skip to content`
