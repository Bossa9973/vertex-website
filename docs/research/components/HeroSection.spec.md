# HeroSection Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx`
- **Interaction model:** Time-driven entrance + scroll-driven layer spread + mouse pointer 3D tilt + click-driven blueprint wipe + 3D viewer trigger

## DOM Structure
- `section.hero[aria-labelledby="headline"]`
  - `div.shell.hero-wrap`
    - `div.hero-copy`: `p.eyebrow` (`i.signal` + "Independent cloud hosting"), `h1#headline` (two `.line-mask > span` lines: "Free hosting." / "Full control" + `span.accent` "."), `p.intro`, `div.hero-actions` (`a.btn.primary` "Start hosting free" + `a.btn.quiet` "Explore platform")
    - `div.machine-stage`: `div.plot-grid`, 4 `i.cross` (`tl`, `tr`, `bl`, `br`), `div.machine-shadow`, `div#machine-art.machine-art` (`img.combined`, dynamically decoded `bottom.webp`/`middle.webp`/`top.webp` `.layer`, `blueprint.webp` `.blueprint-image`), `div.drawing-guide` (`span.guide-top`, `span.guide-side`), `button#blueprint.blueprint-toggle`, `button#inspect.inspect`

## States & Behaviors
- Scroll spread: `travel = min(1, scrollY / max(1, stage.offsetHeight))`; `--scroll = travel * 18px`, `--spread = travel * 39px`.
- Pointer tilt (mouse only, respects reduced-motion): `--tilty = x * 6deg`, `--tiltx = -y * 4deg`, `--shiftx = x * 5px`, `--shifty = y * 4px`.
- Blueprint intro wipe: `drawing.animate([{clipPath:"inset(0 0% 0 0)"}, {clipPath:"inset(0 0% 0 0)", offset:.16}, {clipPath:"inset(0 100% 0 0)"}], {id:"drawing-intro", duration:1500, easing:"cubic-bezier(.4,0,.2,1)"})`.
- Blueprint toggle: toggles `.drawing-mode` on `.machine-stage` and `aria-pressed`.

## Assets
- `/assets/hardware/server.webp`, `bottom.webp`, `middle.webp`, `top.webp`, `blueprint.webp`
- Icons: `ConsoleIcon`, `ChevIcon`, `BlueprintGridIcon`, `CubeIcon`
