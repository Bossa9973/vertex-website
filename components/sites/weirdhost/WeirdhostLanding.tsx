/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const WH_ORIGIN = "https://weirdhost.xyz";

export function WeirdhostLanding() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  // 1. Header behavior: adaptive light/dark tone, scroll hide/show, mega menu, stems, dance clip, mobile drawer
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const hd = root.querySelector<HTMLElement>("#masthead");
    if (!hd) return;
    const btn = hd.querySelector<HTMLButtonElement>(".hd-toggle");
    const parents = hd.querySelectorAll<HTMLLIElement>(".has-sub");
    const desktop = window.matchMedia("(min-width: 922px)");
    if (!btn) return;

    const paintCanvas = document.createElement("canvas");
    const paint = paintCanvas.getContext("2d", { willReadFrequently: true });
    const rgbaOf = new Map<string, [number, number, number, number]>();
    const rgba = (c: string): [number, number, number, number] => {
      const cached = rgbaOf.get(c);
      if (cached) return cached;
      if (!paint) return [0, 0, 0, 0];
      paint.clearRect(0, 0, 1, 1);
      paint.fillStyle = "#000";
      paint.fillStyle = c;
      paint.fillRect(0, 0, 1, 1);
      const d = paint.getImageData(0, 0, 1, 1).data;
      const val: [number, number, number, number] = [d[0], d[1], d[2], d[3] / 255];
      rgbaOf.set(c, val);
      return val;
    };
    const lin = (v: number) => {
      const x = v / 255;
      return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    };
    const isLight = (color: string) => {
      const [r, g, b, a] = rgba(color);
      return a < 0.5
        ? null
        : 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b) > 0.18;
    };
    const lightAt = (x: number, y: number) => {
      const el = document.elementsFromPoint(x, y).find((e) => !hd.contains(e));
      for (let n: Element | null | undefined = el; n && n.nodeType === 1; n = n.parentElement) {
        if (n instanceof HTMLElement && n.dataset.hdTone) {
          return n.dataset.hdTone === "light";
        }
        if (n.classList.contains("on-light")) return true;
        const cs = getComputedStyle(n);
        if (n instanceof SVGGeometryElement && cs.fill.startsWith("rgb")) {
          const l = isLight(cs.fill);
          if (l !== null) return l;
        }
        if (cs.backgroundImage !== "none") return false;
        const l = isLight(cs.backgroundColor);
        if (l !== null) return l;
      }
      return false;
    };
    const setTone = () => {
      const y = hd.offsetHeight / 2;
      const w = window.innerWidth;
      const votes = [0.2, 0.5, 0.8].filter((f) => lightAt(w * f, y)).length;
      hd.classList.toggle("on-light", votes >= 2);
    };

    const closeMenu = (focus: boolean) => {
      if (!hd.classList.contains("open")) return;
      hd.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      if (focus) btn.focus();
    };

    const subs = hd.querySelectorAll<HTMLElement>(".hd-sub");
    let closeTimer = 0;
    const isOpen = () => hd.classList.contains("mega");

    const dance = hd.querySelector<HTMLElement>(".hd-dance");
    let clip: HTMLImageElement | HTMLVideoElement | null = null;
    const prepDance = () => {
      if (clip || !dance || getComputedStyle(dance).display === "none") return;
      const names = (dance.dataset.clips || "").split(" ").filter(Boolean);
      if (!names.length) return;
      const base =
        "/sites/weirdhost/img/menu/dance-" +
        names[Math.floor(Math.random() * names.length)];
      const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      const still =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        Boolean(conn?.saveData);
      if (still) {
        const img = new Image();
        img.alt = "";
        img.src = base + ".webp";
        clip = img;
      } else {
        const vid = document.createElement("video");
        vid.muted = true;
        vid.loop = true;
        vid.playsInline = true;
        vid.disablePictureInPicture = true;
        vid.setAttribute("muted", "");
        vid.setAttribute("playsinline", "");
        vid.preload = "auto";
        vid.poster = base + ".webp";
        vid.src = base + ".mp4";
        clip = vid;
      }
      dance.appendChild(clip);
    };

    const onHdFirstEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && desktop.matches) prepDance();
    };
    hd.addEventListener("pointerenter", onHdFirstEnter, { once: true });

    const seeded = (s: string) => {
      let h = 2166136261;
      for (const ch of s) h = Math.imul(h ^ (ch.codePointAt(0) ?? 0), 16777619);
      return () => {
        h = Math.imul(h ^ (h >>> 15), 2246822507);
        h = Math.imul(h ^ (h >>> 13), 3266489909);
        return ((h ^= h >>> 16) >>> 0) / 4294967296;
      };
    };

    const stemsAt = new WeakMap<HTMLLIElement, string>();
    const buildStems = () => {
      if (!desktop.matches) return false;
      let built = false;
      parents.forEach((li) => {
        const svg = li.querySelector<SVGSVGElement>(".hd-stems");
        const link = li.firstElementChild as HTMLElement | null;
        const sub = li.querySelector<HTMLElement>(".hd-sub");
        const rows = sub ? [...sub.querySelectorAll<HTMLAnchorElement>(".hd-sub-in a")] : [];
        if (!svg || !link || !sub || !rows.length) return;
        const ub = parseFloat(getComputedStyle(link, "::after").bottom) || 22;
        const sx = link.offsetLeft + link.offsetWidth / 2;
        const sy = link.offsetTop + link.offsetHeight - ub - 0.5;
        const firstLabel = rows[0].querySelector<HTMLElement>(".hd-sub-label");
        const tx = sub.offsetLeft + (firstLabel ? firstLabel.offsetLeft : 0);
        const ys = rows.map((a) => sub.offsetTop + a.offsetTop + a.offsetHeight / 2);
        const key = [sx, sy, tx, ...ys].map(Math.round).join();
        if (stemsAt.get(li) === key) return;
        stemsAt.set(li, key);
        const rnd = seeded((link.textContent || "").trim());
        const j = (n: number) => (rnd() * 2 - 1) * n;
        const P = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
        const B = ys.map((y) => {
          const dx = j(0.28);
          const l = Math.hypot(dx, 1);
          return { x: tx - 25 + j(3.5), y: y - 17 + j(2), dx: dx / l, dy: 1 / l };
        });
        const ahead = (b: (typeof B)[number], n: number) => P(b.x + b.dx * n, b.y + b.dy * n);
        const behind = (b: (typeof B)[number], n: number) => P(b.x - b.dx * n, b.y - b.dy * n);
        let trunk = `M${P(sx, sy)} C${P(sx + j(3), sy + 21 + j(5))} ${behind(B[0], 30 + j(6))} ${P(B[0].x, B[0].y)}`;
        const ds = B.map((b, i) => {
          if (i) trunk += ` C${ahead(B[i - 1], 20 + j(6))} ${behind(b, 20 + j(6))} ${P(b.x, b.y)}`;
          const ex = tx - 7 + j(1.5);
          const ey = ys[i] + j(1);
          return `${trunk} C${ahead(b, 9 + j(3.5))} ${P(ex - 11 + j(3.5), ey + j(2.5))} ${P(ex, ey)}`;
        });
        svg.innerHTML = ds.map((d) => `<path d="${d}" style="transition:none"/>`).join("");
        svg.querySelectorAll("path").forEach((p) => {
          const len = p.getTotalLength();
          p.style.strokeDasharray = `${len} ${len + 4}`;
          p.style.setProperty("--off", `${len + 2}px`);
          p.style.setProperty("--in", `${Math.round(len / 0.45)}ms`);
          p.style.setProperty("--out", `${Math.round(len / 1.3)}ms`);
        });
        built = true;
      });
      if (built) {
        void hd.offsetWidth;
        hd.querySelectorAll<SVGPathElement>(".hd-stems path").forEach((p) => {
          p.style.transition = "";
        });
      }
      return built;
    };

    if (document.fonts?.ready) {
      void document.fonts.ready.then(buildStems);
    }
    desktop.addEventListener("change", buildStems);

    const openMega = () => {
      if (!desktop.matches) return;
      window.clearTimeout(closeTimer);
      buildStems();
      hd.style.setProperty(
        "--mega-h",
        Math.max(...[...subs].map((s) => s.offsetHeight)) + "px",
      );
      hd.classList.add("mega");
      parents.forEach((p) => p.firstElementChild?.setAttribute("aria-expanded", "true"));
      prepDance();
      if (clip && "play" in clip && typeof clip.play === "function") {
        const p = clip.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
    };
    const closeMega = () => {
      window.clearTimeout(closeTimer);
      hd.classList.remove("mega");
      parents.forEach((p) => p.firstElementChild?.setAttribute("aria-expanded", "false"));
      if (clip && "pause" in clip && typeof clip.pause === "function") clip.pause();
    };

    const onToggleClick = () => {
      const open = hd.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) hd.classList.remove("is-hidden");
    };
    btn.addEventListener("click", onToggleClick);

    let touched = false;
    const hovers = (e: PointerEvent) => e.pointerType === "mouse" || e.pointerType === "pen";
    const cleanups: Array<() => void> = [];

    parents.forEach((p) => {
      const a = p.firstElementChild as HTMLElement | null;
      if (!a) return;
      const onPE = (e: PointerEvent) => {
        if (hovers(e)) openMega();
      };
      const onPD = (e: PointerEvent) => {
        touched = e.pointerType === "touch";
      };
      const onClick = (e: MouseEvent) => {
        if (!desktop.matches) return;
        if (a.tagName === "BUTTON") {
          if (touched && isOpen()) {
            closeMega();
            a.blur();
          } else {
            openMega();
          }
          return;
        }
        if (touched && !isOpen()) {
          e.preventDefault();
          openMega();
        }
      };
      p.addEventListener("pointerenter", onPE);
      a.addEventListener("pointerdown", onPD);
      a.addEventListener("click", onClick);
      cleanups.push(() => {
        p.removeEventListener("pointerenter", onPE);
        a.removeEventListener("pointerdown", onPD);
        a.removeEventListener("click", onClick);
      });
    });

    const onHdLeave = (e: PointerEvent) => {
      if (isOpen() && hovers(e)) {
        closeTimer = window.setTimeout(closeMega, 180);
      }
    };
    const onHdEnter = () => window.clearTimeout(closeTimer);
    const onFocusIn = (e: FocusEvent) => {
      hd.classList.remove("is-hidden");
      if ((e.target as Element | null)?.closest(".has-sub")) openMega();
    };
    const onFocusOut = (e: FocusEvent) => {
      const rel = e.relatedTarget as Element | null;
      if (!(rel && rel.closest && rel.closest(".has-sub"))) closeMega();
    };
    hd.addEventListener("pointerleave", onHdLeave);
    hd.addEventListener("pointerenter", onHdEnter);
    hd.addEventListener("focusin", onFocusIn);
    hd.addEventListener("focusout", onFocusOut);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (hd.classList.contains("open")) closeMenu(true);
      else if (isOpen()) {
        closeMega();
        if (hd.contains(document.activeElement) && document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
      }
    };
    const onDocClick = (e: MouseEvent) => {
      if (hd.contains(e.target as Node)) return;
      closeMenu(false);
      closeMega();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onDocClick);

    hd.querySelectorAll<HTMLAnchorElement>(".hd-nav a").forEach((a) => {
      const onNavClick = () => {
        if (!desktop.matches) closeMenu(false);
      };
      a.addEventListener("click", onNavClick);
      cleanups.push(() => a.removeEventListener("click", onNavClick));
    });

    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY;
      hd.classList.toggle("is-solid", y > 8);
      const busy = hd.classList.contains("open") || hd.matches(":focus-within") || isOpen();
      if (y > lastY + 4 && y > 140 && !busy) {
        hd.classList.add("is-hidden");
        closeMega();
      } else if (y < lastY - 4 || y <= 140) {
        hd.classList.remove("is-hidden");
      }
      if (Math.abs(y - lastY) > 4) lastY = y;
      setTone();
      ticking = false;
    };
    const queueScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(onScroll);
      }
    };
    window.addEventListener("scroll", queueScroll, { passive: true });
    window.addEventListener("resize", setTone, { passive: true });
    window.addEventListener("load", setTone);
    onScroll();

    return () => {
      window.clearTimeout(closeTimer);
      hd.removeEventListener("pointerenter", onHdFirstEnter);
      hd.removeEventListener("pointerleave", onHdLeave);
      hd.removeEventListener("pointerenter", onHdEnter);
      hd.removeEventListener("focusin", onFocusIn);
      hd.removeEventListener("focusout", onFocusOut);
      btn.removeEventListener("click", onToggleClick);
      desktop.removeEventListener("change", buildStems);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onDocClick);
      window.removeEventListener("scroll", queueScroll);
      window.removeEventListener("resize", setTone);
      window.removeEventListener("load", setTone);
      cleanups.forEach((fn) => fn());
      if (clip && clip.parentNode) clip.parentNode.removeChild(clip);
    };
  }, []);

  // 2. Hero Typewriter + Scroll-Scrubbed Panel Console + Spec Counters
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;
    const cleanups: Array<() => void> = [];

    const wait = (ms: number, live: () => boolean) =>
      new Promise<void>((done) => {
        let left = ms;
        let last = performance.now();
        const tick = (now: number) => {
          if (cancelled) {
            done();
            return;
          }
          if (live()) left -= now - last;
          last = now;
          if (left <= 0) done();
          else window.requestAnimationFrame(tick);
        };
        window.requestAnimationFrame(tick);
      });

    const seen = (el: Element) => {
      let on = true;
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(([e]) => {
          on = e.isIntersecting;
        });
        io.observe(el);
        cleanups.push(() => io.disconnect());
      }
      return () => on;
    };

    const box = root.querySelector(".hm-type");
    const word = box?.querySelector(".hm-type-word");
    if (box && word && !reduce) {
      const words = ["마인크래프트", "자바 서버", "파이썬", "Node.js", "디코 봇"];
      const live = seen(box);
      void (async () => {
        for (let i = 0; !cancelled; i = (i + 1) % words.length) {
          await wait(1800, live);
          if (cancelled) break;
          for (let s = words[i]; s.length && !cancelled; s = s.slice(0, -1)) {
            word.textContent = s.slice(0, -1);
            await wait(55, live);
          }
          await wait(300, live);
          if (cancelled) break;
          const next = words[(i + 1) % words.length];
          for (let n = 1; n <= next.length && !cancelled; n++) {
            word.textContent = next.slice(0, n);
            await wait(110, live);
          }
        }
      })();
    }

    const panel = root.querySelector<HTMLElement>(".hm-panel");
    const demo = root.querySelector<HTMLElement>(".hm-demo");
    if (panel && demo) {
      const stage = panel.querySelector<HTMLElement>(".hm-panel-in");
      const dtrack = panel.querySelector<HTMLElement>(".hm-demo-track");
      const fig = panel.querySelector<HTMLElement>(".hm-demo-fig");
      const wide = window.matchMedia("(min-width:961px) and (min-height:600px)");
      const pick = demo.querySelector<HTMLElement>(".hm-demo-pick");
      const con = demo.querySelector<HTMLElement>(".hm-demo-con");
      const mc = demo.querySelector<HTMLElement>(".hm-demo-mc");
      const go = demo.querySelector<HTMLElement>(".hm-demo-go");
      const log = demo.querySelector<HTMLElement>(".hm-con-log");
      if (stage && dtrack && fig && pick && con && mc && go && log) {
        const lines = [...log.querySelectorAll("p")];
        panel.classList.add("is-scrub");
        dtrack.classList.add("is-scrub");

        const span = (p: number, a: number, b: number) =>
          Math.min(1, Math.max(0, (p - a) / (b - a)));
        let last = "";
        const render = (p: number) => {
          const inCon = p >= 0.3;
          const n = inCon ? Math.ceil(span(p, 0.32, 0.8) * lines.length) : 0;
          const key = [
            p >= 0.08,
            p >= 0.18 && p < 0.22,
            p >= 0.22 && !inCon,
            inCon,
            n,
          ].join();
          if (key === last) return;
          last = key;
          mc.classList.toggle("is-picked", p >= 0.08);
          go.classList.toggle("is-pressed", p >= 0.18 && p < 0.22);
          go.classList.toggle("is-loading", p >= 0.22 && !inCon);
          if (pick.classList.contains("is-on") === inCon) {
            pick.classList.toggle("is-on", !inCon);
            con.classList.toggle("is-on", inCon);
            demo.classList.toggle("is-con", inCon);
          }
          lines.forEach((l, i) => l.classList.toggle("is-on", i < n));
          log.scrollTop = log.scrollHeight;
        };

        let queued = false;
        const update = () => {
          queued = false;
          const [track, inner] = wide.matches ? [panel, stage] : [dtrack, fig];
          const t = track.getBoundingClientRect();
          const r = inner.getBoundingClientRect();
          const tw =
            wide.matches && panel.classList.contains("has-tw")
              ? panel.querySelector<HTMLElement>(".hm-tw-track")
              : null;
          const room =
            t.height - r.height - (tw ? tw.offsetHeight - r.height : 0);
          render(room > 0 ? Math.min(1, Math.max(0, (r.top - t.top) / room)) : 1);
        };
        const queue = () => {
          if (!queued) {
            queued = true;
            window.requestAnimationFrame(update);
          }
        };
        window.addEventListener("scroll", queue, { passive: true });
        window.addEventListener("resize", queue);
        update();
        cleanups.push(() => {
          window.removeEventListener("scroll", queue);
          window.removeEventListener("resize", queue);
        });
      }
    }

    const counters = root.querySelectorAll<HTMLElement>(".hm-count");
    if (!reduce && "IntersectionObserver" in window && counters.length) {
      const fmt = (n: number) => n.toLocaleString("en-US");
      const io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (!e.isIntersecting) return;
            io.unobserve(e.target);
            const el = e.target as HTMLElement;
            const to = Number(el.dataset.to || 0);
            const ms = Number(el.dataset.ms || 1000);
            const t0 = performance.now();
            const step = (now: number) => {
              if (cancelled) return;
              const k = Math.min(1, (now - t0) / ms);
              el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - k, 3))));
              if (k < 1) window.requestAnimationFrame(step);
            };
            el.textContent = "0";
            window.requestAnimationFrame(step);
          }),
        { threshold: 0.5 },
      );
      counters.forEach((c) => io.observe(c));
      cleanups.push(() => io.disconnect());
    }

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
    };
  }, []);

  // 3. WebGL Tower Slam + Scroll-Scrubbed Video
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const track = root.querySelector<HTMLElement>(".hm-tw-track");
    const panel = track?.closest<HTMLElement>(".hm-panel");
    if (
      !track ||
      !panel ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const stick = track.querySelector<HTMLElement>(".hm-tw");
    const canvas = track.querySelector<HTMLCanvasElement>("canvas");
    if (!stick || !canvas) return;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext("webgl", {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        depth: false,
        stencil: false,
      });
    } catch {
      gl = null;
    }
    if (!gl) return;
    const glCtx = gl;

    const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D T;
uniform vec2 R;
uniform vec4 F;
uniform vec4 E;
uniform vec4 P;
uniform vec3 S;
uniform vec2 C;
vec2 uvOf(vec2 p) { return (p - F.xy) / F.zw; }
float tx(float u) { return (u - C.x) / C.y; }
float mask(vec2 uv) {
  float inside = step(C.x, uv.x) * step(uv.x, C.x + C.y) * step(0.0, uv.y) * step(uv.y, 1.0);
  return inside * texture2D(T, vec2(tx(uv.x), 0.5 + clamp(uv.y, 0.002, 0.998) * 0.5)).r;
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, R.y - gl_FragCoord.y);
  vec2 uv = uvOf(p);
  vec3 c = texture2D(T, vec2(tx(uv.x), clamp(uv.y, 0.002, 0.998) * 0.5)).rgb;
  float d = dot(p - E.xy, E.zw);
  float inP = clamp(d / P.z + 0.5, 0.0, 1.0);
  float m = mask(uv) * P.x;
  float b = 0.0;
  if (inP < 1.0 && P.x > 0.0) {
    vec2 q = uvOf(p - S.xy), o = S.z / F.zw, h = o * 0.5;
    b = mask(q) * 0.2
      + (mask(q + vec2(h.x, 0.0)) + mask(q - vec2(h.x, 0.0)) + mask(q + vec2(0.0, h.y)) + mask(q - vec2(0.0, h.y))) * 0.1
      + (mask(q + vec2(o.x, 0.0)) + mask(q - vec2(o.x, 0.0)) + mask(q + vec2(0.0, o.y)) + mask(q - vec2(0.0, o.y))
       + mask(q + o * 0.7071) + mask(q - o * 0.7071) + mask(q + vec2(o.x, -o.y) * 0.7071) + mask(q + vec2(-o.x, o.y) * 0.7071)) * 0.05;
  }
  float sh = 1.0 - (1.0 - P.y * 0.4 * exp(-max(-d, 0.0) / P.w)) * (1.0 - 0.45 * P.x * b);
  float ao = m + sh * (1.0 - m);
  gl_FragColor = vec4(c * inP + c * m * (1.0 - inP), inP + ao * (1.0 - inP));
}`;

    const compileShader = (type: number, src: string) => {
      const s = glCtx.createShader(type);
      if (!s) return null;
      glCtx.shaderSource(s, src);
      glCtx.compileShader(s);
      return s;
    };
    const prog = glCtx.createProgram();
    const vs = compileShader(
      glCtx.VERTEX_SHADER,
      "attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}",
    );
    const fs = compileShader(glCtx.FRAGMENT_SHADER, FS);
    if (!prog || !vs || !fs) return;
    glCtx.attachShader(prog, vs);
    glCtx.attachShader(prog, fs);
    glCtx.linkProgram(prog);
    if (!glCtx.getProgramParameter(prog, glCtx.LINK_STATUS)) return;
    glCtx.useProgram(prog);
    glCtx.bindBuffer(glCtx.ARRAY_BUFFER, glCtx.createBuffer());
    glCtx.bufferData(
      glCtx.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      glCtx.STATIC_DRAW,
    );
    const aPos = glCtx.getAttribLocation(prog, "a");
    glCtx.enableVertexAttribArray(aPos);
    glCtx.vertexAttribPointer(aPos, 2, glCtx.FLOAT, false, 0, 0);

    const U: Record<string, WebGLUniformLocation | null> = {};
    ["T", "R", "F", "E", "P", "S", "C"].forEach((n) => {
      U[n] = glCtx.getUniformLocation(prog, n);
    });
    glCtx.uniform1i(U.T, 0);
    glCtx.uniform2f(U.C, 0, 1);

    const tex = glCtx.createTexture();
    glCtx.bindTexture(glCtx.TEXTURE_2D, tex);
    [
      [glCtx.TEXTURE_WRAP_S, glCtx.CLAMP_TO_EDGE],
      [glCtx.TEXTURE_WRAP_T, glCtx.CLAMP_TO_EDGE],
      [glCtx.TEXTURE_MIN_FILTER, glCtx.LINEAR],
      [glCtx.TEXTURE_MAG_FILTER, glCtx.LINEAR],
    ].forEach(([k, v]) => glCtx.texParameteri(glCtx.TEXTURE_2D, k, v));

    panel.classList.add("has-tw");

    const FW = 16;
    const FH = 9;
    const TOWER = { x0: 0.131, x1: 0.481, cx: 0.306, top0: 0.174 };
    const MODES = {
      v: { edge: 0.67, deg: 14, focusAt: 0.63, fullFx: 0.42, rise: 0 },
      h: { edge: 0.6, deg: 8, rise: 0.06, fullFx: TOWER.cx, focusAt: 0.5 },
    };
    const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const modeNow = (): "h" | "v" =>
      window.innerWidth / window.innerHeight < 0.9 ? "h" : "v";
    const PHONE_U = [0, 1200 / 1920];

    type Rect = { x: number; y: number; w: number; h: number };
    type Geom = {
      W: number;
      H: number;
      k: number;
      mode: "h" | "v";
      lean: number;
      e: number[];
      n: number[];
      half: Rect;
      full: Rect;
      away: number;
      blur: number;
      fall: number;
      sh: number[];
    };

    let file: "phone" | "hq" | "desk" | null = null;
    let G: Geom | null = null;

    const phoneFits = () => {
      if (!G) return false;
      const { W, mode, half, full } = G;
      const u0 = Math.min(-half.x / half.w, -full.x / full.w);
      const u1 = Math.max((W - half.x) / half.w, (W - full.x) / full.w);
      return mode === "h" && u0 >= PHONE_U[0] && u1 <= PHONE_U[0] + PHONE_U[1];
    };
    const fileNow = (): "phone" | "hq" | "desk" => {
      if (window.innerWidth < 600 && window.innerWidth < window.innerHeight && phoneFits()) {
        return "phone";
      }
      let k = Math.min(window.devicePixelRatio || 1, 1.5);
      if (window.innerWidth * k > 2400) k = 2400 / window.innerWidth;
      const drawn =
        Math.max((window.innerWidth * k) / FW, (window.innerHeight * k) / FH) * FW;
      return window.innerWidth >= window.innerHeight && drawn > 1700 ? "hq" : "desk";
    };

    const lines = track.querySelectorAll<HTMLElement>(".hm-tw-line > span");
    const layout = () => {
      const cw = stick.clientWidth;
      const ch = stick.clientHeight;
      let k = Math.min(window.devicePixelRatio || 1, window.innerWidth < 600 ? 2 : 1.5);
      if (cw * k > 2400) k = 2400 / cw;
      const W = Math.max(1, Math.round(cw * k));
      const H = Math.max(1, Math.round(ch * k));
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      const mode = modeNow();
      const M = MODES[mode];
      const rad = (M.deg * Math.PI) / 180;
      const tan = Math.tan(rad);
      const sc = Math.max(W / FW, H / FH);
      const full: Rect = {
        x: 0,
        y: 0,
        w: FW * sc,
        h: FH * sc,
      };
      full.x = clamp(W / 2 - M.fullFx * full.w, W - full.w, 0);
      full.y = (H - full.h) * (mode === "v" ? 0.15 : 0.5);
      let half: Rect;
      let lean: number;
      let e: number[];
      let n: number[];
      let box: { l: number; t: number; b: number; w: number };

      if (mode === "v") {
        lean = (H / 2) * tan;
        e = [W + lean + 8, M.edge * W, -lean - 8];
        n = [Math.cos(rad), Math.sin(rad)];
        half = {
          ...full,
          x: clamp(M.focusAt * W - TOWER.cx * full.w, W - full.w, M.edge * W - lean),
        };
        const l = Math.max(24, Math.min((cw - 1240) / 2 + 20, cw * 0.08));
        box = { l, t: 0, b: ch, w: (half.x + TOWER.x0 * half.w) / k - 32 - l };
      } else {
        lean = (W / 2) * tan;
        e = [H + lean + 8, M.edge * H, -lean - 8];
        n = [Math.sin(rad), Math.cos(rad)];
        const hh = Math.max(
          (H - e[1] + M.rise * H) / (1 - TOWER.top0),
          (W * FH) / FW,
          H - (e[1] - lean),
        );
        half = { h: hh, w: (hh * FW) / FH, y: H - hh, x: 0 };
        half.x = clamp(W / 2 - TOWER.cx * half.w, W - half.w, 0);
        const l = Math.max(20, cw * 0.06);
        box = {
          l,
          t: Math.min(96, ch * 0.11),
          b: half.y / k - 18,
          w: cw - 2 * l,
        };
      }
      const u = Math.min(W, H) / 1080;
      const away = Math.max(
        e[0] - e[1],
        mode === "v"
          ? W - (half.x + TOWER.x0 * half.w) + 80 * u
          : H - half.y + 80 * u,
      );
      G = {
        W,
        H,
        k,
        mode,
        lean,
        e,
        n,
        half,
        full,
        away,
        blur: 48 * u,
        fall: 18 * u,
        sh: [-16 * u, 10 * u, 28 * u],
      };
      track.dataset.mode = mode;
      const st = track.style;
      st.setProperty("--tw-l", box.l.toFixed(1));
      st.setProperty("--tw-t", box.t.toFixed(1));
      st.setProperty("--tw-b", box.b.toFixed(1));
      st.setProperty("--tw-w", box.w.toFixed(1));
      st.setProperty("--tw-fs", "100");
      let wide = 0;
      lines.forEach((s) => {
        wide = Math.max(wide, s.offsetWidth);
      });
      const fs = Math.max(
        24,
        Math.min(wide ? (100 * box.w) / wide : box.w / 4.4, (box.b - box.t) / 1.8, 160),
      );
      st.setProperty("--tw-fs", fs.toFixed(1));
    };

    const fit = (r: Rect, lim: number): Rect => {
      if (!G) return r;
      const { W, H } = G;
      if (G.mode === "v") {
        if (r.x <= lim) return r;
        const w = r.x + r.w - lim;
        const s = w / r.w;
        return { x: lim, y: H / 2 - (H / 2 - r.y) * s, w, h: r.h * s };
      }
      if (r.y <= lim) return r;
      const h = r.y + r.h - lim;
      const s = h / r.h;
      return { x: W / 2 - (W / 2 - r.x) * s, y: lim, w: r.w * s, h };
    };

    const SLAM = 150;
    const ease = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
    let phi = 0;
    let from = 0;
    let to = 0;
    let t0 = 0;
    let dur = 1;
    let want = 0;
    let lastE: number | null = null;
    let disposed = false;

    const FPS = 30;
    const LAST = 89;
    const HOLD = 30 / FPS;
    const END = LAST / FPS;
    let video: HTMLVideoElement | null = null;
    let still: HTMLImageElement | null = null;
    let src: HTMLVideoElement | HTMLImageElement | null = null;
    let ready = false;
    let vt = 0;
    let shown = 0;
    let lastNow = 0;
    let seekIdx = -1;
    let onIdx = -1;
    const idxOf = (t: number) => clamp(Math.round(t * FPS), 0, LAST);
    const HOLD_IDX = idxOf(HOLD);

    let crop = [0, 1];
    let ups = 0;
    let checkedAt = -1;
    let liveOk = false;
    let keptIdx = -1;
    const kept = glCtx.createTexture();
    glCtx.bindTexture(glCtx.TEXTURE_2D, kept);
    [
      [glCtx.TEXTURE_WRAP_S, glCtx.CLAMP_TO_EDGE],
      [glCtx.TEXTURE_WRAP_T, glCtx.CLAMP_TO_EDGE],
      [glCtx.TEXTURE_MIN_FILTER, glCtx.LINEAR],
      [glCtx.TEXTURE_MAG_FILTER, glCtx.LINEAR],
    ].forEach(([k, v]) => glCtx.texParameteri(glCtx.TEXTURE_2D, k, v));

    const upload = () => {
      if (!src) return;
      glCtx.bindTexture(glCtx.TEXTURE_2D, tex);
      glCtx.pixelStorei(glCtx.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      glCtx.texImage2D(glCtx.TEXTURE_2D, 0, glCtx.RGBA, glCtx.RGBA, glCtx.UNSIGNED_BYTE, src);
      ups++;
    };

    const fb = glCtx.createFramebuffer();
    const checkLive = () => {
      if (checkedAt === ups) return liveOk;
      checkedAt = ups;
      if (!video || src !== video) return (liveOk = true);
      if (onIdx > HOLD_IDX) return (liveOk = false);
      const w = video.videoWidth;
      const h = video.videoHeight;
      glCtx.bindFramebuffer(glCtx.FRAMEBUFFER, fb);
      glCtx.framebufferTexture2D(
        glCtx.FRAMEBUFFER,
        glCtx.COLOR_ATTACHMENT0,
        glCtx.TEXTURE_2D,
        tex,
        0,
      );
      liveOk = true;
      if (w && h && glCtx.checkFramebufferStatus(glCtx.FRAMEBUFFER) === glCtx.FRAMEBUFFER_COMPLETE) {
        const x0 = Math.max(0, Math.floor(((TOWER.x0 - crop[0]) / crop[1]) * w));
        const n = Math.max(
          1,
          Math.min(w, Math.ceil(((TOWER.x1 - crop[0]) / crop[1]) * w)) - x0,
        );
        const px = new Uint8Array(n * 4);
        glCtx.readPixels(x0, Math.floor(h * 0.8), n, 1, glCtx.RGBA, glCtx.UNSIGNED_BYTE, px);
        liveOk = false;
        for (let i = 0; i < px.length; i += 4) {
          if (px[i] > 128) {
            liveOk = true;
            break;
          }
        }
        if (liveOk && onIdx > keptIdx) {
          glCtx.bindTexture(glCtx.TEXTURE_2D, kept);
          glCtx.copyTexImage2D(glCtx.TEXTURE_2D, 0, glCtx.RGBA, 0, 0, w, h, 0);
          keptIdx = onIdx;
        }
      }
      glCtx.bindFramebuffer(glCtx.FRAMEBUFFER, null);
      return liveOk;
    };

    let raf = 0;
    const kick = () => {
      if (!raf && !disposed) raf = window.requestAnimationFrame(frame);
    };
    const go = (n: number) => {
      want = n;
      if (!ready || n === to) return;
      from = phi;
      to = n;
      t0 = performance.now();
      dur = SLAM * Math.max(1, Math.abs(to - from));
      kick();
    };
    const activateSource = (el: HTMLVideoElement | HTMLImageElement) => {
      src = el;
      ready = true;
      keptIdx = -1;
      checkedAt = -1;
      crop = file === "phone" ? PHONE_U : [0, 1];
      glCtx.uniform2f(U.C, crop[0], crop[1]);
      upload();
      onIdx = seekIdx = el === video ? 0 : -1;
      go(want);
      kick();
    };
    const loadStill = () => {
      if (still || !file) return;
      still = new Image();
      still.onload = () => {
        if (!ready && still) activateSource(still);
      };
      const base = track.dataset[file === "hq" ? "desk" : file];
      if (base) still.src = base + ".webp";
    };
    const pump = () => {
      if (!video || src !== video || video.seeking) return;
      const i = idxOf(shown);
      if (i !== seekIdx) {
        seekIdx = i;
        video.currentTime = (i + 0.3) / FPS;
      }
    };

    let loads = 0;
    const load = () => {
      layout();
      file = fileNow();
      const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      if (conn?.saveData) {
        loadStill();
        return;
      }
      const n = ++loads;
      const timer = window.setTimeout(() => {
        if (!ready && n === loads) loadStill();
      }, 8000);
      const base = track.dataset[file];
      if (!base) {
        loadStill();
        return;
      }
      fetch(base + ".mp4")
        .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
        .then((blob) => {
          if (n !== loads || disposed) return;
          const v = (video = document.createElement("video"));
          v.className = "hm-tw-vid";
          v.muted = true;
          v.defaultMuted = true;
          v.playsInline = true;
          v.setAttribute("muted", "");
          v.setAttribute("playsinline", "");
          v.setAttribute("aria-hidden", "true");
          v.disablePictureInPicture = true;
          v.preload = "auto";
          v.addEventListener(
            "loadeddata",
            () => {
              window.clearTimeout(timer);
              if (video === v && (!ready || (src === still && phi === 0))) activateSource(v);
            },
            { once: true },
          );
          v.addEventListener(
            "loadedmetadata",
            () => {
              const p = v.play();
              if (p?.then) {
                p.then(
                  () => {
                    v.pause();
                    if (video === v) {
                      seekIdx = -1;
                      pump();
                    }
                  },
                  () => {},
                );
              }
            },
            { once: true },
          );
          v.addEventListener("seeked", () => {
            if (src !== v) return;
            upload();
            onIdx = seekIdx;
            pump();
            kick();
          });
          v.addEventListener("error", () => {
            if (video === v) loadStill();
          });
          v.src = URL.createObjectURL(blob);
          stick.appendChild(v);
        })
        .catch(() => {
          if (n === loads) loadStill();
        });
    };

    const scrub = (now: number) => {
      const dt = lastNow ? Math.min(0.1, (now - lastNow) / 1000) : 1 / 60;
      lastNow = now;
      const cap = phi < 2 || want < 2;
      const target = cap ? Math.min(vt, HOLD) : vt;
      if (cap && shown > HOLD) shown = HOLD;
      shown += (target - shown) * (1 - Math.exp(-dt / 0.085));
      if (Math.abs(target - shown) < 0.2 / FPS) shown = target;
      if (!video || src !== video) return false;
      if (!video.paused) video.pause();
      pump();
      return shown !== target || video.seeking || idxOf(shown) !== onIdx;
    };

    const draw = () => {
      if (!G) return;
      const { W, H } = G;
      glCtx.viewport(0, 0, W, H);
      glCtx.clearColor(0, 0, 0, 0);
      glCtx.clear(glCtx.COLOR_BUFFER_BIT);
      if (phi <= 0.0005 || !ready) {
        lastE = null;
        return;
      }
      let e: number;
      let r: Rect;
      let pop: number;
      if (phi <= 1 && to === 0 && from >= 1) {
        const s = (1 - phi) * G.away;
        e = G.e[1] + s;
        pop = 1;
        r =
          G.mode === "v"
            ? { ...G.half, x: G.half.x + s }
            : { ...G.half, y: G.half.y + s };
      } else if (phi <= 1) {
        e = lerp(G.e[0], G.e[1], phi);
        r = G.half;
        const t = clamp((phi - 0.85) / 0.15, 0, 1);
        pop = t * t * (3 - 2 * t);
      } else {
        const q = phi - 1;
        const a = G.half;
        const b = G.full;
        e = lerp(G.e[1], G.e[2], q);
        pop = 1;
        r = fit(
          {
            x: lerp(a.x, b.x, q),
            y: lerp(a.y, b.y, q),
            w: lerp(a.w, b.w, q),
            h: lerp(a.h, b.h, q),
          },
          Math.max(e - G.lean, 0),
        );
      }
      const soft =
        phi === to || lastE === null
          ? 1
          : clamp(Math.abs(e - lastE) * 0.5, 1, G.blur);
      lastE = phi === to ? null : e;
      const c = G.mode === "v" ? [e, H / 2] : [W / 2, e];
      glCtx.uniform2f(U.R, W, H);
      glCtx.uniform4f(U.F, r.x, r.y, r.w, r.h);
      glCtx.uniform4f(U.E, c[0], c[1], G.n[0], G.n[1]);
      glCtx.uniform4f(U.P, pop, phi > 0 ? 1 : 0, soft, G.fall);
      glCtx.uniform3f(U.S, G.sh[0], G.sh[1], G.sh[2]);
      glCtx.bindTexture(
        glCtx.TEXTURE_2D,
        phi < 2 && !checkLive() && keptIdx >= 0 ? kept : tex,
      );
      glCtx.drawArrays(glCtx.TRIANGLES, 0, 3);
    };

    const frame = (now: number) => {
      raf = 0;
      if (disposed) return;
      if (!G) layout();
      if (phi !== to) {
        const x = clamp((now - t0) / dur, 0, 1);
        phi = x >= 1 ? to : from + (to - from) * ease(x);
      }
      const busy = scrub(now);
      track.classList.toggle("is-full", phi > 1.6);
      track.style.setProperty(
        "--tw-c",
        (phi >= 1 ? 1 : clamp(phi * 1.6, 0, 1)).toFixed(3),
      );
      draw();
      if (phi !== to || busy) kick();
      else lastNow = 0;
    };

    const A = 0.06;
    const B = 0.68;
    const seg = (h: number, a: number, b: number) => clamp((h - a) / (b - a), 0, 1);
    const out3 = (x: number) => 1 - Math.pow(1 - x, 3);
    const onScroll = () => {
      const r = track.getBoundingClientRect();
      const room = r.height - stick.offsetHeight;
      const f = clamp(-r.top / room, 0, 1);
      const h = seg(f, A, B);
      vt = f < B ? h * HOLD : HOLD + (END - HOLD) * seg(f, B, 1);
      const st = track.style;
      st.setProperty("--a1", out3(seg(h, 0, 0.12)).toFixed(3));
      st.setProperty("--a2", out3(seg(h, 0.1, 0.24)).toFixed(3));
      go(f < A ? 0 : f < B ? 1 : 2);
      kick();
    };

    let queued = false;
    const queueScroll = () => {
      if (!queued) {
        queued = true;
        window.requestAnimationFrame(() => {
          queued = false;
          onScroll();
        });
      }
    };
    const onResize = () => {
      layout();
      const next = file && fileNow();
      if (
        file &&
        next &&
        next !== file &&
        ((file === "phone" && next !== "phone") ||
          (!(file === "hq" && next === "desk") && phi === 0 && to === 0))
      ) {
        if (video) {
          URL.revokeObjectURL(video.src);
          video.remove();
          video = null;
        }
        seekIdx = onIdx = -1;
        still = null;
        src = null;
        ready = false;
        load();
      }
      onScroll();
      kick();
    };

    window.addEventListener("scroll", queueScroll, { passive: true });
    window.addEventListener("resize", onResize);
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        layout();
        kick();
      });
    }
    onScroll();

    const afterLoad = (fn: () => void) =>
      document.readyState === "complete"
        ? fn()
        : window.addEventListener("load", fn, { once: true });
    let started = false;
    const maybeLoad = () => {
      if (started || panel.getBoundingClientRect().top > window.innerHeight * 0.75) {
        return;
      }
      started = true;
      window.removeEventListener("scroll", maybeLoad);
      afterLoad(load);
    };
    window.addEventListener("scroll", maybeLoad, { passive: true });
    maybeLoad();

    return () => {
      disposed = true;
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queueScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", maybeLoad);
      if (video) {
        URL.revokeObjectURL(video.src);
        video.remove();
      }
    };
  }, []);

  return (
    <div ref={rootRef} className="wh-root">
      <a className="skip-link" href="#wh-main">
        본문으로 건너뛰기
      </a>

      <header className="hd" id="masthead">
        <div className="hd-mega" aria-hidden="true" />
        <div className="hd-in">
          <Link className="hd-logo" href="/weirdhost" rel="home" aria-label="Weirdhost 홈">
            <svg viewBox="12.8 31.5 162.4 126" width="40" height="31" aria-hidden="true" focusable="false">
              <g transform="matrix(1.3333333,0,0,-1.3333333,0,188.976)">
                <path transform="translate(79.1181,65.0715)" d="m 0,0 -24.675,-38.207 c -2.843,-4.402 -9.335,-4.24 -11.956,0.297 l -31.071,53.79 c -3.932,6.824 -1.272,13.129 7.986,13.003 l 42.526,0.126 z" />
                <path transform="translate(121.4972,118.0736)" d="m 0,0 -55.837,-0.005 c -7.173,-0.001 -11.667,-7.754 -8.102,-13.978 l 28.848,-48.615 c 3.333,-5.82 10.775,-6.092 14.258,-0.361 L 8.378,-14.893 C 12.348,-8.36 7.644,0.001 0,0" />
              </g>
            </svg>
          </Link>

          <nav className="hd-nav" aria-label="주 메뉴">
            <ul className="hd-menu" id="hd-menu">
              <li className="hd-item current">
                <Link href="/weirdhost" aria-current="page">
                  무료 서버
                </Link>
              </li>
              <li className="hd-item has-sub">
                <a href={`${WH_ORIGIN}/home/`} aria-haspopup="true" aria-expanded="false">
                  유료 서버
                  <svg className="hd-arrow" viewBox="0 0 10 6" width="10" height="6" aria-hidden="true">
                    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </a>
                <svg className="hd-stems" aria-hidden="true" focusable="false" />
                <div className="hd-sub">
                  <ul className="hd-sub-in">
                    <li>
                      <a href={`${WH_ORIGIN}/home/`}>
                        <span className="hd-sub-label">유료 서버 한눈에 보기</span>
                        <span className="hd-sub-note">무료와 비교 / 요금제 고르기</span>
                      </a>
                    </li>
                    <li>
                      <a href={`${WH_ORIGIN}/plus-paper/`}>
                        <span className="hd-sub-label">자바 서버</span>
                        <span className="hd-sub-note">Paper / Forge / Fabric</span>
                      </a>
                    </li>
                    <li>
                      <a href={`${WH_ORIGIN}/max-plan/`}>
                        <span className="hd-sub-label">MAX</span>
                        <span className="hd-sub-note">여러 서버를 한 요금제로</span>
                      </a>
                    </li>
                    <li>
                      <a href={`${WH_ORIGIN}/elite-plan/`}>
                        <span className="hd-sub-label">Elite</span>
                        <span className="hd-sub-note">최상위 성능</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="hd-item">
                <a href={`${WH_ORIGIN}/apps/`}>봇/앱 호스팅</a>
              </li>
              <li className="hd-item">
                <a href={`${WH_ORIGIN}/shelf/`}>GPU 서버 대여</a>
              </li>
              <li className="hd-item has-sub">
                <button type="button" className="hd-parent" aria-expanded="false">
                  서비스
                  <svg className="hd-arrow" viewBox="0 0 10 6" width="10" height="6" aria-hidden="true">
                    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
                <svg className="hd-stems" aria-hidden="true" focusable="false" />
                <div className="hd-sub">
                  <ul className="hd-sub-in">
                    <li>
                      <a href={`${WH_ORIGIN}/hyomi-cli/`}>
                        <span className="hd-sub-label">효미 CLI</span>
                        <span className="hd-sub-note">말로 하는 서버 관리</span>
                      </a>
                    </li>
                    <li>
                      <a href={`${WH_ORIGIN}/sendwich/`}>
                        <span className="hd-sub-label">센드위치</span>
                        <span className="hd-sub-note">0원 휴대폰 인증</span>
                      </a>
                    </li>
                    <li>
                      <a href={`${WH_ORIGIN}/shelf/`}>
                        <span className="hd-sub-label">Shelf</span>
                        <span className="hd-sub-note">GPU 서버 대여</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="hd-item">
                <a href={`${WH_ORIGIN}/plans/`}>요금제 비교</a>
              </li>
              <li className="hd-item">
                <a href="https://docs.weirdhost.xyz/" target="_blank" rel="noopener">
                  도움말
                  <svg className="fa hd-ext" fill="currentColor" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                    <path d="M432,320H400a16,16,0,0,0-16,16V448H64V128H208a16,16,0,0,0,16-16V80a16,16,0,0,0-16-16H48A48,48,0,0,0,0,112V464a48,48,0,0,0,48,48H400a48,48,0,0,0,48-48V336A16,16,0,0,0,432,320ZM488,0h-128c-21.37,0-32.05,25.91-17,41l35.73,35.73L135,320.37a24,24,0,0,0,0,34L157.67,377a24,24,0,0,0,34,0L435.28,133.32,471,169c15,15,41,4.5,41-17V24A24,24,0,0,0,488,0Z" />
                  </svg>
                  <span className="hd-sr">(새 창)</span>
                </a>
              </li>
            </ul>
          </nav>

          <div
            className="hd-dance"
            aria-hidden="true"
            data-clips="roof-1 roof-2 roof-3 roof-4 roof-5 grove-1 grove-2 grove-3 grove-4"
          />

          <a className="hd-btn" href={`${WH_ORIGIN}/where-to/`}>
            로그인
          </a>
          <button
            className="hd-toggle"
            type="button"
            aria-controls="hd-menu"
            aria-expanded="false"
          >
            <span className="hd-sr">메뉴</span>
            <svg viewBox="0 0 20 14" width="20" height="14" aria-hidden="true">
              <rect y="0" width="20" height="2" rx="1" />
              <rect y="6" width="20" height="2" rx="1" />
              <rect y="12" width="20" height="2" rx="1" />
            </svg>
          </button>
        </div>
      </header>

      <main id="wh-main">
        <div className="hm">
          {/* 1. Hero */}
          <section className="hm-hero">
            <div className="hm-in hm-hero-in">
              <div className="hm-hero-copy">
                <h1 className="hm-h1">
                  <span className="hm-type">
                    무료 <span className="hm-type-word">마인크래프트</span>
                  </span>{" "}
                  <span className="hm-h1-2">호스팅</span>
                </h1>
                <p className="hm-hero-sub">4GB 램, 15GB 스토리지 서버</p>
                <a className="hm-btn hm-btn--light" href="https://hub.weirdhost.xyz/">
                  계정 만들기
                  <svg className="fa lu" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </a>
              </div>
              <div className="hm-hero-art">
                <img
                  className="hm-logo"
                  src="/sites/weirdhost/img/Untitled-design-4.png"
                  srcSet="/sites/weirdhost/img/Untitled-design-4-300x300.png 300w, /sites/weirdhost/img/Untitled-design-4.png 500w"
                  sizes="(max-width: 767px) 220px, 500px"
                  width={500}
                  height={500}
                  alt=""
                  fetchPriority="high"
                />
              </div>
            </div>
          </section>

          {/* 2. Panel + Scroll-Scrubbed Console + Tower Slam */}
          <section className="hm-panel has-tw is-scrub" id="hm-panel">
            <div className="hm-in hm-panel-in">
              <div className="hm-panel-copy">
                <h2 className="hm-h2">
                  독자적 서버 관리
                  <br />
                  패널 보유!
                </h2>
                <ul className="hm-list">
                  <li>
                    <span className="hm-list-ic">
                      <svg className="fa lu" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="7" height="9" x="3" y="3" rx="1" />
                        <rect width="7" height="5" x="14" y="3" rx="1" />
                        <rect width="7" height="9" x="14" y="12" rx="1" />
                        <rect width="7" height="5" x="3" y="16" rx="1" />
                      </svg>
                    </span>
                    <span>초간단 서버 대시보드</span>
                  </li>
                  <li>
                    <span className="hm-list-ic">
                      <svg className="fa lu" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2v10" />
                        <path d="M18.4 6.6a9 9 0 1 1-12.77.04" />
                      </svg>
                    </span>
                    <span>원클릭 서버 시작</span>
                  </li>
                  <li>
                    <span className="hm-list-ic">
                      <svg className="fa lu" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
                      </svg>
                    </span>
                    <span>웹 파일 브라우저</span>
                  </li>
                  <li>
                    <span className="hm-list-ic">
                      <svg className="fa lu" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                        <path d="M2 12h20" />
                      </svg>
                    </span>
                    <span>서브도메인 지원</span>
                  </li>
                </ul>
              </div>

              <div className="hm-demo-track is-scrub">
                <figure className="hm-demo-fig">
                  <div className="hm-demo" aria-hidden="true">
                    <div className="hm-demo-bar hm-demo-bar--pick">
                      <span className="hm-demo-title">
                        <img
                          src="/sites/weirdhost/img/Untitled-design-4-300x300.png"
                          width={22}
                          height={22}
                          alt=""
                        />
                        무료 서버 받기
                      </span>
                    </div>
                    <div className="hm-demo-bar hm-demo-bar--srv">
                      <span className="hm-demo-title">
                        <img
                          src="/sites/weirdhost/img/Untitled-design-4-300x300.png"
                          width={22}
                          height={22}
                          alt=""
                        />
                        <span>
                          나의 무료 서버<small>Paper 1.20.4</small>
                        </span>
                      </span>
                    </div>

                    <div className="hm-demo-screen">
                      <div className="hm-demo-scr hm-demo-pick is-on">
                        <strong className="hm-demo-h">어떤 서버를 만들까요?</strong>
                        <div className="hm-demo-types">
                          <div className="hm-demo-type hm-demo-mc">
                            <img
                              src="/sites/weirdhost/img/free-type-minecraft-288.webp"
                              width={288}
                              height={311}
                              alt=""
                            />
                            <b>마인크래프트</b>
                            <small>친구들과 같이 하는 자바 에디션 서버</small>
                            <i>
                              <svg viewBox="0 0 20 20">
                                <path d="M4 10.5l4 4 8-9" />
                              </svg>
                            </i>
                          </div>
                          <div className="hm-demo-type">
                            <img
                              src="/sites/weirdhost/img/free-type-code-288.webp"
                              width={288}
                              height={288}
                              alt=""
                            />
                            <b>파이썬 / Node.js</b>
                            <small>디코 봇이나 작은 웹 앱</small>
                            <i>
                              <svg viewBox="0 0 20 20">
                                <path d="M4 10.5l4 4 8-9" />
                              </svg>
                            </i>
                          </div>
                        </div>
                        <span className="hm-demo-btn hm-demo-go">
                          <span>무료로 서버 받기</span>
                          <span className="hm-demo-spin" />
                        </span>
                      </div>

                      <div className="hm-demo-scr hm-demo-con">
                        <div className="hm-con-log">
                          <p>
                            <span className="hm-con-pre">서버@콘솔~ </span>서버는 현재 starting...
                          </p>
                          <p>
                            <span className="hm-con-pre">서버@콘솔~ </span>java -Xms128M -Xmx4096M -jar server.jar
                          </p>
                          <p>[14:31:06 INFO]: Starting minecraft server version 1.20.4</p>
                          <p>[14:31:06 INFO]: This server is running Paper version 1.20.4-497 (MC: 1.20.4)</p>
                          <p>[14:31:07 INFO]: Starting Minecraft server on 0.0.0.0:25565</p>
                          <p>[14:31:08 INFO]: Preparing level &quot;world&quot;</p>
                          <p>[14:31:11 INFO]: Done (4.873s)! For help, type &quot;help&quot;</p>
                          <p>
                            <span className="hm-con-pre">서버@콘솔~ </span>서버는 현재 running...
                          </p>
                          <p>[14:31:11 INFO]: Timings Reset</p>
                        </div>
                        <div className="hm-con-input">
                          <span>&gt;</span>커맨드를 입력하세요
                        </div>
                      </div>
                    </div>
                  </div>
                  <figcaption className="hd-sr">
                    패널에서 마인크래프트를 고르고 &apos;무료로 서버 받기&apos;를 누르면 바로 서버가 만들어지고, 콘솔에서 서버가 켜지는 과정을 볼 수 있어요.
                  </figcaption>
                </figure>
              </div>
            </div>

            <div
              className="hm-tw-track"
              aria-hidden="true"
              data-hq="/sites/weirdhost/img/tower/tower-hq"
              data-desk="/sites/weirdhost/img/tower/tower-desk"
              data-phone="/sites/weirdhost/img/tower/tower-phone"
            >
              <div className="hm-tw">
                <div className="hm-tw-copy">
                  <div className="hm-tw-lines">
                    <span className="hm-tw-line hm-tw-l1">
                      <span>복잡한 설정 없이</span>
                    </span>
                    <span className="hm-tw-line hm-tw-l2">
                      <span>서버 시작</span>
                    </span>
                  </div>
                </div>
                <canvas className="hm-tw-cv" />
              </div>
            </div>
          </section>

          <div className="hm-fade hm-fade--to-light" aria-hidden="true" />

          {/* 3. 왜 무료인가요? */}
          <section className="hm-why on-light">
            <div className="hm-in hm-why-in">
              <div className="hm-why-a">
                <img
                  className="hm-skins"
                  src="/sites/weirdhost/img/Untitled-design-5-1024x576.png"
                  srcSet="/sites/weirdhost/img/Untitled-design-5-768x432.png 768w, /sites/weirdhost/img/Untitled-design-5-1024x576.png 1024w"
                  sizes="(max-width: 767px) 300px, 460px"
                  width={1024}
                  height={576}
                  alt="위어드호스트 무료 서버에서 함께 노는 마인크래프트 스킨들"
                  loading="lazy"
                  decoding="async"
                />
                <figure className="hm-quote">
                  <blockquote>
                    &quot;가성서버 비용이 부담되서 다른 방법을 찾고있었는데, 24시간 무료호스팅에 핑도 좋고 성능도 좋은 위어드호스트를 잘사용하고있어요!&quot;
                  </blockquote>
                  <figcaption>
                    <img
                      src="/sites/weirdhost/img/discordyellow-150x150.png"
                      width={40}
                      height={40}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                    <cite>무료서버 유저</cite>
                  </figcaption>
                </figure>
              </div>
              <div className="hm-why-b">
                <h2 className="hm-h2">왜 무료인가요?</h2>
                <p className="hm-lead">서버를 구매하실 필요가 없어요!</p>
                <p className="hm-body">
                  무료로 마인크래프트, 파이썬, Node.js 서버 서비스를 제공하며, 강력한 기술과 효율적인 서버 구성을 통해 서버를 손쉽게 설정하고 커스터마이징하며, 안정적인 환경에서 친구들과 즐거운 시간을 보낼 수 있도록 도와드립니다. 이제 &apos;위어드호스트&apos;와 함께 최고의 마인크래프트와 개발의 모험을 시작해 보세요!
                </p>
                <a className="hm-btn hm-btn--ink" href="https://hub.weirdhost.xyz/">
                  <svg className="fa lu" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <line x1="19" x2="19" y1="8" y2="14" />
                    <line x1="22" x2="16" y1="11" y2="11" />
                  </svg>
                  무료로 신청하기
                </a>
              </div>
            </div>
          </section>

          {/* 3b. Trust */}
          <div className="hm-trust on-light">
            <div className="hm-in">
              <ul className="hm-trust-in">
                <li>
                  <span className="hm-trust-k">운영 기간</span>
                  <strong>3년+</strong>
                  <span className="hm-trust-v">3년 넘게 꾸준히 운영해 왔어요.</span>
                </li>
                <li>
                  <span className="hm-trust-k">가입 유저</span>
                  <strong>4만+</strong>
                  <span className="hm-trust-v">4만 명 넘는 유저가 위어드호스트를 골랐어요.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* 4. 장점 */}
          <section className="hm-perks">
            <div className="hm-in">
              <h2 className="hm-h2 hm-center">위어드호스트 무료 호스팅 장점</h2>
              <div className="hm-cards">
                <div className="hm-card">
                  <div className="hm-card-img">
                    <img
                      src="/sites/weirdhost/img/Gold_Ingot_JE4_BE2-1.webp"
                      width={360}
                      height={360}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3>완전 무료</h3>
                  <p>추가적인 비용 없이 완전 무료예요!</p>
                </div>
                <div className="hm-card">
                  <div className="hm-card-img">
                    <img
                      className="is-small"
                      src="/sites/weirdhost/img/pngwing.com_.png"
                      width={542}
                      height={542}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3>쉬운 설치</h3>
                  <p>서버 파일 다운받고, 컴퓨터 방화벽 설정하고, 포트포워딩하고… 복잡한 과정 없이 원클릭으로 설치가 완료!</p>
                </div>
                <div className="hm-card">
                  <div className="hm-card-img">
                    <img
                      src="/sites/weirdhost/img/Enchanted_Netherite_Chestplate_29.webp"
                      width={160}
                      height={160}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3>디도스 방어 기본 제공</h3>
                  <p>직접 서버를 호스팅하면 언제나 디도스의 위험이 있어요. 위어드호스트의 WRDefense 디도스 방어 서비스는 모든 서버에 무료로 제공돼요!</p>
                </div>
              </div>
              <div className="hm-center hm-perks-cta">
                <a className="hm-btn hm-btn--line" href="https://hub.weirdhost.xyz/">
                  계정 만들기
                  <svg className="fa lu" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </section>

          <div className="hm-divider" aria-hidden="true">
            <div className="hm-in">
              <span />
            </div>
          </div>

          {/* 5. 서버 사양 */}
          <section className="hm-specs on-light">
            <div className="hm-in">
              <h2 className="hm-h2">서버 사양</h2>
              <div className="hm-specs-row">
                <div className="hm-spec">
                  <div className="hm-count" data-to="4096" data-ms="1000">
                    4,096
                  </div>
                  <p className="hm-spec-unit">MB 램 (RAM)</p>
                  <p className="hm-spec-note">4GB 램</p>
                </div>
                <div className="hm-spec">
                  <div className="hm-count" data-to="15360" data-ms="2000">
                    15,360
                  </div>
                  <p className="hm-spec-unit">MB 저장공간 (Storage)</p>
                  <p className="hm-spec-note">15GB 저장공간</p>
                </div>
              </div>
            </div>
          </section>

          <div className="hm-divider hm-divider--light" aria-hidden="true">
            <div className="hm-in">
              <span />
            </div>
          </div>

          {/* 6. 디도스 방어 */}
          <section className="hm-ddos on-light">
            <div className="hm-in hm-ddos-in">
              <div className="hm-ddos-copy">
                <h2 className="hm-h2">디도스 방어 무료 제공</h2>
                <p className="hm-lead">
                  모든 서버에 WRDefense의 해외 공격 방어 서비스(GSLB 기반)가 추가 비용 없이 적용돼요.
                </p>
              </div>
              <div className="hm-ddos-art">
                <img
                  src="/sites/weirdhost/img/Security.016-300x300.png"
                  width={300}
                  height={300}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </section>

          <div className="hm-fade hm-fade--to-dark" aria-hidden="true" />

          <section className="hm-diagram">
            <figure className="hm-in">
              <img
                src="/sites/weirdhost/img/Add-a-little-bit-of-body-text-1-1024x576.png"
                width={1024}
                height={576}
                alt="해외에서 날아오는 TCP Flood, HOIC / LOIC, SYN-ACK flood 같은 공격(화살)을 WRDefense 방패가 막아 뒤에 있는 서버를 지키는 그림"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </section>

          {/* 7. CTA */}
          <section className="hm-cta">
            <div className="hm-in hm-two">
              <h2 className="hm-h2 hm-cta-h">
                고민하지 마시고
                <br />
                시작해 보세요!
              </h2>
              <div className="hm-cta-b">
                <p className="hm-cta-sub">무료 서버 요약</p>
                <ul className="hm-list">
                  <li>
                    <span className="hm-list-ic">
                      <svg className="fa lu" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="7" height="9" x="3" y="3" rx="1" />
                        <rect width="7" height="5" x="14" y="3" rx="1" />
                        <rect width="7" height="9" x="14" y="12" rx="1" />
                        <rect width="7" height="5" x="3" y="16" rx="1" />
                      </svg>
                    </span>
                    <span>서버 전용 패널</span>
                  </li>
                  <li>
                    <span className="hm-list-ic">
                      <svg className="fa lu" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                        <path d="M2 12h20" />
                      </svg>
                    </span>
                    <span>무료 서브도메인</span>
                  </li>
                  <li>
                    <span className="hm-list-ic">
                      <svg className="fa lu" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <ellipse cx="12" cy="5" rx="9" ry="3" />
                        <path d="M3 12a9 3 0 0 0 5 2.69" />
                        <path d="M21 9.3V5" />
                        <path d="M3 5v14a9 3 0 0 0 6.47 2.88" />
                        <path d="M12 12v4h4" />
                        <path d="M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16" />
                      </svg>
                    </span>
                    <span>무료 백업</span>
                  </li>
                  <li>
                    <span className="hm-list-ic">
                      <svg className="fa lu" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M12 12v6" />
                        <path d="m15 15-3-3-3 3" />
                      </svg>
                    </span>
                    <span>무제한 파일 업로드</span>
                  </li>
                  <li>
                    <span className="hm-list-ic">
                      <svg className="fa lu" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
                        <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
                      </svg>
                    </span>
                    <span>무료 서버 지원</span>
                  </li>
                  <li>
                    <span className="hm-list-ic">
                      <svg className="fa lu" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </span>
                    <span>디도스 방어</span>
                  </li>
                </ul>
                <a className="hm-btn hm-btn--light" href="https://hub.weirdhost.xyz/">
                  시작하기
                  <svg className="fa lu" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </a>
                <p className="hm-plus">
                  램이나 자동 백업이 더 필요해지면{" "}
                  <a href={`${WH_ORIGIN}/home/`}>
                    플러스 요금제 보기{" "}
                    <svg className="fa lu" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="ft" id="colophon">
        <div className="ft-in">
          <div className="ft-biz">
            <p className="ft-name">© 2026 Weirdhost / Managed by WEIRDCORP</p>
            <p>
              사업자등록번호: 670-28-01613{" "}
              <a
                className="ft-u"
                href="https://www.ftc.go.kr/bizCommPop.do?wrkr_no=6702801613"
                target="_blank"
                rel="noopener noreferrer"
              >
                사업자정보확인<span className="hd-sr">(새 창)</span>
              </a>
            </p>
            <p>대표자: TAO YUNHAI / 경기도 화성시 동탄첨단산업1로 58, 제지하1층 제비109호 (퍼스트코리아)</p>
            <p>
              통신판매업 신고번호: 2023-용인기흥-4299 / 고객센터:{" "}
              <a className="ft-tel" href="tel:16661629">
                1666-1629
              </a>
            </p>
            <div className="ft-social">
              <a
                href="https://www.youtube.com/@%EC%9C%84%EC%96%B4%EB%93%9C"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="fa" fill="currentColor" aria-hidden="true" focusable="false" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                <span className="hd-sr">위어드호스트 유튜브(새 창)</span>
              </a>
              <a
                href="https://www.instagram.com/wrd_official_/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="fa" fill="currentColor" aria-hidden="true" focusable="false" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" />
                </svg>
                <span className="hd-sr">위어드호스트 인스타그램(새 창)</span>
              </a>
            </div>
          </div>
          <nav className="ft-links" aria-label="약관과 회사 정보">
            <a href={`${WH_ORIGIN}/elementor-1154/`}>무료서버 서비스 이용약관</a>
            <a href={`${WH_ORIGIN}/elementor-2626/`}>플러스 서비스 이용약관</a>
            <a href={`${WH_ORIGIN}/elementor-1142/`}>
              <strong>개인정보처리방침</strong>
            </a>
            <a href="https://wrd.kr" target="_blank" rel="noopener">
              회사 소개<span className="hd-sr">(새 창)</span>
            </a>
            <a href="https://status.weirdhost.xyz" target="_blank" rel="noopener">
              서비스 상태<span className="hd-sr">(새 창)</span>
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
