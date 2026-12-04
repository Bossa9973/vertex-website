# FaqSection, StartBand & Footer Specifications

## Overview
- **Target files:** `src/components/FaqSection.tsx`, `src/components/StartBand.tsx`, `src/components/Footer.tsx`
- **Interaction model:** Click-driven `<details>` accordions in FAQ; hover states on CTA & footer links

## Content
- **FaqSection (`section#faq.shell.block.faq`):** 2-column grid (`0.7fr 1.3fr`), heading "Good to <br />know.", 6 `<details>` items verbatim from `index.html` (last item links to `/terms#refunds`).
- **StartBand (`div.start-band`):** Cobalt blue (`#2454eb`), heading "Make room for your next build.", dark CTA button "Start hosting free" -> `https://free.nodaroo.com/`.
- **Footer (`footer.site-foot`):** Wordmark (`/mark.png` + "Nodaroo"), nav links (`Terms of Service` -> `/terms`, `Privacy Policy` -> `/privacy`, `Dashboard` -> `https://free.nodaroo.com/`), `© 2026 Nodaroo`.
