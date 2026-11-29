"use client";

import NumberFlow from "@number-flow/react";
import Link from "next/link";
import { useState } from "react";
import { BoltMark } from "@/components/vertex-logo";
import { cn } from "@/lib/utils";
import { BOLTS_RULES } from "@/lib/vertex-data";

const EARN_PILLARS = [
  {
    id: "invites",
    title: "Valid Discord Invites",
    highlight: "200 BOLTs / invite",
    detail:
      "5 to 40 valid members (account > 3 months) unlock 1,000 to 8,000 BOLTs.",
  },
  {
    id: "boosts",
    title: "Server Boosts",
    highlight: "3,000 – 5,000 BOLTs",
    detail:
      "1 active boost earns 3,000 BOLTs/mo (VPS Medium); 2 boosts earn 5,000 BOLTs/mo (VPS XXL).",
  },
  {
    id: "chat",
    title: "Chat Activity",
    highlight: "3,000 BOLTs / milestone",
    detail:
      "Hit 200 or 300 message milestones during active community chat quests.",
  },
  {
    id: "events",
    title: "2x Events & Drops",
    highlight: "2x Multiplier",
    detail:
      "Catch double-BOLTs windows, Happy Hour VPS drops, giveaways, and /redeem codes.",
  },
] as const;

const CAP_MILESTONES = [
  {
    id: "nano",
    invites: 5,
    label: "VPS Nano",
    bolts: 1000,
    ramGb: 13,
    cpu: 3,
    diskGb: 100,
    pct: 12.5,
  },
  {
    id: "medium",
    invites: 15,
    label: "VPS Medium",
    bolts: 3000,
    ramGb: 32,
    cpu: 8,
    diskGb: 300,
    pct: 37.5,
  },
  {
    id: "xl",
    invites: 20,
    label: "VPS XL",
    bolts: 4000,
    ramGb: 50,
    cpu: 10,
    diskGb: 400,
    pct: 50,
  },
  {
    id: "enterprise",
    invites: 40,
    label: "VPS Enterprise",
    bolts: 8000,
    ramGb: 96,
    cpu: 16,
    diskGb: 800,
    pct: 100,
  },
] as const;

export function BoltsSpotlight() {
  const [selectedId, setSelectedId] = useState<string>(CAP_MILESTONES[1].id);

  const activeMilestone =
    CAP_MILESTONES.find((m) => m.id === selectedId) ?? CAP_MILESTONES[1];

  return (
    <section
      aria-labelledby="bolts-spotlight-heading"
      className="relative border-t border-line py-24 sm:py-32"
    >
      <div className="container-page">
        <div
          data-reveal=""
          className="plate-card relative overflow-hidden border-t-blue-500/30 p-6 sm:p-10 lg:p-12"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-bolts">
                <BoltMark className="h-3.5 w-3.5" />
                <span>BOLTs Compute Economy</span>
              </span>
              <h2
                id="bolts-spotlight-heading"
                className="mt-3 text-headline font-semibold text-text"
              >
                Turn community activity into 96 GB of Ryzen 9 RAM.
              </h2>
              <p className="mt-3 text-lede text-muted">
                Every linked account can hold up to{" "}
                <strong className="font-semibold tabular-nums text-text">
                  {BOLTS_RULES.accountCap.toLocaleString("en-US")} BOLTs
                </strong>{" "}
                and deploy up to {BOLTS_RULES.maxActiveFreeInstances} active KVM
                instances — no billing card needed.
              </p>
            </div>

            <Link
              href="/plans#calculator"
              className="panel-cta inline-flex h-11 shrink-0 items-center self-start px-5 text-sm font-semibold transition-all hover:brightness-110 lg:self-auto"
            >
              Open BOLTs Calculator
            </Link>
          </div>

          {/* 4 Earning Methods (Clean Typographic Cards, Zero Square Icon Boxes) */}
          <div className="relative z-10 mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EARN_PILLARS.map((item) => (
              <div
                key={item.id}
                className="rounded-card border border-line bg-surface/75 p-5 transition-colors hover:border-line-strong"
              >
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums text-bolts">
                  <BoltMark className="h-3 w-3" />
                  <span>{item.highlight}</span>
                </div>
                <h3 className="mt-3 text-base font-semibold tracking-[-0.02em] text-text">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive 1,000–8,000 BOLTs Milestone Bar */}
          <div className="relative z-10 mt-8 rounded-card border border-line bg-surface/65 p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium text-muted">
                  Interactive account cap progression (non-transferable)
                </p>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="inline-flex items-center gap-1.5 font-mono text-lg font-semibold tabular-nums text-bolts">
                    <BoltMark className="h-4 w-4" />
                    <NumberFlow
                      value={activeMilestone.bolts}
                      locales="en-US"
                    />
                    <span>BOLTs</span>
                  </span>
                  <span className="font-mono text-xs tabular-nums text-text">
                    {activeMilestone.label} ({activeMilestone.ramGb} GB DDR4 /{" "}
                    {activeMilestone.cpu} vCPU / {activeMilestone.diskGb} GB NVMe)
                  </span>
                </div>
              </div>

              <span className="font-mono text-xs font-semibold tabular-nums text-muted">
                {activeMilestone.pct}% of 8,000 cap / 30-day renewal
              </span>
            </div>

            <div
              className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-raised"
              role="progressbar"
              aria-valuenow={activeMilestone.pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="BOLTs account cap progression"
            >
              <div
                className="h-full rounded-full transition-[width] duration-500 ease-out"
                style={{
                  width: `${activeMilestone.pct}%`,
                  background:
                    "linear-gradient(90deg, #2563eb 0%, #f59e0b 100%)",
                }}
              />
            </div>

            <div
              className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
              role="group"
              aria-label="Select BOLTs milestone"
            >
              {CAP_MILESTONES.map((milestone) => {
                const selected = milestone.id === activeMilestone.id;
                return (
                  <button
                    key={milestone.id}
                    type="button"
                    onClick={() => setSelectedId(milestone.id)}
                    aria-pressed={selected}
                    className={cn(
                      "cursor-pointer rounded-row border px-3.5 py-2.5 text-left transition-colors",
                      selected
                        ? "border-blue-500/70 bg-blue-950/30"
                        : "border-line bg-plate/80 hover:border-line-strong",
                    )}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold text-text">
                        {milestone.invites} inv / {milestone.label}
                      </span>
                      <span className="font-mono text-[11px] font-semibold tabular-nums text-bolts">
                        {milestone.bolts.toLocaleString("en-US")}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] tabular-nums text-muted">
                      {milestone.cpu}C / {milestone.ramGb} GB DDR4 ({milestone.pct}%)
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
