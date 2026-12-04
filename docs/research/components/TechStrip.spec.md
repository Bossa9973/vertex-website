# TechStrip Specification

## Overview
- **Target file:** `src/components/TechStrip.tsx`
- **Interaction model:** Static

## DOM Structure & Content
- `div.techstrip` > `div.shell.techrow`
  - `span.strip-label` ("Deploy with")
  - 5 `span.techbrand`: Docker, Ubuntu, Node.js, Python, NGINX (with exact SVG icons from `icons.tsx`)

## Responsive Behavior
- Desktop/Tablet: single horizontal flex row (`min-height: 88px`).
- Mobile (`<= 700px`): 3-column CSS grid (`gap: 14px 12px; padding-block: 19px`).
