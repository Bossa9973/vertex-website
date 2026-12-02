"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  VERTEX_LINKS,
  type FaqItem,
} from "@/lib/vertex-data";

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
      <section className="p-6 md:p-10 border-b border-[rgba(255,255,255,0.08)]">
        <div className="max-w-[720px]">
          <span className="eyebrow-tag">KNOWLEDGE BASE</span>
          <h1 className="vx-heading-hero vx-h1 mb-4">Questions? Answers.</h1>
          <p className="text-[15.5px] text-[#A1A1AA] leading-relaxed mb-7">
            Everything you need to know about BOLTs, 72-hour renewals, Dedicated
            IPv4 plans, 1-click Pterodactyl, Zero-IPv4 SSH, and crypto
            reselling.
          </p>

          <div className="relative max-w-[520px] mb-5">
            <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search BOLTs, 72h check, Pterodactyl, Windows, payouts..."
              className="w-full rounded-[4px] border border-[rgba(255,255,255,0.16)] bg-[#0B0B0D] py-2.5 pl-10 pr-4 text-[14px] text-[#F4F4F5] outline-none focus:border-[#F4F4F5] placeholder:text-[#71717A] transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3 py-1.5 rounded-[4px] vx-mono text-[11.5px] uppercase tracking-[0.06em] border transition-colors cursor-pointer ${
                  category === cat.id
                    ? "bg-[#F4F4F5] text-[#060607] border-[#F4F4F5] font-medium"
                    : "bg-[#0B0B0D] text-[#A1A1AA] border-[rgba(255,255,255,0.12)] hover:text-[#F4F4F5]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="divide-y divide-[rgba(255,255,255,0.08)]">
        {filtered.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.id} className="bg-[#060607]">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full px-6 md:px-10 py-5 flex items-center justify-between gap-4 text-left bg-transparent border-0 cursor-pointer hover:bg-[#0B0B0D] transition-colors"
              >
                <span className="text-[15.5px] font-medium text-[#F4F4F5]">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#71717A] shrink-0 transition-transform duration-150 ${isOpen ? "rotate-180 text-[#F4F4F5]" : ""}`}
                />
              </button>
              {isOpen && (
                <div className="px-6 md:px-10 pb-6 pt-1 text-[14.5px] text-[#A1A1AA] leading-relaxed max-w-[820px]">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="p-10 text-center text-[14px] text-[#A1A1AA]">
            No answers matched &ldquo;{query}&rdquo;. Ask Eon 24/7 on Discord.
          </div>
        )}

        <div className="bg-[#0B0B0D] p-6 md:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="text-[15px] font-semibold text-[#F4F4F5]">
              Still have a question?
            </div>
            <div className="text-[13.5px] text-[#A1A1AA]">
              Eon AI and engineering support respond 24/7 on discord.gg/freevps.
            </div>
          </div>
          <a
            href={VERTEX_LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary vx-btn-primary-sm shrink-0"
          >
            Ask on Discord
          </a>
        </div>
      </section>
    </>
  );
}
