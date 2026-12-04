# Footer Specification

## Overview
- **Target file:** `src/components/Footer.tsx`
- **Screenshot:** `docs/design-references/ref-desktop-1440.png`
- **Interaction model:** Hover link underlines (`::after scaleX(0 -> 1) 0.25s`)

## DOM Structure & Computed Styles (1440px)
- `footer.site-foot`: `border-top: 1px solid #d3d8e0`
- `div.shell.foot-row`: `display: flex; justify-content: space-between; align-items: center; gap: 25px; padding-block: 32px`
- `Link.wordmark[href="/"]`: `font-size: 24px`, `img[src="/mark.png"]` `width: 35px; height: 36px` + "Nodaroo"
- `nav[aria-label="Footer navigation"]`: `display: flex; gap: 23px` ("Terms of Service" `/terms`, "Privacy Policy" `/privacy`, "Dashboard" `https://free.nodaroo.com/`)
- `small`: `font-family: var(--mono); font-size: 12px; color: #535550` ("© 2026 Nodaroo")

## Responsive Behavior
- Tablet (`<= 950px`): `flex-wrap: wrap`, nav gap `16px`.
- Mobile (`<= 700px`): stacks column (`align-items: flex-start; gap: 18px`).
