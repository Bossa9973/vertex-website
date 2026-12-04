"use client";

import { useId, useRef, useState } from "react";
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
  const panelId = useId();

  const toggle = () => {
    const inner = innerRef.current;
    if (!inner) {
      setOpen((prev) => !prev);
      return;
    }

    const measured = inner.scrollHeight;

    if (open) {
      // Lock current pixel height first, then collapse on next frame
      setHeight(`${measured}px`);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setHeight("0px");
          setOpen(false);
        });
      });
    } else {
      setOpen(true);
      setHeight("0px");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setHeight(`${inner.scrollHeight}px`);
        });
      });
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
        onTransitionEnd={handleTransitionEnd}
      >
        <div ref={innerRef} className={`accordion-body ${bodyClassName}`.trim()}>
          {children}
        </div>
      </div>
    </div>
  );
}
