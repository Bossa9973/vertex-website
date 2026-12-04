# PlatformSection Specification

## Overview
- **Target file:** `src/components/PlatformSection.tsx`
- **Interaction model:** Hover-driven SVG module elevation & pulse + click-driven native `<details>` accordions

## DOM Structure & Content
- `section#platform.shell.block.platform`
  - `div.section-intro.reveal`: eyebrow ("The platform"), `h2` ("Two ways to deploy."), lead paragraph
  - `div.platform-grid` (2 columns desktop, 1 column `<= 700px`):
    - `article.runtime.vps.reveal`: `ServerIcon`, "Virtual machine", `CpuModuleDrawing`, `h3` "Linux VPS", description, `.runtime-tech` ("Ubuntu · Debian · CentOS Stream"), `<details>` ("VPS details")
    - `article.runtime.docker.reveal`: `CubeIcon`, "Container runtime", `ContainersModuleDrawing`, `h3` "Docker containers", description, `.runtime-tech` ("Minecraft · Node.js · Python · Nginx"), `<details>` ("Container details")
