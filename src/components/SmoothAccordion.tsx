"use client";

import { useEffect, useId, useRef, useState } from "react";
import { PlusIcon } from "@/components/icons";

interface SmoothAccordionProps {
  summary: string;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  defaultOpen?: boolean;
}

export function SmoothAccordion({
  summary,
  children,
  className = "",
  bodyClassName = "",
  defaultOpen = false,
}: SmoothAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [height, setHeight] = useState<string>(defaultOpen ? "auto" : "0px");
  const panelRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number[]>([]);
  const panelId = useId();

  const clearPendingFrames = () => {
    for (const id of rafRef.current) {
      cancelAnimationFrame(id);
    }
    rafRef.current = [];
  };

  useEffect(() => clearPendingFrames, []);

  const toggle = () => {
    const panel = panelRef.current;
    const inner = innerRef.current;
    if (!panel || !inner) {
      setOpen((prev) => !prev);
      return;
    }

    clearPendingFrames();

    if (open) {
      // Lock current rendered height before collapsing so rapid mid-flight toggles stay smooth
      const currentH = panel.getBoundingClientRect().height || inner.scrollHeight;
      setHeight(`${currentH}px`);
      const f1 = requestAnimationFrame(() => {
        const f2 = requestAnimationFrame(() => {
          setHeight("0px");
          setOpen(false);
        });
        rafRef.current.push(f2);
      });
      rafRef.current.push(f1);
    } else {
      const currentH = panel.getBoundingClientRect().height;
      setOpen(true);
      setHeight(`${currentH}px`);
      const f1 = requestAnimationFrame(() => {
        const f2 = requestAnimationFrame(() => {
          setHeight(`${inner.scrollHeight}px`);
        });
        rafRef.current.push(f2);
      });
      rafRef.current.push(f1);
    }
  };

  const handleTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.propertyName === "height" && open) {
      setHeight("auto");
    }
  };

  return (
    <div className={`accordion-item ${className}`.trim()} data-open={open}>
      <button
        type="button"
        className="accordion-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
      >
        <span>{summary}</span>
        <span className="roundplus" aria-hidden="true">
          <PlusIcon />
        </span>
      </button>
      <div
        id={panelId}
        ref={panelRef}
        className="accordion-panel"
        style={{
          height,
          opacity: open ? 1 : 0,
        }}
        aria-hidden={!open}
        inert={!open}
        onTransitionEnd={handleTransitionEnd}
      >
        <div ref={innerRef} className={`accordion-body ${bodyClassName}`.trim()}>
          {children}
        </div>
      </div>
    </div>
  );
}
