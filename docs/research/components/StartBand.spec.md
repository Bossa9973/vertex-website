# StartBand Specification

## Overview
- **Target file:** `src/components/StartBand.tsx`
- **Screenshot:** `docs/design-references/ref-desktop-1440.png`
- **Interaction model:** Hover button transition (`translateY(-2px)`, `#393a36`, icon `translateX(2px)`)

## DOM Structure & Computed Styles (1440px)
- `div.start-band`: `background: #2454eb; color: #fff`
- `div.shell.start-inner`: `display: flex; align-items: center; justify-content: space-between; gap: 24px; padding-block: 47px`
- `h2`: `font-size: clamp(32px, 3.5vw, 60px); line-height: 1.03; letter-spacing: -0.045em; font-weight: 630; max-width: 18ch` ("Make room for your next build" + `span` color `#bdd4ff` ".")
- `a.btn.dark[href="https://free.nodaroo.com/"]`: `<ConsoleIcon />` + "Start hosting free"

## Responsive Behavior
- Mobile (`<= 700px`): stacks column (`align-items: flex-start; gap: 20px; padding-block: 34px`).
