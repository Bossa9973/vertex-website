"use client";

import {
  MagnifyingGlassIcon,
  PlusIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { FAQ_CATEGORIES, type FaqItem } from "@/lib/vertex-data";

export type FaqCategoryFilter = (typeof FAQ_CATEGORIES)[number]["id"];

export function FaqExplorer({ items }: { items: readonly FaqItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FaqCategoryFilter>("all");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() =>
    items[0] ? { [items[0].id]: true } : {},
  );

  const tabRefs = useRef<Partial<Record<FaqCategoryFilter, HTMLButtonElement | null>>>(
    {},
  );

  const normalizedQuery = query.trim().toLowerCase();

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: items.length };
    for (const item of items) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory = category === "all" || item.category === category;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      return (
        item.question.toLowerCase().includes(normalizedQuery) ||
        item.answer.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [items, category, normalizedQuery]);

  const allVisibleOpen =
    filteredItems.length > 0 &&
    filteredItems.every((item) => Boolean(openIds[item.id]));

  const toggleAllVisible = () => {
    const nextState = !allVisibleOpen;
    setOpenIds((prev) => {
      const updated = { ...prev };
      for (const item of filteredItems) {
        updated[item.id] = nextState;
      }
      return updated;
    });
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    const lastIdx = FAQ_CATEGORIES.length - 1;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = currentIndex === lastIdx ? 0 : currentIndex + 1;
    } else if (event.key === "ArrowLeft") {
      nextIndex = currentIndex === 0 ? lastIdx : currentIndex - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = lastIdx;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextCat = FAQ_CATEGORIES[nextIndex];
      setCategory(nextCat.id);
      tabRefs.current[nextCat.id]?.focus();
    }
  };

  const categoryLabelMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const cat of FAQ_CATEGORIES) {
      map[cat.id] = cat.label;
    }
    return map;
  }, []);

  return (
    <div className="space-y-6">
      {/* Search + Category Filter Bar */}
      <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#07080b] p-4 sm:p-6">
        <div className="relative">
          <MagnifyingGlassIcon
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-neutral-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search BOLTs, 72h renewal, Pterodactyl, sish, resellers, crypto payouts..."
            aria-label="Search frequently asked questions"
            className="h-11 w-full rounded-xl border border-white/[0.08] bg-black pr-11 pl-11 text-sm text-white placeholder:text-neutral-500 transition-colors focus:border-blue-500 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search query"
              className="absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              <XMarkIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="FAQ categories"
            className="flex flex-wrap gap-2"
          >
            {FAQ_CATEGORIES.map((cat, index) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    tabRefs.current[cat.id] = el;
                  }}
                  id={`faq-tab-${cat.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="faq-results-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setCategory(cat.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors",
                    active
                      ? "border-blue-500 bg-blue-600 text-white"
                      : "border-white/[0.08] bg-black text-neutral-400 hover:border-white/20 hover:text-white",
                  )}
                >
                  <span>{cat.label}</span>
                  <span
                    className={cn(
                      "font-mono text-[11px]",
                      active ? "text-blue-100" : "text-neutral-500",
                    )}
                  >
                    {categoryCounts[cat.id] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          {filteredItems.length > 0 && (
            <button
              type="button"
              onClick={toggleAllVisible}
              className="cursor-pointer font-mono text-xs font-medium text-neutral-400 transition-colors hover:text-blue-400"
            >
              {allVisibleOpen ? "Collapse all" : "Expand all"}
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div
        aria-live="polite"
        className="flex items-center justify-between px-1 font-mono text-xs text-neutral-400"
      >
        <span>
          Showing {filteredItems.length} of {items.length} questions
          {normalizedQuery ? ` matching "${query.trim()}"` : ""}
        </span>
      </div>

      {/* Accordion List */}
      <div
        id="faq-results-panel"
        role="tabpanel"
        aria-labelledby={`faq-tab-${category}`}
      >
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/[0.08] bg-[#07080b] p-10 text-center">
            <h2 className="text-base font-semibold text-white">
              No exact matches found
            </h2>
            <p className="max-w-md text-sm text-neutral-400">
              Try clearing your filter or ask Eon 24/7 AI support directly
              inside our Discord server.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
              className="panel-btn-secondary mt-1 cursor-pointer rounded-xl px-4 py-2 text-xs font-medium transition-colors hover:border-white/25 hover:text-white"
            >
              Reset search &amp; filters
            </button>
          </div>
        ) : (
          <div className="border-t border-white/[0.08]">
            {filteredItems.map((item) => {
              const isOpen = Boolean(openIds[item.id]);
              return (
                <details
                  key={item.id}
                  open={isOpen}
                  onToggle={(e) => {
                    const nextOpen = e.currentTarget.open;
                    setOpenIds((prev) =>
                      prev[item.id] === nextOpen
                        ? prev
                        : { ...prev, [item.id]: nextOpen },
                    );
                  }}
                  className="eon-faq group border-b border-white/[0.08]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-medium tracking-[-0.015em] text-white [&::-webkit-details-marker]:hidden">
                    <div className="space-y-1">
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-blue-400">
                        {categoryLabelMap[item.category] ?? item.category}
                      </span>
                      <span className="block text-white">{item.question}</span>
                    </div>
                    <PlusIcon
                      className="h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-300 group-open:rotate-45 group-open:text-blue-400"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="max-w-3xl pb-6 text-sm leading-relaxed text-neutral-400">
                    {item.answer}
                  </p>
                </details>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
