"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, HelpCircle, Search } from "lucide-react";
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  VERTEX_LINKS,
  type FaqItem,
} from "@/lib/vertex-data";
import { BrandIcon, SpotlightSurface } from "./VertexWebGLPrimitives";

export function VertexV2Faq({
  items = FAQ_ITEMS,
}: {
  items?: readonly FaqItem[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const catMatch = category === "all" || item.category === category;
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [items, query, category]);

  return (
    <>
      <section className="pt-32 md:pt-36 pb-14 border-b border-neutral-900">
        <div className="vx-container text-center max-w-[740px]">
          <span className="vx-section-tag mb-5">
            <HelpCircle className="w-3.5 h-3.5 text-blue-400" />
            Knowledge Base
          </span>
          <h1 className="vx-heading-hero vx-h1 mb-4">Questions? Answers.</h1>
          <p className="text-[16px] text-neutral-400 leading-relaxed mb-8">
            Everything you need to know about BOLTs, 72-hour renewals, Dedicated
            IPv4 plans, 1-click Pterodactyl, Zero-IPv4 SSH, and crypto
            reselling.
          </p>

          <div className="relative max-w-[520px] mx-auto mb-7">
            <Search className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search BOLTs, 72h check, Pterodactyl, Windows, payouts..."
              className="w-full rounded-full border border-neutral-800 bg-neutral-950 py-3 pl-11 pr-5 text-[14.5px] text-white outline-none focus:border-blue-500/70 placeholder:text-neutral-500 transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium border transition-colors cursor-pointer ${
                  category === cat.id
                    ? "bg-white text-black border-white"
                    : "bg-neutral-950 text-neutral-400 border-neutral-800 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="vx-container-sm space-y-3">
          {filtered.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.id}
                className="vx-faq-item"
                data-open={isOpen ? "true" : "false"}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left bg-transparent border-0 cursor-pointer"
                >
                  <span className="text-[15.5px] font-medium text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 text-white" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-2 text-[14.5px] text-neutral-400 leading-relaxed border-t border-neutral-800/80">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-10 text-center text-neutral-400">
              No answers matched &ldquo;{query}&rdquo;. Ask Eon 24/7 on Discord.
            </div>
          )}

          <SpotlightSurface className="p-6 mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <BrandIcon slug="discord" alt="Discord" className="w-6 h-6" />
              <div>
                <div className="text-[15px] font-semibold text-white">
                  Still have a question?
                </div>
                <div className="text-[13px] text-neutral-400">
                  Eon AI and human support respond 24/7 on discord.gg/freevps.
                </div>
              </div>
            </div>
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="vx-btn-primary vx-btn-primary-sm shrink-0"
            >
              Ask on Discord
            </a>
          </SpotlightSurface>
        </div>
      </section>
    </>
  );
}
