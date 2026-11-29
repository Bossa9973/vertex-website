"use client";

import { ChevronDown, Search, Sparkles, X } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { FAQ_CATEGORIES, type FaqItem } from "@/lib/vertex-data";

export type FaqCategoryFilter = (typeof FAQ_CATEGORIES)[number]["id"];

export function FaqExplorer({ items }: { items: readonly FaqItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FaqCategoryFilter>("all");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() =>
    items[0] ? { [items[0].id]: true } : {},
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

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allVisibleOpen =
    filteredItems.length > 0 && filteredItems.every((item) => Boolean(openIds[item.id]));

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
      <div className="plate-card space-y-4 p-4 sm:p-6">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-faint"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search BOLTs, 72h renewal, Pterodactyl, sish, resellers, crypto payouts..."
            aria-label="Search frequently asked questions"
            className="h-12 w-full rounded-control border border-line bg-surface pr-11 pl-11 text-sm text-text placeholder:text-faint transition-colors focus:border-accent focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search query"
              className="absolute top-1/2 right-3 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-capsule text-muted transition-colors hover:bg-raised hover:text-text"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="FAQ categories"
            className="flex flex-wrap gap-2"
          >
            {FAQ_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-capsule border px-3.5 py-1.5 text-xs font-semibold transition-all",
                    active
                      ? "border-accent bg-accent text-accent-contrast shadow-[0_0_20px_-6px_var(--v-glow-primary)]"
                      : "border-line bg-surface text-muted hover:border-line-strong hover:text-text",
                  )}
                >
                  <span>{cat.label}</span>
                  <span
                    className={cn(
                      "font-mono text-[10.5px]",
                      active ? "opacity-85" : "text-faint",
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
              className="cursor-pointer font-mono text-xs font-medium text-muted transition-colors hover:text-accent"
            >
              {allVisibleOpen ? "Collapse all" : "Expand all"}
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div
        aria-live="polite"
        className="flex items-center justify-between px-1 font-mono text-xs text-faint"
      >
        <span>
          Showing {filteredItems.length} of {items.length} questions
          {normalizedQuery ? ` matching "${query.trim()}"` : ""}
        </span>
      </div>

      {/* Accordion List */}
      {filteredItems.length === 0 ? (
        <div className="plate-card flex flex-col items-center justify-center gap-3 p-10 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-row border border-line bg-surface text-accent">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="text-base font-semibold text-text">
            No exact matches found
          </h2>
          <p className="max-w-md text-sm text-muted">
            Try clearing your filter or ask Eon 24/7 AI support directly inside our Discord server for an instant answer.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="mt-1 cursor-pointer rounded-capsule border border-line-strong bg-surface px-4 py-2 text-xs font-semibold text-text transition-colors hover:bg-raised"
          >
            Reset search &amp; filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const isOpen = Boolean(openIds[item.id]);
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;

            return (
              <div
                key={item.id}
                className={cn(
                  "overflow-hidden rounded-card border bg-plate transition-colors",
                  isOpen ? "border-line-strong" : "border-line hover:border-line-strong",
                )}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <div className="space-y-1.5">
                      <span className="inline-block rounded-capsule border border-line bg-surface px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-muted">
                        {categoryLabelMap[item.category] ?? item.category}
                      </span>
                      <span className="block text-base font-semibold tracking-[-0.015em] text-text">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-capsule border border-line bg-surface text-muted transition-transform duration-200",
                        isOpen && "rotate-180 border-accent/40 text-accent",
                      )}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="border-t border-line bg-surface/40 px-5 py-4 text-sm leading-relaxed text-muted sm:px-6 sm:py-5"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
