"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

export interface TaglineRevealProps {
  lines?: readonly string[];
  text?: string;
  children?: ReactNode;
  className?: string;
  as?: "h2" | "p" | "div";
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  if (typeof mql.addEventListener === "function") {
    mql.addEventListener("change", callback);
    return () => mql.removeEventListener("change", callback);
  }
  mql.addListener(callback);
  return () => mql.removeListener(callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/**
 * Word by word scroll illumination for statement lines (heading-2, max-w-[680px]).
 * Uses IntersectionObserver to attach a rAF throttled scroll listener only while intersecting.
 * Words start at 30% opacity and illuminate individually in reading order to #FFFFFF
 * on cubic-bezier(0.22, 1, 0.36, 1). Under prefers-reduced-motion, renders immediately at #FFFFFF.
 */
export function TaglineReveal({
  lines,
  text,
  children,
  className,
  as: Tag = "h2",
}: TaglineRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const [revealedCount, setRevealedCount] = useState(0);

  const tokenizedLines = useMemo(() => {
    const rawLines =
      lines && lines.length > 0
        ? [...lines]
        : typeof text === "string"
          ? text.split("\n")
          : typeof children === "string"
            ? children.split("\n")
            : [];

    let cursor = 0;
    return rawLines.map((line) => {
      const words = line
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => {
          const index = cursor++;
          return { word, index };
        });
      return words;
    });
  }, [lines, text, children]);

  const totalWords = useMemo(
    () => tokenizedLines.reduce((sum, lineWords) => sum + lineWords.length, 0),
    [tokenizedLines],
  );

  useEffect(() => {
    const node = containerRef.current;
    if (!node || prefersReducedMotion || totalWords === 0) return;

    let rafId: number | null = null;
    let listening = false;

    const measure = () => {
      rafId = null;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const triggerY = vh * 0.78;

      if (rect.bottom <= triggerY) {
        setRevealedCount((prev) => (prev === totalWords ? prev : totalWords));
        return;
      }

      const startY = vh * 0.84;
      const span = Math.max(rect.height + vh * 0.08, vh * 0.34);
      const raw = (startY - rect.top) / span;
      const progress = Math.max(0, Math.min(1, raw));
      const nextCount = Math.round(progress * totalWords);
      setRevealedCount((prev) => (prev === nextCount ? prev : nextCount));
    };

    const scheduleMeasure = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(measure);
    };

    const attachScroll = () => {
      if (listening) return;
      listening = true;
      window.addEventListener("scroll", scheduleMeasure, { passive: true });
      window.addEventListener("resize", scheduleMeasure, { passive: true });
      scheduleMeasure();
    };

    const detachScroll = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
    };

    scheduleMeasure();

    if (typeof IntersectionObserver === "undefined") {
      attachScroll();
      return () => {
        detachScroll();
        if (rafId !== null) window.cancelAnimationFrame(rafId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            attachScroll();
          } else {
            detachScroll();
            scheduleMeasure();
          }
        }
      },
      { rootMargin: "160px 0px 160px 0px", threshold: 0 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      detachScroll();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
  }, [prefersReducedMotion, totalWords]);

  const showAll = prefersReducedMotion;

  if (totalWords === 0 && children) {
    return (
      <div ref={containerRef}>
        <Tag className={cn("heading-2 max-w-[680px] text-white", className)}>
          {children}
        </Tag>
      </div>
    );
  }

  return (
    <div ref={containerRef}>
      <Tag className={cn("heading-2 max-w-[680px] text-white", className)}>
        {tokenizedLines.map((lineWords, lineIdx) => (
          <span key={lineIdx} className="block">
            {lineWords.map(({ word, index }, wordIdx) => {
              const isLit = showAll || index < revealedCount;
              return (
                <span key={index}>
                  <span
                    data-lit={isLit ? "true" : "false"}
                    className={cn(
                      "transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] text-white motion-reduce:opacity-100",
                      isLit ? "opacity-100" : "opacity-30",
                    )}
                  >
                    {word}
                  </span>
                  {wordIdx < lineWords.length - 1 ? " " : null}
                </span>
              );
            })}
          </span>
        ))}
      </Tag>
    </div>
  );
}
