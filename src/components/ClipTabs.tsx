"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface ClipTabItem<T extends string> {
  id: T;
  label: string;
}

interface ClipTabsProps<T extends string> {
  items: ClipTabItem<T>[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}

export function ClipTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
}: ClipTabsProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [clipPath, setClipPath] = useState("inset(0 100% 0 0 round 5px)");

  const updateClip = useCallback(() => {
    const container = containerRef.current;
    const activeIndex = items.findIndex((item) => item.id === value);
    const activeBtn = buttonRefs.current[activeIndex];
    if (!container || !activeBtn) return;

    const cRect = container.getBoundingClientRect();
    const bRect = activeBtn.getBoundingClientRect();
    // Account for the 4px padding inside .preset-tabs-active
    const top = Math.max(0, bRect.top - cRect.top - 4);
    const bottom = Math.max(0, cRect.bottom - bRect.bottom - 4);
    const left = Math.max(0, bRect.left - cRect.left - 4);
    const right = Math.max(0, cRect.right - bRect.right - 4);

    setClipPath(
      `inset(${top}px ${right}px ${bottom}px ${left}px round 5px)`,
    );
  }, [items, value]);

  useEffect(() => {
    updateClip();
    const ro = new ResizeObserver(updateClip);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [updateClip]);

  return (
    <div className="preset-tabs-wrap" ref={containerRef}>
      <div className="preset-tabs-row" role="tablist" aria-label={ariaLabel}>
        {items.map((item, idx) => {
          const selected = item.id === value;
          return (
            <button
              key={item.id}
              ref={(el) => {
                buttonRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={selected}
              className="preset-tab"
              onClick={() => onChange(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Duplicated active layer clipped via clip-path for 100% synced text + bg transition */}
      <div
        className="preset-tabs-active"
        aria-hidden="true"
        style={{ clipPath }}
      >
        <div className="preset-tabs-row">
          {items.map((item) => (
            <span key={item.id} className="preset-tab">
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
