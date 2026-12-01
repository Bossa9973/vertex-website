# HidenCloud (`https://www.hidencloud.com/`) — Behaviors & Interaction Model

Captured via Playwright Firefox (`1440×900` desktop & `375×812` mobile, `waitUntil: 'load'` + 2.5s settle) and direct inspection of `/assets/theme/hidencloud.css`, `/assets/css/style.css`, and `/assets/js/script.js`.

## Global Patterns
- **Theme**: Permanent lilac obsidian theme (`html.hc-theme`, `#07070C` ground with 3 soft top/side lilac radial glows, `--color-primary1: #7163DB`, `--color-primary2: #9AA4FF`, `--bg-glass: rgba(113,99,219,0.07)`, `--border-glass: rgba(192,182,242,0.24)`).
- **Font**: `Inter, sans-serif`.
- **Smooth Scroll Library**: None (native browser scrolling).
- **Button Shine Hover**: `.btn-primary` triggers a diagonal white sheen sweep (`@keyframes shine`, `0.6s ease-out`) on `mouseenter`.

## Section-by-Section Interaction Models
1. **Main Navbar (`nav[aria-label="Main navigation"]`, 104px desktop / 76px mobile)** — **Click/Hover-driven**:
   - `Services` dropdown opens on hover/click showing 8 service links (`Game Server`, `Web Hosting`, `VPS`, `Flex VPS`, `Bot`, `Software`, `Free`, `Other Services`).
   - Language switcher (`#lang-btn` / `#lang-dropdown`) toggles on click, closes on outside click; lists `EN`, `ES`, `FR`, `CA`, `DE` with local SVG flags.
   - Mobile (`<=900px`): `#burger-btn` opens full-screen `#mobile-sidebar` sliding down from `-translate-y-full` to `0` (`opacity: 0 → 1`), locks body scroll, closes on `X`, backdrop click, or `Escape`.
2. **Hero Bento Cutout (`#services-header`, 678px desktop / `.mobile-header-card` mobile)** — **Static + Time-driven marquee**:
   - Desktop uses SVG clip/mask cutout (`wrapper` aspect `1280/723`) with top service tab strip + left headline/CTA + right game banner + bottom-right overlapping mini-card.
   - Brands marquee (`.glide-brands`) smoothly scrolls partner logos (`Azure`, `Hetzner`, `AWS`, `OVH`, `Tebex`, `Cloud`).
3. **Trust Indicators Strip (268px)** — **Static**:
   - 5 glass stat tiles (`99.9%`, `24/7`, `DDoS`, `<60s`, `Cloudy`) + price callout bar (`Starting from €1.99/MO · Use code CLOUDY10 for 10% off`).
4. **Flexible Pricing (`aria-label="Plans"`, 1153px)** — **Click-driven**:
   - 5 billing period pills (`Weekly`, `Monthly`, `Quarterly -5%`, `Semi-Annual -10%`, `Annual -15%`): clicking recalculates `.plan-price` across all 3 cards (`Lite €1.99`, `Standard €4.99`, `Performance €9.99`) with period discounts (0%, 0%, 5%, 10%, 15%) and updates `/WEEK`, `/MO`, `/QUA`, `/S.YEAR`, `/YEAR`.
   - Center `Standard` card includes `#plans-more` (`Show more comparisons` / `Show less comparisons`) toggling `[data-plans-more]` extra comparison rows (CPU, RAM, Storage, Swap, Backups, Databases, Ports) across all 3 cards simultaneously.
   - Mobile (`<900px`): carousel slider across the 3 cards with Prev/Next arrows + period carousel.
5. **40+ Games Selector (`aria-labelledby="game-selector-title"`, 660px)** — **Click + Search input-driven**:
   - Desktop: Left column has `#search-games` live filter input + active game banner + scrollable list of 40+ games; clicking any game swaps it into the active slot and updates the right detail panel (icon, title, rich compatibility description).
   - Mobile (`<=900px`): Tapping top bar opens full-screen `#game-mobile-overlay` game picker; selecting a game closes overlay and updates detail card.
6. **Extra Features (414px)** — **Static + hover**: 2 glass cards (`IP Addresses`, `Dedicated Port`) + CTA.
7. **General Information Grid (388px)** — **Static**: 7 icon-led capability badges in 3-col desktop / 1-col mobile grid.
8. **HidenCloud Trailer (308px)** — **Click-driven**: Clicking `#trailer-thumbnail` hides thumbnail overlay and plays `/sites/hidencloud/videos/trailer.mp4` inline with native/styled controls.
9. **FAQ Accordion (636px)** — **Click-driven**: 8 questions in 2 columns; single-open accordion animating `max-height` (`0px` ↔ `scrollHeight`) and rotating chevron icon.
10. **Closing Panel Showcase (700px) & Footer (699px)** — **Static + hover**: Centered headline + dashboard preview screenshot + 4-column glass footer with `Popular hosting` links and legal bar.

## Responsive Breakpoints
- **Desktop (`1440px`)**: Full desktop navbar, `#services-header` SVG bento cutout, 3-column pricing row, split 2-column game selector, 2-column FAQ.
- **Mobile (`375px`, `<=900px`)**: Burger menu + `#mobile-sidebar`, `.mobile-header-card`, horizontal swipeable/arrow pricing slider, modal game picker overlay, single-column grids.
