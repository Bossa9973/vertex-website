# Policy Pages (`/privacy` and `/terms`) Specification

## Overview
- **Target files:** `src/components/PolicyLayout.tsx`, `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`
- **Interaction model:** Sticky collapsible `<details class="policy-toc" open>` sidebar with anchor links

## DOM Structure
- `div.policy-page`
  - `a.policy-skip[href="#main"]` ("Skip to policy")
  - `header.policy-header`: `Link.policy-brand[href="/"]` (`/mark.png` 34x34 + "Nodaroo"), `nav` (`Home` `/`, `a.policy-dashboard` `Dashboard` `https://free.nodaroo.com/`)
  - `main#main.policy-main`:
    - `header.policy-intro`: `nav.policy-crumb` (`Home / Legal`), `h1` (`Privacy policy.` / `Terms of service.`), lead `p`, `div.policy-date` (`Draft for review / December 2, 2026`)
    - `div.policy-layout`: `<aside>` with `<details class="policy-toc" open>` (`On this page` + anchor links) + `<article class="policy-text">` with verbatim `<section id="...">` blocks
  - `footer.policy-footer`: `Link.policy-brand` (`/mark.png` 30x30 + "Nodaroo"), `nav` (`Terms of service`, `Privacy policy`, `Dashboard`)
