"use client";

import { useEffect, useRef } from "react";

interface RunpodLottieProps {
  src: string;
  className?: string;
  ariaLabel?: string;
}

export function RunpodLottie({ src, className, ariaLabel }: RunpodLottieProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let cancelled = false;
    let anim: { destroy: () => void; goToAndStop: (f: number, isFrame?: boolean) => void } | null = null;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    import("lottie-web")
      .then((mod) => {
        if (cancelled || !el) return;
        const lottie = mod.default;
        el.innerHTML = "";
        anim = lottie.loadAnimation({
          container: el,
          renderer: "svg",
          loop: !prefersReduced,
          autoplay: !prefersReduced,
          path: src,
          rendererSettings: {
            preserveAspectRatio: "xMidYMid meet",
          },
        });
        if (prefersReduced && anim) {
          anim.goToAndStop(30, true);
        }
      })
      .catch(() => {
        // Silent fallback if Lottie fails to initialize
      });

    return () => {
      cancelled = true;
      if (anim) {
        anim.destroy();
      }
      if (el) {
        el.innerHTML = "";
      }
    };
  }, [src]);

  return (
    <div
      ref={containerRef}
      className={className}
      role="img"
      aria-label={ariaLabel}
    />
  );
}
