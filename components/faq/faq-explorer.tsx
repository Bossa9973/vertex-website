"use client";

import { MagnifyingGlass, Plus, X } from "@phosphor-icons/react";
import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { FAQ_CATEGORIES, type FaqItem } from "@/lib/vertex-data";

export type FaqCategoryFilter = (typeof FAQ_CATEGORIES)[number]["id"];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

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
      map[cat.id] = cat.label.replace(/-/g, " ");
    }
    return map;
  }, []);

  return (
    <div className="space-y-6">
      {/* Search + Category Filter Bar */}
      <div className="plate-card space-y-4 p-4 sm:p-6">
        <div className="relative">
          <MagnifyingGlass
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-white/65"
            weight="regular"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search BOLTs, 72h renewal, Pterodactyl, sish, resellers, crypto payouts..."
            aria-label="Search frequently asked questions"
            className={cn(
              "h-11 w-full rounded-xl border border-[#272727] bg-black pr-11 pl-11 body-4 text-white placeholder:text-white/45 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus:border-white",
              FOCUS_RING,
            )}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search query"
              className={cn(
                "absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-white/65 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#1F1F1F] hover:text-white active:scale-[0.98]",
                FOCUS_RING,
              )}
            >
              <X className="h-4 w-4" weight="regular" aria-hidden="true" />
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
                    "inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 button-sm transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                    active
                      ? "border-white bg-white font-semibold text-black"
                      : "border-[#272727] bg-black text-white/65 hover:border-[#313131] hover:bg-[#1F1F1F] hover:text-white",
                    FOCUS_RING,
                  )}
                >
                  <span>{cat.label.replace(/-/g, " ")}</span>
                  <span
                    className={cn(
                      "font-mono caption-4 tabular-nums",
                      active ? "text-black/70" : "text-white/45",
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
              className={cn(
                "cursor-pointer rounded font-mono caption-4 font-medium text-white/65 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white active:scale-[0.98]",
                FOCUS_RING,
              )}
            >
              {allVisibleOpen ? "Collapse all" : "Expand all"}
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div
        aria-live="polite"
        className="flex items-center justify-between px-1 font-mono caption-4 text-white/65 tabular-nums"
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
          <div className="plate-card flex flex-col items-center justify-center gap-3 p-10 text-center">
            <h2 className="title-3 text-white">
              No exact matches found
            </h2>
            <p className="body-4 max-w-md text-white/65">
              Try clearing your filter or ask Eon 24/7 AI support directly
              inside our Discord server.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
              className={cn(
                "panel-btn-secondary button-sm mt-1 cursor-pointer px-4 py-2 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98]",
                FOCUS_RING,
              )}
            >
              Reset search &amp; filters
            </button>
          </div>
        ) : (
          <div className="border-t border-[#272727]">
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
                  className="eon-faq group border-b border-[#272727]"
                >
                  <summary
                    className={cn(
                      "flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-5 title-3 font-medium text-white [&::-webkit-details-marker]:hidden",
                      FOCUS_RING,
                    )}
                  >
                    <div className="space-y-1">
                      <span className="block font-mono caption-4 text-white/65">
                        {categoryLabelMap[item.category] ?? item.category}
                      </span>
                      <span className="block text-white">{item.question}</span>
                    </div>
                    <Plus
                      className="h-4 w-4 shrink-0 text-white/65 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-45 group-open:text-white"
                      weight="regular"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="body-4 max-w-3xl pb-6 text-white/65">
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
