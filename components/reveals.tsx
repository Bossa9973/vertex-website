"use client";

import { useEffect } from "react";

/**
 * Progressive-enhancement scroll reveal observer.
 * Marks [data-reveal] elements with data-revealed & data-shown once they enter
 * the viewport. Without JS or under prefers-reduced-motion, everything stays visible.
 */
export function Reveals() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const reveal = (element: Element) => {
      element.setAttribute("data-revealed", "");
      element.setAttribute("data-shown", "");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    const adopt = (scope: ParentNode) => {
      const nodes = scope.querySelectorAll(
        "[data-reveal]:not([data-revealed]):not([data-shown])",
      );
      for (const element of nodes) {
        const box = element.getBoundingClientRect();
        if (box.top < window.innerHeight * 0.9 && box.bottom > 0) {
          reveal(element);
        } else {
          observer.observe(element);
        }
      }
    };

    adopt(document);
    root.setAttribute("data-reveals", "");

    let frame = 0;
    const mutationObserver = new MutationObserver(() => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        adopt(document);
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      mutationObserver.disconnect();
      root.removeAttribute("data-reveals");
    };
  }, []);

  return null;
}
