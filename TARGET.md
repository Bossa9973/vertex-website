# Target Specification

- **Target URL:** https://nodaroo.com/
- **Pages in scope:**
  - `/` (Main landing page)
  - `/privacy` (Privacy policy — originally `/privacy/index.html`)
  - `/terms` (Terms of service — originally `/terms/index.html`, including `#refunds` anchor)
- **External links:** Keep CTAs pointing to `https://free.nodaroo.com/`
- **Fidelity:** 100% verbatim pixel-perfect clone (original brand, copy, assets, animations, interactive credit calculator, 4-layer hardware stage with blueprint wipe, and interactive Three.js 3D Compute Node viewer using downloaded `server.glb`).
- **Browser Automation:** Local Playwright + Chromium (`/root/.cache/ms-playwright/chromium-1255`) for live extraction, interaction sweeps (1440px, 768px, 390px), and side-by-side visual QA diff.
