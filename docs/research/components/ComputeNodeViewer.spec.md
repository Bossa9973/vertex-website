# ComputeNodeViewer Specification

## Overview
- **Target file:** `src/components/ComputeNodeViewer.tsx`
- **Interaction model:** Click-driven `<dialog>` modal + Three.js OrbitControls + range slider + keyboard controls

## DOM Structure
- `dialog#viewer[aria-labelledby="view-title"]`
  - `div.view-head`: eyebrow (`Hardware viewer`) + `h2#view-title` (`Compute node.`) + `button.view-close`
  - `div#viewport`: fallback `img[src="/assets/hardware/server.webp"]` + `p#view-status[role="status"]` + Three.js `<canvas>`
  - `div.view-bar`: `span.orbit-help` ("Drag to orbit · Scroll to zoom"), `label.layer-control` ("Layer spacing" + `input#layer-spacing[type="range"][min="0"][max="100"]` default `35`), `button#reset-view` (`<RotateIcon />` + "Reset view")

## Three.js Scene Parameters (exact from viewer.js)
- Model: `/assets/hardware/server.glb` via `GLTFLoader`
- Renderer: `WebGLRenderer({ antialias: true, alpha: true })`, `pixelRatio: Math.min(devicePixelRatio, 1.8)`, `ACESFilmicToneMapping`, `toneMappingExposure: 1.15`
- Environment: `PMREMGenerator` + `RoomEnvironment` (`fromScene(env, 0.04)`)
- Lights: `DirectionalLight(0xfff5e4, 2.6)` at `(3, 8, 5)`; `DirectionalLight(0xe3ecff, 1.5)` at `(-5, 3, -2)`
- Camera: `PerspectiveCamera(29, aspect, 0.1, 100)`, target `(0, 1.69, 0)`, dir `normalize(6.25, 5.91, 9.5)`, distance `Math.max(11.4, 11.8 / aspect)`
- OrbitControls: `enablePan = false`, `minDistance = 4`, `maxDistance = 25`
- Layer spacing: `offset = (value - 35) * 0.009`; `top.position.y = origTopY + offset`, `bottom.position.y = origBottomY - offset`
- Keyboard on canvas: `ArrowLeft/Right/Up/Down` (±0.12 rad), `+`/`=` (`radius * 0.9`), `-` (`radius / 0.9`)
