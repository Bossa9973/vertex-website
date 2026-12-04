# CreditsSection Specification

## Overview
- **Target file:** `src/components/CreditsSection.tsx`
- **Interaction model:** Click/radio-driven interactive credit budget & resource calculator

## DOM Structure & Content
- `section#credits.credits` (`background: #171e2b; color: #faf9f5`)
  - `div.shell.block`
    - `div.section-intro.reveal`: eyebrow ("Resource store"), `h2` ("Build your credit budget."), lead paragraph
    - `div.budget.reveal`:
      - `div.topups`: `h3` "Choose a top-up", `<fieldset>` with 4 radio `.offer` labels (`$5` / 5,000 cr Base top-up; `$10` / 11,000 cr 1,000 bonus; `$25` / 30,000 cr 5,000 bonus; `$50` / 65,000 cr 15,000 bonus), `p.payment`, `a.btn.primary` ("Buy credits in dashboard")
      - `div.catalog`: `h3` "Resource calculator", `button#reset.reset`, `p.catalog-help`, 7 `.resource` rows (Memory 500, CPU 350, Storage 250, Server slot 600, Extra port 250, Public IPv4 2500, Location choice 150) with `-`/`+` steppers, `div.allocation-meter`, `div.budget-summary` (`#spent`, `#balance-label`, `#remaining`)
    - `p.credit-note`
