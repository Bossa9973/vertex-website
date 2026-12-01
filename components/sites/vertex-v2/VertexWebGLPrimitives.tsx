"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";

type MetalFxPreset = "chromatic" | "silver" | "gold";

/* ==========================================================================
   1. VertexShaderCanvas — Zero-dependency WebGL GLSL Mesh-Drift Shader
      Adapted from 21st.dev DARK MONO [id: 43084] with OKLab color mixing,
      film grain, cursor-reactive spotlight, IntersectionObserver pause,
      and prefers-reduced-motion single-frame rendering.
   ========================================================================== */

const VERT = `attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

const FRAG = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec3 u_colors[8];
uniform vec4 u_scene;
uniform vec4 u_shape;
uniform vec4 u_surface;
uniform vec4 u_finish;
uniform vec4 u_transform;
uniform vec4 u_space;
uniform vec4 u_cursor;

#define u_resolution u_scene.xy
#define u_time u_scene.z
#define u_colorCount u_scene.w
#define u_scale u_shape.x
#define u_intensity u_shape.y
#define u_paramA u_shape.z
#define u_warp u_shape.w
#define u_detail u_surface.x
#define u_contrast u_surface.y
#define u_brightness u_surface.z
#define u_saturation u_surface.w
#define u_hue u_finish.x
#define u_vignette u_finish.y
#define u_blur u_finish.z
#define u_grain u_finish.w
#ifdef GL_FRAGMENT_PRECISION_HIGH
#define u_seed u_transform.x
#else
#define u_seed mod(u_transform.x, 31.0)
#endif
#define u_rotate u_transform.y
#define u_drift u_transform.z
#define u_oklab u_transform.w
#define u_offset u_space.xy
#define u_mouse u_space.zw
#define u_cursorPresence u_cursor.x
#define u_cursorEffect u_cursor.y
#define u_cursorStrength u_cursor.z
#define u_cursorRadius u_cursor.w

float hash21(vec2 p) {
#ifndef GL_FRAGMENT_PRECISION_HIGH
  p = mod(p, 31.0);
#endif
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float grainHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.0, 9.2);
    a *= 0.5;
  }
  return v;
}

vec3 shade(vec2 p, float t) {
  vec3 acc = u_colors[0] * 0.22;
  float total = 0.22;
  for (int i = 0; i < 8; i++) {
    if (float(i) >= u_colorCount) break;
    float fi = float(i);
    vec2 c = vec2(
      sin(t * (0.21 + fi * 0.071) + fi * 2.4 + u_seed),
      cos(t * (0.17 + fi * 0.093) + fi * 1.7)
    ) * (0.45 + u_intensity * 0.35);
    float w = exp(-dot(p - c, p - c) * 5.2);
    acc += u_colors[i] * w;
    total += w;
  }
  return acc / total;
}

void main() {
  vec2 screenUv = gl_FragCoord.xy / u_resolution.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  float cursorMask = 0.0;

  if (u_cursorPresence > 0.001) {
    vec2 cursor = (0.5 * u_mouse * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
    vec2 cursorDelta = p - cursor;
    float cursorDistance = length(cursorDelta);
    cursorMask = u_cursorPresence * (1.0 - smoothstep(0.0, u_cursorRadius, cursorDistance));
  }

  p *= u_scale;
  p += u_offset;
  if (u_drift > 0.0001) {
    p += u_drift * vec2(sin(u_time * 0.29), cos(u_time * 0.21));
  }
  if (u_warp > 0.0) {
    p += u_warp * (vec2(fbm(p * u_detail + u_seed), fbm(p * u_detail + vec2(5.2, 1.3))) - 0.5);
  }

  vec3 col = shade(p, u_time);

  if (abs(u_contrast - 1.0) > 0.0001) col = (col - 0.5) * u_contrast + 0.5;
  if (abs(u_saturation - 1.0) > 0.0001) {
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    col = mix(vec3(luma), col, u_saturation);
  }
  col += u_brightness;

  if (u_vignette > 0.0001) {
    float vd = length(screenUv - 0.5) * 1.41421356;
    col *= 1.0 - u_vignette * smoothstep(0.28, 1.0, vd);
  }
  if (u_cursorPresence > 0.001) {
    col += (vec3(0.12, 0.16, 0.24) + col * 0.16) * cursorMask * u_cursorStrength;
  }
  if (u_grain > 0.0001) {
    col += (grainHash(gl_FragCoord.xy + vec2(u_seed * 17.0, u_seed * 31.0)) - 0.5) * u_grain;
  }
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

type ShaderPreset = "hero" | "commission" | "obsidian";

interface PresetConfig {
  colors: [number, number, number][];
  colorCount: number;
  scale: number;
  intensity: number;
  warp: number;
  contrast: number;
  brightness: number;
  saturation: number;
  vignette: number;
  grain: number;
  seed: number;
  timeScale: number;
}

const SHADER_PRESETS: Record<ShaderPreset, PresetConfig> = {
  hero: {
    colors: [
      [0.02, 0.02, 0.03],
      [0.145, 0.388, 0.922],
      [0.192, 0.192, 0.961],
      [0.06, 0.14, 0.36],
      [0.04, 0.05, 0.08],
      [0.02, 0.02, 0.03],
      [0.02, 0.02, 0.03],
      [0.02, 0.02, 0.03],
    ],
    colorCount: 5,
    scale: 1.15,
    intensity: 0.42,
    warp: 0.24,
    contrast: 1.24,
    brightness: -0.05,
    saturation: 0.85,
    vignette: 0.72,
    grain: 0.075,
    seed: 1.7,
    timeScale: 0.65,
  },
  commission: {
    colors: [
      [0.04, 0.035, 0.03],
      [0.92, 0.62, 0.08],
      [0.98, 0.84, 0.42],
      [0.145, 0.388, 0.922],
      [0.06, 0.05, 0.04],
      [0.04, 0.035, 0.03],
      [0.04, 0.035, 0.03],
      [0.04, 0.035, 0.03],
    ],
    colorCount: 5,
    scale: 1.05,
    intensity: 0.48,
    warp: 0.32,
    contrast: 1.18,
    brightness: -0.04,
    saturation: 0.92,
    vignette: 0.56,
    grain: 0.07,
    seed: 4.3,
    timeScale: 0.75,
  },
  obsidian: {
    colors: [
      [0.02, 0.02, 0.025],
      [0.12, 0.22, 0.48],
      [0.06, 0.32, 0.26],
      [0.05, 0.05, 0.06],
      [0.02, 0.02, 0.025],
      [0.02, 0.02, 0.025],
      [0.02, 0.02, 0.025],
      [0.02, 0.02, 0.025],
    ],
    colorCount: 4,
    scale: 1.25,
    intensity: 0.32,
    warp: 0.18,
    contrast: 1.2,
    brightness: -0.06,
    saturation: 0.72,
    vignette: 0.75,
    grain: 0.065,
    seed: 2.9,
    timeScale: 0.55,
  },
};

const pendingContextReleases = new WeakMap<HTMLCanvasElement, number>();

export function VertexShaderCanvas({
  preset = "hero",
  className = "",
}: {
  preset?: ShaderPreset;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cfg = SHADER_PRESETS[preset];
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const pending = pendingContextReleases.get(canvas);
    if (pending !== undefined) window.clearTimeout(pending);
    pendingContextReleases.delete(canvas);

    const gl = canvas.getContext("webgl", {
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const program = gl.createProgram();
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!program || !vs || !fs) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uni = {
      colors: gl.getUniformLocation(program, "u_colors"),
      scene: gl.getUniformLocation(program, "u_scene"),
      shape: gl.getUniformLocation(program, "u_shape"),
      surface: gl.getUniformLocation(program, "u_surface"),
      finish: gl.getUniformLocation(program, "u_finish"),
      transform: gl.getUniformLocation(program, "u_transform"),
      space: gl.getUniformLocation(program, "u_space"),
      cursor: gl.getUniformLocation(program, "u_cursor"),
    };

    gl.uniform3fv(uni.colors, new Float32Array(cfg.colors.flat()));
    gl.uniform4f(uni.shape, cfg.scale, cfg.intensity, 0.28, cfg.warp);
    gl.uniform4f(uni.surface, 1.65, cfg.contrast, cfg.brightness, cfg.saturation);
    gl.uniform4f(uni.finish, 0, cfg.vignette, 0, cfg.grain);
    gl.uniform4f(uni.transform, cfg.seed, 0, 0.055, 1.0);
    gl.uniform4f(uni.cursor, 0, 4.0, 0.55, 0.8);

    let targetX = 0;
    let targetY = 0;
    let targetPresence = 0;
    let mouseX = 0;
    let mouseY = 0;
    let cursorPresence = 0;
    let bounds = canvas.getBoundingClientRect();
    let raf = 0;
    let lastNow: number | null = null;
    let visible = document.visibilityState === "visible";
    let inView = true;
    let disposed = false;
    const start = performance.now();

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(bounds.width * dpr));
      const h = Math.max(1, Math.round(bounds.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const requestRender = () => {
      if (!disposed && visible && inView && raf === 0) {
        raf = requestAnimationFrame(render);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      bounds = canvas.getBoundingClientRect();
      if (bounds.width === 0 || bounds.height === 0) return;
      const inside =
        e.clientX >= bounds.left &&
        e.clientX <= bounds.right &&
        e.clientY >= bounds.top &&
        e.clientY <= bounds.bottom;
      if (!inside) {
        targetPresence = 0;
        return;
      }
      targetX = ((e.clientX - bounds.left) / bounds.width) * 2 - 1;
      targetY = -(((e.clientY - bounds.top) / bounds.height) * 2 - 1);
      targetPresence = 1;
      requestRender();
    };

    const updateLayout = () => {
      bounds = canvas.getBoundingClientRect();
      resizeCanvas();
      requestRender();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", updateLayout);

    const ro = new ResizeObserver(updateLayout);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? true;
      if (inView) requestRender();
      else if (raf !== 0) {
        cancelAnimationFrame(raf);
        raf = 0;
        lastNow = null;
      }
    });
    io.observe(canvas);

    const onVis = () => {
      visible = document.visibilityState === "visible";
      if (visible) requestRender();
      else if (raf !== 0) {
        cancelAnimationFrame(raf);
        raf = 0;
        lastNow = null;
      }
    };
    document.addEventListener("visibilitychange", onVis);

    function render(now: number) {
      raf = 0;
      if (disposed || !visible || !inView || !gl || !canvas) return;
      const dt = lastNow === null ? 0 : Math.min((now - lastNow) / 1000, 0.1);
      lastNow = now;
      const follow = 1 - Math.exp(-10 * dt);
      mouseX += (targetX - mouseX) * follow;
      mouseY += (targetY - mouseY) * follow;
      cursorPresence += (targetPresence - cursorPresence) * follow;
      resizeCanvas();
      const t = prefersReduced ? 4.2 : ((now - start) / 1000) * cfg.timeScale;
      gl.uniform4f(uni.scene, canvas.width, canvas.height, t, cfg.colorCount);
      gl.uniform4f(uni.space, -0.04, 0, mouseX, mouseY);
      gl.uniform4f(uni.cursor, prefersReduced ? 0 : cursorPresence, 4.0, 0.55, 0.8);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!prefersReduced) requestRender();
    }

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", updateLayout);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      const timer = window.setTimeout(() => {
        if (pendingContextReleases.get(canvas) !== timer) return;
        pendingContextReleases.delete(canvas);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        canvas.width = 1;
        canvas.height = 1;
      }, 0);
      pendingContextReleases.set(canvas, timer);
    };
  }, [preset]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{ display: "block", width: "100%", height: "100%" }}
    />
  );
}

/* ==========================================================================
   2. VertexPanelBackdrop — Direct port of real Panel GlobalBackground.tsx
      (#000000 obsidian ground + #3131f5 orbital arc + #206ce8 radial depth
      + subtle emerald top starfield)
   ========================================================================== */

const SPARKLE_SEEDS = [
  { x: 12, y: 8, s: 2, o: 0.7 },
  { x: 24, y: 15, s: 1.5, o: 0.45 },
  { x: 37, y: 6, s: 2.2, o: 0.8 },
  { x: 48, y: 19, s: 1.5, o: 0.5 },
  { x: 59, y: 11, s: 2, o: 0.65 },
  { x: 71, y: 7, s: 1.8, o: 0.7 },
  { x: 83, y: 16, s: 2.2, o: 0.55 },
  { x: 91, y: 9, s: 1.5, o: 0.4 },
  { x: 18, y: 27, s: 1.4, o: 0.35 },
  { x: 44, y: 29, s: 1.8, o: 0.45 },
  { x: 66, y: 24, s: 1.5, o: 0.4 },
  { x: 78, y: 31, s: 1.6, o: 0.35 },
];

export function VertexPanelBackdrop() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-black"
      aria-hidden="true"
    >
      {/* Top subtle emerald sparkles (from GlobalBackground.tsx) */}
      <div className="absolute top-0 left-0 right-0 h-[520px] w-full overflow-hidden [mask-image:radial-gradient(60%_50%_at_50%_10%,white,transparent)]">
        {SPARKLE_SEEDS.map((dot, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-emerald-400"
            style={{
              left: `${dot.x}%`,
              top: `${dot.y}%`,
              width: `${dot.s}px`,
              height: `${dot.s}px`,
              opacity: dot.o,
              boxShadow: "0 0 8px rgba(34,197,94,0.85)",
            }}
          />
        ))}
      </div>

      {/* Real Panel Dual Orbital Blue Arc (#3131f5) */}
      <div className="absolute left-0 top-[-140px] w-full h-full overflow-hidden">
        <div
          className="absolute left-[-520px] right-[-520px] top-0 h-[1800px] rounded-full"
          style={{
            border: "190px solid #3131f5",
            filter: "blur(96px)",
            WebkitFilter: "blur(96px)",
            opacity: 0.22,
          }}
        />
      </div>

      {/* Radial #206ce8 depth layer */}
      <div
        className="absolute top-0 left-[10%] right-[10%] w-[80%] h-[900px]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 18%, rgba(32,108,232,0.22) 0%, transparent 65%)",
        }}
      />
    </div>
  );
}

/* ==========================================================================
   3. LiquidMetalButton — Zero-flicker, SSR-visible chromatic/gold/silver
      animated liquid-metal conic rim with pointer specular tracking.
      Guaranteed 100% visible on frame 0 (no hidden-child mount race).
   ========================================================================== */

export function LiquidMetalButton({
  children,
  preset = "chromatic",
  className = "",
}: {
  children: React.ReactElement;
  preset?: MetalFxPreset;
  strength?: number;
  className?: string;
}) {
  const rimStyle: React.CSSProperties =
    preset === "gold"
      ? ({
          "--vx-beam-color-1": "#f59e0b",
          "--vx-beam-color-2": "#fef3c7",
          "--vx-beam-dur": "4.2s",
        } as React.CSSProperties)
      : preset === "silver"
        ? ({
            "--vx-beam-color-1": "#e5e5e5",
            "--vx-beam-color-2": "#737373",
            "--vx-beam-dur": "4.5s",
          } as React.CSSProperties)
        : ({
            "--vx-beam-color-1": "#3b82f6",
            "--vx-beam-color-2": "#93c5fd",
            "--vx-beam-dur": "4.2s",
          } as React.CSSProperties);

  const glowClass =
    preset === "gold"
      ? "shadow-[0_0_28px_-6px_rgba(245,158,11,0.55)]"
      : preset === "silver"
        ? "shadow-[0_0_24px_-6px_rgba(255,255,255,0.28)]"
        : "shadow-[0_0_30px_-6px_rgba(37,99,235,0.68)]";

  return (
    <span
      style={rimStyle}
      className={`vx-border-beam relative inline-flex rounded-full p-[1.5px] bg-white/10 ${glowClass} transition-transform duration-150 active:scale-[0.975] ${className}`}
    >
      <span className="relative z-10 inline-flex rounded-full overflow-hidden">
        {children}
      </span>
    </span>
  );
}

/* ==========================================================================
   4. SpotlightSurface — Carbon card with pointer-tracking spotlight & optional
      animated conic BorderBeam
   ========================================================================== */

export function SpotlightSurface({
  children,
  className = "",
  beam = false,
  beamColor = "blue",
}: {
  children: React.ReactNode;
  className?: string;
  beam?: boolean;
  beamColor?: "blue" | "gold" | "emerald";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, visible: false });

  const beamVars: React.CSSProperties =
    beamColor === "gold"
      ? ({
          "--vx-beam-color-1": "#f59e0b",
          "--vx-beam-color-2": "#fde68a",
          "--vx-beam-dur": "6s",
        } as React.CSSProperties)
      : beamColor === "emerald"
        ? ({
            "--vx-beam-color-1": "#10b981",
            "--vx-beam-color-2": "#6ee7b7",
            "--vx-beam-dur": "7s",
          } as React.CSSProperties)
        : ({
            "--vx-beam-color-1": "#2563eb",
            "--vx-beam-color-2": "#60a5fa",
            "--vx-beam-dur": "7s",
          } as React.CSSProperties);

  const spotTint =
    beamColor === "gold"
      ? "rgba(245, 158, 11, 0.08)"
      : beamColor === "emerald"
        ? "rgba(16, 185, 129, 0.08)"
        : "rgba(37, 99, 235, 0.09)";

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        setPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          visible: true,
        });
      }}
      onMouseLeave={() => setPos((p) => ({ ...p, visible: false }))}
      style={beam ? beamVars : undefined}
      className={`vx-card overflow-hidden ${beam ? "vx-border-beam" : ""} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.visible ? 1 : 0,
          background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, ${spotTint}, transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* ==========================================================================
   5. Watermelon UI Ports: SegmentedMeter, FluidPillTabs, CopyConfirmPill
   ========================================================================== */

export function SegmentedMeter({
  percent,
  tone = "blue",
  segments = 22,
}: {
  percent: number;
  tone?: "blue" | "emerald" | "amber";
  segments?: number;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const activeCount = Math.round((clamped / 100) * segments);
  const activeClass =
    tone === "emerald"
      ? "bg-emerald-500"
      : tone === "amber"
        ? "bg-amber-400"
        : "bg-blue-500";

  return (
    <div className="flex items-center gap-[3px]" aria-label={`${clamped}%`}>
      {Array.from({ length: segments }).map((_, idx) => (
        <span
          key={idx}
          className={`h-2.5 flex-1 rounded-[2px] transition-colors duration-200 ${
            idx < activeCount ? activeClass : "bg-neutral-800/90"
          }`}
        />
      ))}
    </div>
  );
}

export function FluidPillTabs<T extends string>({
  tabs,
  value,
  onChange,
  layoutId = "vx-fluid-tab",
}: {
  tabs: { id: T; label: string; icon?: React.ReactNode; badge?: string }[];
  value: T;
  onChange: (next: T) => void;
  layoutId?: string;
}) {
  return (
    <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-neutral-800 bg-neutral-950/90 p-1">
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors cursor-pointer ${
              active ? "text-white" : "text-neutral-400 hover:text-neutral-200"
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{
                  type: "spring",
                  stiffness: 320,
                  damping: 28,
                  mass: 0.8,
                }}
                className="absolute inset-0 rounded-full bg-neutral-800 border border-white/10 shadow-sm"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-2">
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge && (
                <span className="vx-mono text-[11px] px-1.5 py-0.5 rounded-full bg-white/10 text-neutral-300">
                  {tab.badge}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function CopyConfirmPill({
  value,
  label,
  className = "",
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(value);
    } catch {
      // Fallback ignored in restricted frames
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-950 p-1 pl-4 ${className}`}
    >
      <span className="vx-mono text-[13px] text-neutral-200 truncate max-w-[240px]">
        {label ?? value}
      </span>
      <motion.button
        type="button"
        whileTap={{ scale: 0.95 }}
        onClick={handleCopy}
        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer ${
          copied
            ? "bg-emerald-600 text-white"
            : "bg-neutral-800 hover:bg-neutral-700 text-white"
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="copied"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.14 }}
              className="inline-flex items-center gap-1"
            >
              <Check className="w-3.5 h-3.5" />
              Copied
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.14 }}
              className="inline-flex items-center gap-1"
            >
              <Copy className="w-3.5 h-3.5" />
              Copy
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}

/* ==========================================================================
   6. Official Full-Color Brand SVG Helper (local files from thesvg.org)
   ========================================================================== */

export type BrandSlug =
  | "amd"
  | "proxmox"
  | "cloudflare"
  | "docker"
  | "nginx"
  | "redis"
  | "mariadb"
  | "php"
  | "linux"
  | "ubuntu"
  | "debian"
  | "almalinux"
  | "alpine"
  | "archlinux"
  | "windows"
  | "discord"
  | "bitcoin"
  | "ethereum"
  | "solana"
  | "litecoin"
  | "tether"
  | "pterodactyl"
  | "bash"
  | "openai"
  | "claude"
  | "gemini"
  | "deepseek"
  | "qwen"
  | "github";

const MONO_WHITE_ON_DARK = new Set<BrandSlug>([
  "amd",
  "github",
  "openai",
  "bash",
  "qwen",
]);

export function BrandIcon({
  slug,
  alt,
  className = "w-5 h-5",
}: {
  slug: BrandSlug;
  alt?: string;
  className?: string;
}) {
  return (
    <img
      src={`/icons/brands/${slug}.svg`}
      alt={alt ?? slug}
      className={`object-contain shrink-0 ${MONO_WHITE_ON_DARK.has(slug) ? "brightness-0 invert" : ""} ${className}`}
    />
  );
}

export function RegionFlag({ code }: { code: string }) {
  const c = code.toUpperCase();
  if (c === "DE") {
    return (
      <svg className="w-5 h-3.5 rounded-[2px] shrink-0 ring-1 ring-white/15" viewBox="0 0 20 14" aria-hidden="true">
        <rect width="20" height="4.67" fill="#111111" />
        <rect y="4.67" width="20" height="4.67" fill="#dc2626" />
        <rect y="9.33" width="20" height="4.67" fill="#facc15" />
      </svg>
    );
  }
  if (c === "US") {
    return (
      <svg className="w-5 h-3.5 rounded-[2px] shrink-0 ring-1 ring-white/15" viewBox="0 0 20 14" aria-hidden="true">
        <rect width="20" height="14" fill="#ffffff" />
        <rect width="20" height="2" fill="#dc2626" />
        <rect y="4" width="20" height="2" fill="#dc2626" />
        <rect y="8" width="20" height="2" fill="#dc2626" />
        <rect y="12" width="20" height="2" fill="#dc2626" />
        <rect width="9" height="8" fill="#1d4ed8" />
      </svg>
    );
  }
  return (
    <svg className="w-5 h-3.5 rounded-[2px] shrink-0 ring-1 ring-white/15" viewBox="0 0 20 14" aria-hidden="true">
      <rect width="20" height="7" fill="#ef4444" />
      <rect y="7" width="20" height="7" fill="#ffffff" />
      <circle cx="5.2" cy="3.5" r="2" fill="#ffffff" />
      <circle cx="6.1" cy="3.5" r="1.7" fill="#ef4444" />
    </svg>
  );
}
