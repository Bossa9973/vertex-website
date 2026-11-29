"use client";

import { Check, ChevronDown, Palette } from "lucide-react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  THEMES,
  type ThemeId,
} from "@/lib/vertex-data";

const THEME_CHANGE_EVENT = "vertex-theme-change";

function isThemeId(value: string | null | undefined): value is ThemeId {
  return THEMES.some((theme) => theme.id === value);
}

function readActiveTheme(): ThemeId {
  if (typeof document === "undefined") return DEFAULT_THEME;
  const attr = document.documentElement.dataset.theme;
  if (isThemeId(attr)) return attr;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemeId(stored)) return stored;
  } catch {
    // Ignore storage access errors in restricted contexts.
  }
  return DEFAULT_THEME;
}

function subscribeTheme(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY && isThemeId(event.newValue)) {
      document.documentElement.dataset.theme = event.newValue;
      onStoreChange();
    }
  };
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function applyTheme(id: ThemeId, updateUrl = true): void {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = id;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, id);
  } catch {
    // Ignore storage write errors.
  }
  if (updateUrl && typeof window !== "undefined") {
    const url = new URL(window.location.href);
    if (url.searchParams.get("theme") !== id) {
      url.searchParams.set("theme", id);
      window.history.replaceState(window.history.state, "", url.toString());
    }
  }
  window.dispatchEvent(new CustomEvent<ThemeId>(THEME_CHANGE_EVENT, { detail: id }));
}

export function ThemeSwitcher({
  align = "right",
  variant = "popover",
  className,
}: {
  align?: "left" | "right";
  variant?: "popover" | "inline";
  className?: string;
}) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    readActiveTheme,
    () => DEFAULT_THEME,
  );
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const handleSelect = useCallback((id: ThemeId) => {
    applyTheme(id, true);
    setOpen(false);
  }, []);

  const current = THEMES.find((item) => item.id === theme) ?? THEMES[0];

  if (variant === "inline") {
    return (
      <div
        role="radiogroup"
        aria-label="Color theme"
        className={cn(
          "inline-flex flex-wrap items-center gap-1 rounded-capsule border border-line bg-plate/80 p-1",
          className,
        )}
      >
        {THEMES.map((item) => {
          const active = item.id === current.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={`Switch to ${item.label} theme`}
              onClick={() => handleSelect(item.id)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-capsule px-2.5 py-1 text-xs font-medium transition-colors",
                active
                  ? "bg-surface text-text shadow-[inset_0_0_0_1px_var(--v-line-strong)]"
                  : "text-muted hover:text-text",
              )}
            >
              <span
                className="h-2.5 w-2.5 rounded-full border border-white/25"
                style={{ backgroundColor: item.swatches[1] }}
                aria-hidden="true"
              />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Theme: ${current.label}. Switch site theme`}
        className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-capsule border border-line bg-plate/80 px-3 text-xs font-medium text-text backdrop-blur-md transition-colors hover:border-line-strong hover:bg-surface/90"
      >
        <span className="flex items-center -space-x-1" aria-hidden="true">
          <span
            className="h-2.5 w-2.5 rounded-full ring-1 ring-ground"
            style={{ backgroundColor: current.swatches[1] }}
          />
          <span
            className="h-2.5 w-2.5 rounded-full ring-1 ring-ground"
            style={{ backgroundColor: current.swatches[2] }}
          />
        </span>
        <span className="hidden sm:inline">{current.label}</span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-muted transition-transform duration-200",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Select site theme"
          className={cn(
            "absolute top-[calc(100%+8px)] z-50 w-64 overflow-hidden rounded-card border border-line-strong bg-plate/95 p-1.5 shadow-2xl backdrop-blur-xl",
            align === "right" ? "right-0" : "left-0",
          )}
        >
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium tracking-wide text-faint uppercase">
            <Palette className="h-3 w-3" aria-hidden="true" />
            <span>Theme Palette</span>
          </div>
          <div className="space-y-0.5">
            {THEMES.map((item) => {
              const selected = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => handleSelect(item.id)}
                  className={cn(
                    "flex w-full cursor-pointer items-start gap-2.5 rounded-row px-2.5 py-2 text-left transition-colors",
                    selected
                      ? "bg-surface text-text shadow-[inset_0_0_0_1px_var(--v-line-strong)]"
                      : "text-muted hover:bg-surface/70 hover:text-text",
                  )}
                >
                  <span
                    className="mt-0.5 flex shrink-0 items-center -space-x-1"
                    aria-hidden="true"
                  >
                    {item.swatches.map((swatch, idx) => (
                      <span
                        key={`${item.id}-${idx}`}
                        className="h-3.5 w-3.5 rounded-full border border-white/20 shadow-xs"
                        style={{ backgroundColor: swatch }}
                      />
                    ))}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2 text-xs font-semibold text-text">
                      <span>{item.label}</span>
                      {selected && (
                        <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      )}
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-faint">
                      {item.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
