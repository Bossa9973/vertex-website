"use client";

import { useEffect, useRef, useState } from "react";
import {
  BlueprintGridIcon,
  ChevIcon,
  ConsoleIcon,
  CubeIcon,
} from "@/components/icons";

interface HeroSectionProps {
  onOpenViewer: () => void;
  inspectButtonRef?: React.RefObject<HTMLButtonElement | null>;
}

export function HeroSection({
  onOpenViewer,
  inspectButtonRef,
}: HeroSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const blueprintImgRef = useRef<HTMLImageElement>(null);
  const [drawingMode, setDrawingMode] = useState(false);
  const [blueprintReady, setBlueprintReady] = useState(false);
  const [blueprintHidden, setBlueprintHidden] = useState(false);
  const [layersLoaded, setLayersLoaded] = useState(false);

  const introPlayedRef = useRef(false);

  // Decode blueprint image and layer images
  useEffect(() => {
    let cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const img = new Image();
    img.src = "/assets/hardware/blueprint.webp";
    img
      .decode()
      .then(() => {
        if (!cancelled) setBlueprintReady(true);
      })
      .catch(() => {
        if (!cancelled) setBlueprintHidden(true);
      });

    if (!reduced.matches) {
      Promise.all(
        ["bottom", "middle", "top"].map((name) => {
          const layerImg = new Image();
          layerImg.src = `/assets/hardware/${name}.webp`;
          return layerImg.decode();
        }),
      )
        .then(() => {
          if (!cancelled) setLayersLoaded(true);
        })
        .catch(() => {});
    }

    return () => {
      cancelled = true;
    };
  }, []);

  // Play intro clip-path wipe once blueprint <img> is actually mounted in the DOM
  useEffect(() => {
    if (!blueprintReady || introPlayedRef.current) return;
    introPlayedRef.current = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const el = blueprintImgRef.current;
    const stage = stageRef.current;
    if (el && stage && !reduced.matches && stage.getBoundingClientRect().bottom > 0) {
      el.animate(
        [
          { clipPath: "inset(0 0% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", offset: 0.16 },
          { clipPath: "inset(0 100% 0 0)" },
        ],
        {
          id: "drawing-intro",
          duration: 1500,
          easing: "cubic-bezier(.4,0,.2,1)",
        },
      );
    }
  }, [blueprintReady]);

  // Scroll-driven layer spread & vertical shift
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scrollFrame = 0;

    const measure = () => {
      scrollFrame = 0;
      const stage = stageRef.current;
      if (!stage || reduced.matches) return;
      const travel = Math.min(
        1,
        window.scrollY / Math.max(1, stage.offsetHeight),
      );
      stage.style.setProperty("--scroll", `${travel * 18}px`);
      stage.style.setProperty("--spread", `${travel * 39}px`);
    };

    const queue = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(measure);
    };

    window.addEventListener("scroll", queue, { passive: true });
    const ro = new ResizeObserver(queue);
    ro.observe(document.body);
    measure();

    return () => {
      window.removeEventListener("scroll", queue);
      ro.disconnect();
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
    };
  }, []);

  const setTilt = (x: number, y: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty("--tilty", `${x * 6}deg`);
    stage.style.setProperty("--tiltx", `${-y * 4}deg`);
    stage.style.setProperty("--shiftx", `${x * 5}px`);
    stage.style.setProperty("--shifty", `${y * 4}px`);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const stage = stageRef.current;
    if (!stage) return;
    const box = stage.getBoundingClientRect();
    setTilt(
      (2 * (event.clientX - box.left)) / box.width - 1,
      (2 * (event.clientY - box.top)) / box.height - 1,
    );
  };

  const handleBlueprintClick = () => {
    const el = blueprintImgRef.current;
    if (el) {
      el.getAnimations()
        .filter((a) => a.id === "drawing-intro")
        .forEach((a) => a.cancel());
    }
    setDrawingMode((prev) => !prev);
  };

  return (
    <section className="hero" aria-labelledby="headline">
      <div className="shell hero-wrap">
        <div className="hero-copy">
          <p className="eyebrow">
            <i className="signal" aria-hidden="true" />
            Independent cloud hosting
          </p>
          <h1 id="headline">
            <span className="line-mask">
              <span>Free hosting.</span>
            </span>{" "}
            <span className="line-mask">
              <span>
                Full control<span className="accent">.</span>
              </span>
            </span>
          </h1>
          <p className="intro">
            Run a Linux VPS, a game server, or your next app. Start free and add
            resources as you grow.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="https://dash.vertexnodes.top">
              <ConsoleIcon />
              Start hosting free
            </a>
            <a className="btn quiet" href="#platform">
              Explore platform
              <ChevIcon />
            </a>
          </div>
        </div>

        <div
          ref={stageRef}
          className={`machine-stage${drawingMode ? " drawing-mode" : ""}`}
          aria-label="Interactive exploded-view server illustration"
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setTilt(0, 0)}
        >
          <div className="plot-grid" />
          <i className="cross tl" />
          <i className="cross tr" />
          <i className="cross bl" />
          <i className="cross br" />
          <div className="machine-shadow" />
          <div className="machine-art" id="machine-art">
            {layersLoaded && (
              <>
                <img
                  className="layer bottom"
                  src="/assets/hardware/bottom.webp"
                  alt=""
                />
                <img
                  className="layer middle"
                  src="/assets/hardware/middle.webp"
                  alt=""
                />
                <img
                  className="layer top"
                  src="/assets/hardware/top.webp"
                  alt=""
                />
              </>
            )}
            <img
              className="combined"
              src="/assets/hardware/server.webp"
              alt="Exploded three-layer Vertex compute node in graphite and cobalt blue"
              fetchPriority="high"
              style={layersLoaded ? { opacity: 0 } : undefined}
            />
            {blueprintReady && (
              <img
                ref={blueprintImgRef}
                className="blueprint-image"
                src="/assets/hardware/blueprint.webp"
                alt=""
              />
            )}
          </div>

          <div className="drawing-guide" aria-hidden="true">
            <span className="guide-top" />
            <span className="guide-side" />
          </div>

          <button
            id="blueprint"
            className="blueprint-toggle"
            type="button"
            aria-pressed={drawingMode}
            aria-controls="machine-art"
            disabled={!blueprintReady}
            hidden={blueprintHidden}
            onClick={handleBlueprintClick}
          >
            <BlueprintGridIcon />
            Blueprint
          </button>

          <button
            ref={inspectButtonRef}
            type="button"
            className="inspect"
            id="inspect"
            onClick={onOpenViewer}
          >
            <CubeIcon />
            Inspect in 3D
          </button>
        </div>
      </div>
    </section>
  );
}
