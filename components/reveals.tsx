"use client";

import { useEffect } from "react";

let activeInstances = 0;

/**
 * Eon zero-flicker multipage reveal observer.
 * Marks [data-reveal] elements with data-shown the first time they enter the viewport.
 * Elements already on screen are shown before the root opts into [data-reveals],
 * and a MutationObserver automatically adopts new elements after Next.js route changes.
 */
export function Reveals() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    activeInstances += 1;
    if (activeInstances > 1) {
      return () => {
        activeInstances = Math.max(0, activeInstances - 1);
      };
    }

    const show = (element: Element) => {
      element.setAttribute("data-shown", "");
      element.setAttribute("data-revealed", "");
    };

    const watch = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          show(entry.target);
          watch.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    const adopt = (scope: ParentNode) => {
      for (const element of scope.querySelectorAll(
        "[data-reveal]:not([data-shown])",
      )) {
        const box = element.getBoundingClientRect();
        if (box.top < window.innerHeight * 0.88 && box.bottom > 0) {
          show(element);
        } else {
          watch.observe(element);
        }
      }
    };

    adopt(document);
    root.setAttribute("data-reveals", "");

    let frame = 0;
    const added = new MutationObserver(() => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        adopt(document);
      });
    });
    added.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      added.disconnect();
      activeInstances = Math.max(0, activeInstances - 1);
      if (activeInstances === 0) {
        root.removeAttribute("data-reveals");
      }
    };
  }, []);

  return null;
}
