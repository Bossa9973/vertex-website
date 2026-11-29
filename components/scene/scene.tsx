"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { useVertexCatalog } from "@/lib/catalog-client";
import { VERTEX_LINKS } from "@/lib/vertex-data";
import { Backdrop } from "./backdrop";
import {
  CHAPTERS,
  MAX_RATE,
  PAGE,
  PAGE_COMPACT,
  SCENE_SCREENS,
  SCROLL,
  cameraAt,
  clockAt,
  flagsAt,
  restAt,
  sameFlags,
} from "./film";
import { PanelWindow } from "./panel-window";
import styles from "./scene.module.css";

const COMPACT = "(max-width: 720px)";

const CLAUSE_1 = ["Ryzen", "9", "KVM", "VPS."];
const CLAUSE_2 = ["Zero", "Friction."];

const CHAPTER_LABELS = [
  "Intro",
  "Deploy KVM VPS",
  "1-Click Pterodactyl + Cloudflare Tunnel",
  "Zero-IPv4 SSH Terminal",
] as const;

const CAPTIONS = [
  "AMD Ryzen 9 5950X bare-metal KVM VPS — earn compute free with BOLTs or scale dedicated IPv4.",
  "Select VPS XL (10 vCPU · 50 GB DDR4 · 400 GB NVMe) and deploy Ubuntu 24.04 Cloud-Init in seconds.",
  "QEMU Guest Agent installs Pterodactyl + Wings over Cloudflare Zero Trust Tunnel — zero IPv4 required.",
  "Connect instantly via ssh.vertexnodes.top (sish) with tmate 1-Click Repair and live KVM telemetry.",
] as const;

function useCompact(): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      const mq = window.matchMedia(COMPACT);
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia(COMPACT).matches,
    () => false,
  );
}

/**
 * Scroll-driven cinematic opening for Vertex Nodes.
 * Uses native position: sticky with a critically damped, speed-capped spring rAF loop
 * that idles at 0% CPU when settled and writes only CSS custom properties during motion.
 */
export function Scene() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const compact = useCompact();
  const [flags, setFlags] = useState(() => flagsAt(0));
  const { data: catalog } = useVertexCatalog();

  const operationalNodes = catalog.nodes.filter((n) => n.status === "operational").length;
  const totalNodes = catalog.nodes.length;

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let still = reduceQuery.matches;
    const onReduceChange = () => {
      still = reduceQuery.matches;
    };
    reduceQuery.addEventListener("change", onReduceChange);

    const page = compact ? PAGE_COMPACT : PAGE;

    const goal = { p: 0, intro: 0, exit: 0 };
    const now = { p: -1, intro: 0, exit: 0 };
    let shown = flagsAt(0);
    let frame = 0;
    let last = 0;

    const write = () => {
      const camera = cameraAt(now.p, compact);
      stage.style.setProperty("--p", now.p.toFixed(4));
      stage.style.setProperty("--intro", now.intro.toFixed(4));
      stage.style.setProperty("--exit", now.exit.toFixed(4));
      stage.style.setProperty(
        "--cx",
        `${(page.wide / 2 - camera.x * camera.zoom).toFixed(2)}px`,
      );
      stage.style.setProperty(
        "--cy",
        `${(page.tall / 2 - camera.y * camera.zoom).toFixed(2)}px`,
      );
      stage.style.setProperty("--zoom", camera.zoom.toFixed(4));
      stage.dataset.settled = now.intro > 0.96 ? "true" : "false";

      const next = flagsAt(now.p);
      if (!sameFlags(next, shown)) {
        shown = next;
        setFlags(next);
      }
    };

    const tick = (time: number) => {
      const dt = last ? Math.min(0.05, (time - last) / 1000) : 1 / 60;
      last = time;

      if (still || now.p < 0) {
        Object.assign(now, goal);
      } else {
        const step = (goal.p - now.p) * (1 - Math.exp(-dt * 7));
        const cap = MAX_RATE * dt;
        now.p += Math.max(-cap, Math.min(cap, step));
        now.intro += (goal.intro - now.intro) * (1 - Math.exp(-dt * 9));
        now.exit += (goal.exit - now.exit) * (1 - Math.exp(-dt * 9));
      }

      const moving =
        Math.abs(goal.p - now.p) > 0.0005 ||
        Math.abs(goal.intro - now.intro) > 0.0005 ||
        Math.abs(goal.exit - now.exit) > 0.0005;

      if (!moving) {
        Object.assign(now, goal);
        last = 0;
      }

      write();
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    let sky: boolean | null = null;
    const read = () => {
      const screen = stage.clientHeight || window.innerHeight;
      const screens = Math.max(0, -section.getBoundingClientRect().top) / screen;
      goal.intro = Math.min(1, screens / SCROLL.intro);
      goal.p = clockAt(screens);
      const exitFrom = SCENE_SCREENS - 1 - SCROLL.exit;
      goal.exit = Math.min(1, Math.max(0, (screens - exitFrom) / SCROLL.exit));

      const onSky = goal.exit < 0.3;
      if (onSky !== sky) {
        sky = onSky;
        document.documentElement.toggleAttribute("data-sky", onSky);
      }

      if (!frame) {
        frame = requestAnimationFrame(tick);
      }
    };

    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.removeAttribute("data-sky");
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
      reduceQuery.removeEventListener("change", onReduceChange);
    };
  }, [compact]);

  const goToChapter = useCallback((chapter: number) => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: section.offsetTop + stage.clientHeight * restAt(chapter),
      behavior: reduce ? "auto" : "smooth",
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.scene}
      style={{ "--screens": SCENE_SCREENS } as CSSProperties}
      aria-labelledby="hero-title"
    >
      <div ref={stageRef} className={styles.stage}>
        <Backdrop className={styles.backdrop} />

        {/* Chapter 0 Hero Copy */}
        <div className={styles.copy}>
          <Link href="/status" className={styles.chip}>
            <span className={styles.chipDot} aria-hidden="true" />
            <span>
              {operationalNodes}/{totalNodes} Proxmox Nodes Live · AMD Ryzen 9 5950X
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
          </Link>

          <h1
            id="hero-title"
            className={styles.title}
            aria-label="Ryzen 9 KVM VPS. Zero Friction."
          >
            {CLAUSE_1.map((word, index) => (
              <Fragment key={`c1-${word}-${index}`}>
                <span
                  className={styles.word}
                  style={{ "--i": index } as CSSProperties}
                  data-line={1}
                  aria-hidden="true"
                >
                  {word}{" "}
                </span>
              </Fragment>
            ))}
            <br className={styles.break} />
            {CLAUSE_2.map((word, index) => (
              <Fragment key={`c2-${word}-${index}`}>
                <span
                  className={styles.word}
                  style={{ "--i": CLAUSE_1.length + index } as CSSProperties}
                  data-line={2}
                  aria-hidden="true"
                >
                  {word}
                  {index < CLAUSE_2.length - 1 ? " " : ""}
                </span>
              </Fragment>
            ))}
          </h1>

          <p className={styles.lede}>
            Deploy 13 GB to 96 GB DDR4 KVM virtual servers on bare-metal AMD Ryzen 9 5950X nodes.
            Earn free compute with BOLTs, launch 1-click Pterodactyl over Cloudflare Tunnels, or
            scale dedicated IPv4.
          </p>

          <div className={styles.actions}>
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primary}
            >
              <span>Deploy on Panel</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link href="/plans" className={styles.secondary}>
              <span>Explore Plans</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Rising Container-Query Scaled Vertex Panel Replica */}
        <div className={styles.frame}>
          <PanelWindow flags={flags} compact={compact} onChapter={goToChapter} />
        </div>

        {/* Under-Window Captions & Clickable Chapter Dots */}
        <div className={styles.under}>
          <p className={styles.caption} aria-live="polite">
            {CAPTIONS.map((text, index) => (
              <span key={text} data-on={index === flags.chapter || undefined}>
                {text}
              </span>
            ))}
          </p>

          <nav className={styles.steps} aria-label="Scroll demo chapters">
            {CHAPTERS.map((chapter, index) => (
              <button
                key={chapter}
                type="button"
                data-on={index === flags.chapter || undefined}
                data-past={index < flags.chapter || undefined}
                aria-label={`Chapter ${index + 1}: ${CHAPTER_LABELS[index]}`}
                aria-current={index === flags.chapter ? "step" : undefined}
                onClick={() => goToChapter(index)}
              />
            ))}
          </nav>
        </div>

        {/* Seamless Exit Veil into var(--v-ground) */}
        <span className={styles.dusk} aria-hidden="true" />
      </div>
    </section>
  );
}
