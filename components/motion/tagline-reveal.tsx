"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface TaglineRevealProps {
  lines?: readonly string[];
  text?: string;
  children?: ReactNode;
  className?: string;
  as?: "h2" | "p" | "div";
}

/**
 * Word-by-word scroll reveal for statement lines (heading-2, max-w-[680px]).
 * IntersectionObserver activates a rAF-throttled scroll progress pass so words
 * transition in reading order from opacity-30 to #FFFFFF on cubic-bezier(0.22, 1, 0.36, 1).
 */
export function TaglineReveal({
  lines,
  text,
  children,
  className,
  as: Tag = "h2",
}: TaglineRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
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
    let isNearViewport = false;
    let listening = false;

    const measure = () => {
      rafId = null;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const startY = vh * 0.88;
      const span = Math.max(1, vh * 0.54);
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
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      attachScroll();
      return detachScroll;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isNearViewport = entry.isIntersecting;
          if (isNearViewport) {
            attachScroll();
          } else {
            detachScroll();
          }
        }
      },
      { rootMargin: "120px 0px 120px 0px", threshold: 0 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      detachScroll();
    };
  }, [prefersReducedMotion, totalWords]);

  const showAll = Boolean(prefersReducedMotion);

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
                    className={cn(
                      "transition-opacity duration-500 ease-base text-white",
                      isLit ? "opacity-100" : "opacity-30",
                    )}
                    style={{
                      transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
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
