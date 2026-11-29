/*
 * The Vertex Nodes opening as a scroll-driven film.
 * Clock `p` runs from 0 to 3 (one unit per chapter; each whole number is a chapter at rest).
 * Continuous motion (window rise, camera framing, progress bars, SVG tunnel lines) is
 * scrubbed purely by CSS variables (--p, --intro, --exit, --cx, --cy, --zoom) on the GPU.
 * Discrete UI states are derived via flagsAt(p) and only trigger React updates on threshold flips.
 */

export const CHAPTERS = ["intro", "deploy", "pterodactyl", "terminal"] as const;
export type Chapter = (typeof CHAPTERS)[number];
export const LAST = CHAPTERS.length - 1;

/** Screens of scroll: hero rise, brief hold, each chapter transition + hold, and exit into page. */
export const SCROLL = { intro: 0.85, rest: 0.3, chapter: 0.95, exit: 0.85 } as const;

/** Portion of each chapter's scroll slice spent animating; the remaining 30% holds at rest. */
const MOVING = 0.7;

/** Maximum playback velocity in chapters/second regardless of scroll flick speed. */
export const MAX_RATE = 2.2;

export type Camera = { x: number; y: number; zoom: number };

/** Subtle camera framing per chapter in desktop 1196×700 design space. */
const CAMERA: Record<Chapter, Camera> = {
  intro: { x: 598, y: 350, zoom: 1.0 },
  deploy: { x: 598, y: 344, zoom: 1.02 },
  pterodactyl: { x: 604, y: 352, zoom: 1.01 },
  terminal: { x: 598, y: 350, zoom: 1.02 },
};

/** Portrait mobile camera framing in 460×706 design space. */
const CAMERA_COMPACT: Record<Chapter, Camera> = {
  intro: { x: 230, y: 353, zoom: 1.0 },
  deploy: { x: 230, y: 350, zoom: 1.01 },
  pterodactyl: { x: 230, y: 353, zoom: 1.01 },
  terminal: { x: 230, y: 353, zoom: 1.01 },
};

/** Reference viewport dimensions of the panel replica in design pixels. */
export const PAGE = { wide: 1196, tall: 700 } as const;
export const PAGE_COMPACT = { wide: 460, tall: 706 } as const;

const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const ease = (t: number) => t * t * (3 - 2 * t);

/** Maps scroll depth (in screens from section top) to the film clock `p` in [0, LAST]. */
export function clockAt(screens: number): number {
  const run = screens - SCROLL.intro - SCROLL.rest;
  if (run <= 0) return 0;
  const index = Math.floor(run / SCROLL.chapter);
  const within = (run - index * SCROLL.chapter) / SCROLL.chapter;
  return Math.min(LAST, index + clamp(within / MOVING));
}

/** Scroll depth (in screens from section top) where a given chapter rests cleanly. */
export function restAt(chapter: number): number {
  if (chapter <= 0) return 0;
  return (
    SCROLL.intro +
    SCROLL.rest +
    (chapter - 1) * SCROLL.chapter +
    SCROLL.chapter * (MOVING + 0.14)
  );
}

/** Total height of the pinned scene container in viewport screens (`100svh` units). */
export const SCENE_SCREENS =
  SCROLL.intro + SCROLL.rest + LAST * SCROLL.chapter + SCROLL.exit + 1;

/** Smoothly interpolated camera target for clock `p`. */
export function cameraAt(p: number, compact: boolean): Camera {
  const table = compact ? CAMERA_COMPACT : CAMERA;
  const from = Math.min(LAST, Math.floor(p));
  const to = Math.min(LAST, from + 1);
  const t = ease(clamp((p - from - 0.05) / 0.8));
  const a = table[CHAPTERS[from]];
  const b = table[CHAPTERS[to]];
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    zoom: a.zoom + (b.zoom - a.zoom) * t,
  };
}

export type PanelTab = "deploy" | "apps" | "terminal";

/** Discrete UI flags extracted from continuous clock `p`. */
export function flagsAt(p: number) {
  const chapter = Math.min(LAST, Math.floor(p + 0.55));
  const tab: PanelTab = p < 1.45 ? "deploy" : p < 2.45 ? "apps" : "terminal";
  const pteroStep =
    p >= 1.88
      ? 5
      : p >= 1.72
        ? 4
        : p >= 1.56
          ? 3
          : p >= 1.4
            ? 2
            : p >= 1.24
              ? 1
              : 0;

  return {
    chapter,
    tab,
    xlSelected: p >= 0.35,
    deployDone: p >= 0.9,
    pteroStep,
    tunnelLive: p >= 1.88,
    sshConnected: p >= 2.42,
    telemetryLive: p >= 2.72,
  };
}

export type Flags = ReturnType<typeof flagsAt>;

export function sameFlags(a: Flags, b: Flags): boolean {
  return (
    a.chapter === b.chapter &&
    a.tab === b.tab &&
    a.xlSelected === b.xlSelected &&
    a.deployDone === b.deployDone &&
    a.pteroStep === b.pteroStep &&
    a.tunnelLive === b.tunnelLive &&
    a.sshConnected === b.sshConnected &&
    a.telemetryLive === b.telemetryLive
  );
}
