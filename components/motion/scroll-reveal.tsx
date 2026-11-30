"use client";

import {
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ScrollRevealProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Reveals children once on viewport entry (threshold 0.12) using transform + opacity
 * over 700ms on cubic-bezier(0.22, 1, 0.36, 1). Under prefers-reduced-motion, animates opacity only.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  style,
  ...props
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const reduced = Boolean(prefersReducedMotion);

  return (
    <div
      ref={ref}
      data-reveal=""
      data-shown={visible ? "true" : undefined}
      className={cn(
        "duration-700 ease-base",
        reduced
          ? cn("transition-opacity", visible ? "opacity-100" : "opacity-0")
          : cn(
              "transition-[transform,opacity]",
              visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
            ),
        className,
      )}
      style={{
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: delay > 0 ? `${delay}ms` : undefined,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
