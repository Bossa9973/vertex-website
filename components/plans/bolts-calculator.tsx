"use client";

import {
  ArrowPathIcon,
  MinusIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import { useMemo, useState } from "react";
import { BoltMark } from "@/components/vertex-logo";
import { cn, formatBolts, formatRamGb } from "@/lib/utils";
import {
  BOLTS_RULES,
  FREE_BOLTS_PLANS,
  VERTEX_LINKS,
  type PlatformPlan,
} from "@/lib/vertex-data";

type BoostLevel = 0 | 1 | 2;
type ChatQuest = "none" | "milestone";

const BOOST_OPTIONS: readonly {
  level: BoostLevel;
  label: string;
  bolts: number;
  note: string;
}[] = [
  { level: 0, label: "0 Boosts", bolts: 0, note: "None" },
  { level: 1, label: "1 Boost", bolts: 3000, note: "+3,000" },
  { level: 2, label: "2 Boosts", bolts: 5000, note: "+5,000" },
];

const CHAT_OPTIONS: readonly {
  id: ChatQuest;
  label: string;
  bolts: number;
  note: string;
}[] = [
  { id: "none", label: "No Chat Quest", bolts: 0, note: "0 BOLTs" },
  {
    id: "milestone",
    label: "Chat Milestone",
    bolts: 3000,
    note: "+3,000 (200–300 msgs)",
  },
];

export function BoltsCalculator({
  plans = FREE_BOLTS_PLANS,
}: {
  plans?: readonly PlatformPlan[];
}) {
  const [invites, setInvites] = useState<number>(15);
  const [boosts, setBoosts] = useState<BoostLevel>(0);
  const [chatQuest, setChatQuest] = useState<ChatQuest>("none");
  const [doubleEvent, setDoubleEvent] = useState<boolean>(false);

  const sortedPlans = useMemo(
    () => [...plans].sort((a, b) => a.bolts - b.bolts),
    [plans],
  );

  const inviteBolts = invites * BOLTS_RULES.boltsPerInvite;
  const boostBolts =
    BOOST_OPTIONS.find((opt) => opt.level === boosts)?.bolts ?? 0;
  const chatBolts =
    CHAT_OPTIONS.find((opt) => opt.id === chatQuest)?.bolts ?? 0;

  const baseBolts = inviteBolts + boostBolts + chatBolts;
  const multipliedBolts = doubleEvent ? baseBolts * 2 : baseBolts;
  const effectiveBolts = Math.min(multipliedBolts, BOLTS_RULES.accountCap);
  const isCapped = multipliedBolts > BOLTS_RULES.accountCap;

  const { unlockedPlan, nextPlan, progressPct, boltsToNext } = useMemo(() => {
    let highest: PlatformPlan | null = null;
    for (const plan of sortedPlans) {
      if (effectiveBolts >= plan.bolts) {
        highest = plan;
      }
    }

    const next = sortedPlans.find((plan) => plan.bolts > effectiveBolts) ?? null;

    // Monotonic progress across the 8,000 BOLTs cap so exact tier unlocks
    // never drop to 0% or step backwards when adding BOLTs.
    const capPct = Math.min(
      100,
      Math.max(0, Math.round((effectiveBolts / BOLTS_RULES.accountCap) * 100)),
    );

    return {
      unlockedPlan: highest,
      nextPlan: next,
      progressPct: next ? capPct : 100,
      boltsToNext: next ? next.bolts - effectiveBolts : 0,
    };
  }, [sortedPlans, effectiveBolts]);

  const resetCalculator = () => {
    setInvites(0);
    setBoosts(0);
    setChatQuest("none");
    setDoubleEvent(false);
  };

  const applyPreset = (
    nextInvites: number,
    nextBoosts: BoostLevel,
    nextChat: ChatQuest,
    nextDouble: boolean,
  ) => {
    setInvites(nextInvites);
    setBoosts(nextBoosts);
    setChatQuest(nextChat);
    setDoubleEvent(nextDouble);
  };

  const selectLadderTier = (targetBolts: number) => {
    const multiplier = doubleEvent ? 2 : 1;
    const nonInviteBolts = boostBolts + chatBolts;
    const requiredInviteBolts = targetBolts / multiplier - nonInviteBolts;
    const neededInvites = Math.max(
      0,
      Math.min(40, Math.ceil(requiredInviteBolts / BOLTS_RULES.boltsPerInvite)),
    );
    setInvites(neededInvites);
  };

  const invitesNeededForNext = Math.ceil(
    boltsToNext /
      (doubleEvent ? BOLTS_RULES.boltsPerInvite * 2 : BOLTS_RULES.boltsPerInvite),
  );

  return (
    <section
      id="calculator"
      aria-labelledby="bolts-calculator-heading"
      className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0c10]"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-white/[0.08] p-6 sm:p-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-wider text-amber-400">
            BOLTs Unlock Calculator
          </p>
          <h2
            id="bolts-calculator-heading"
            className="text-headline font-semibold tracking-tight text-white"
          >
            Estimate Your Free Ryzen 9 Tier
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-neutral-400">
            Combine valid Discord invites (200 BOLTs each), server boosts, active
            chat quests, and 2× events up to the{" "}
            <span className="font-mono font-medium text-amber-400">
              {formatBolts(BOLTS_RULES.accountCap)} BOLTs
            </span>{" "}
            account cap.
          </p>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => applyPreset(5, 0, "none", false)}
            className="cursor-pointer rounded-lg border border-white/[0.08] bg-black px-3 py-1.5 font-mono text-xs text-neutral-300 transition-colors hover:border-white/25 hover:text-white"
          >
            5 Invites (Nano)
          </button>
          <button
            type="button"
            onClick={() => applyPreset(0, 1, "none", false)}
            className="cursor-pointer rounded-lg border border-white/[0.08] bg-black px-3 py-1.5 font-mono text-xs text-neutral-300 transition-colors hover:border-white/25 hover:text-white"
          >
            1 Boost (Medium)
          </button>
          <button
            type="button"
            onClick={() => applyPreset(0, 2, "milestone", false)}
            className="cursor-pointer rounded-lg border border-white/[0.08] bg-black px-3 py-1.5 font-mono text-xs text-neutral-300 transition-colors hover:border-white/25 hover:text-white"
          >
            2 Boosts + Chat (Max)
          </button>
          <button
            type="button"
            onClick={resetCalculator}
            aria-label="Reset BOLTs calculator"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.08] bg-black px-3 py-1.5 font-mono text-xs text-neutral-400 transition-colors hover:border-white/25 hover:text-white"
          >
            <ArrowPathIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Split Layout */}
      <div className="grid grid-cols-1 divide-y divide-white/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left: Inputs */}
        <div className="divide-y divide-white/[0.08] lg:col-span-7">
          {/* 1. Invites */}
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="bolts-invites-range"
                className="text-sm font-semibold text-white"
              >
                Valid Discord Invites
              </label>
              <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
                <span className="text-neutral-300">
                  {invites} {invites === 1 ? "invite" : "invites"}
                </span>
                <span className="font-semibold text-amber-400">
                  +{formatBolts(inviteBolts)} BOLTs
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setInvites((v) => Math.max(0, v - 1))}
                disabled={invites <= 0}
                aria-label="Decrease Discord invites"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/[0.12] bg-black text-white transition-colors hover:border-white/30 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <MinusIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <input
                id="bolts-invites-range"
                type="range"
                min={0}
                max={40}
                step={1}
                value={invites}
                onChange={(e) => setInvites(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/[0.12] accent-amber-400"
              />
              <button
                type="button"
                onClick={() => setInvites((v) => Math.min(40, v + 1))}
                disabled={invites >= 40}
                aria-label="Increase Discord invites"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/[0.12] bg-black text-white transition-colors hover:border-white/30 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <PlusIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-neutral-500 tabular-nums">
              <span>0</span>
              <span>10 (2k)</span>
              <span>20 (4k)</span>
              <span>30 (6k)</span>
              <span>40 (8k)</span>
            </div>
            <p className="mt-3 text-xs text-neutral-400">
              Invited accounts must be &gt;3 months old and remain in{" "}
              <span className="font-mono text-neutral-200">discord.gg/freevps</span>.
            </p>
          </div>

          {/* 2. Server Boosts */}
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-white">
                Discord Server Boosts
              </span>
              <span className="font-mono text-xs font-semibold text-amber-400 tabular-nums">
                +{formatBolts(boostBolts)} BOLTs
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label="Discord server boosts"
              className="mt-3.5 grid grid-cols-3 gap-2.5"
            >
              {BOOST_OPTIONS.map((option) => {
                const active = boosts === option.level;
                return (
                  <button
                    key={option.level}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setBoosts(option.level)}
                    className={cn(
                      "flex cursor-pointer flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-colors",
                      active
                        ? "border-amber-400/60 bg-amber-400/10 text-white"
                        : "border-white/[0.08] bg-black text-neutral-400 hover:border-white/20 hover:text-white",
                    )}
                  >
                    <span className="text-xs font-semibold sm:text-sm">
                      {option.label}
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 font-mono text-[11px] tabular-nums",
                        active ? "text-amber-400" : "text-neutral-500",
                      )}
                    >
                      {option.note}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Chat Quest & 2x Event */}
          <div className="grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-white">
                  Chat Quest
                </span>
                <span className="font-mono text-xs font-semibold text-amber-400 tabular-nums">
                  +{formatBolts(chatBolts)}
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label="Chat activity milestone"
                className="mt-3.5 grid grid-cols-2 gap-2"
              >
                {CHAT_OPTIONS.map((option) => {
                  const active = chatQuest === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setChatQuest(option.id)}
                      className={cn(
                        "flex cursor-pointer flex-col items-start rounded-xl border px-3 py-2 text-left transition-colors",
                        active
                          ? "border-blue-500/60 bg-blue-500/10 text-white"
                          : "border-white/[0.08] bg-black text-neutral-400 hover:border-white/20 hover:text-white",
                      )}
                    >
                      <span className="text-xs font-semibold">
                        {option.label}
                      </span>
                      <span className="mt-0.5 font-mono text-[11px] text-neutral-400 tabular-nums">
                        {option.bolts > 0 ? "+3,000" : "0"}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 text-xs text-neutral-400">
                Awards 3,000 BOLTs at 200 or 300 messages when chat quests are
                enabled.
              </p>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-white">
                    2× Multiplier Event
                  </span>
                  <p className="text-xs leading-relaxed text-neutral-400">
                    Simulates scheduled double-BOLTs claim windows announced in
                    Discord.
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={doubleEvent}
                  aria-label="Toggle 2x BOLTs multiplier event"
                  onClick={() => setDoubleEvent((v) => !v)}
                  className={cn(
                    "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors",
                    doubleEvent
                      ? "border-amber-400 bg-amber-400"
                      : "border-white/20 bg-black",
                  )}
                >
                  <span
                    className={cn(
                      "inline-block h-4 w-4 rounded-full bg-white transition-transform",
                      doubleEvent ? "translate-x-6" : "translate-x-1",
                    )}
                  />
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-xs">
                <span className="text-neutral-400">Multiplier</span>
                <span
                  className={cn(
                    "font-semibold tabular-nums",
                    doubleEvent ? "text-amber-400" : "text-neutral-500",
                  )}
                >
                  {doubleEvent ? "2.0× active" : "1.0× standard"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Output Summary */}
        <div className="flex flex-col justify-between bg-black/50 p-6 sm:p-8 lg:col-span-5">
          <div className="space-y-6">
            <div className="border-b border-white/[0.08] pb-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                Effective Balance
              </p>
              <div className="mt-2 flex items-baseline gap-2.5">
                <BoltMark className="h-5 w-5 self-center" />
                <span className="font-mono text-4xl font-bold tracking-tight text-white tabular-nums">
                  {formatBolts(effectiveBolts)}
                </span>
                <span className="font-mono text-sm font-semibold text-amber-400">
                  BOLTs
                </span>
              </div>
              <p className="mt-1.5 font-mono text-xs text-neutral-400 tabular-nums">
                {doubleEvent
                  ? `Base ${formatBolts(baseBolts)} × 2 = ${formatBolts(multipliedBolts)} BOLTs`
                  : `${formatBolts(baseBolts)} / ${formatBolts(BOLTS_RULES.accountCap)} cap`}
                {isCapped ? " (capped at 8,000)" : ""}
              </p>
            </div>

            {/* Unlocked Tier Readout */}
            {unlockedPlan ? (
              <div className="space-y-3 border-b border-white/[0.08] pb-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                    Unlocked Tier
                  </span>
                  <span className="font-mono text-xs font-semibold text-amber-400 tabular-nums">
                    {formatBolts(unlockedPlan.bolts)} BOLTs
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    {unlockedPlan.name}
                  </h3>
                  <span className="font-mono text-xs text-neutral-500">
                    Ryzen 9 5950X
                  </span>
                </div>

                <dl className="grid grid-cols-3 divide-x divide-white/[0.08] border-t border-white/[0.08] pt-3 font-mono tabular-nums">
                  <div className="pr-2">
                    <dt className="text-[10px] uppercase text-neutral-500">
                      CPU
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-white">
                      {unlockedPlan.cpu} vCPU
                    </dd>
                  </div>
                  <div className="px-2">
                    <dt className="text-[10px] uppercase text-neutral-500">
                      DDR4
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-white">
                      {formatRamGb(unlockedPlan.ram_mb)}
                    </dd>
                  </div>
                  <div className="pl-2">
                    <dt className="text-[10px] uppercase text-neutral-500">
                      NVMe
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-white">
                      {unlockedPlan.disk_gb} GB
                    </dd>
                  </div>
                </dl>
              </div>
            ) : (
              <div className="space-y-1.5 border-b border-white/[0.08] pb-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                  No Tier Unlocked Yet
                </p>
                <p className="text-sm text-neutral-400">
                  Add{" "}
                  <span className="font-mono font-semibold text-amber-400 tabular-nums">
                    {formatBolts(boltsToNext)} BOLTs
                  </span>{" "}
                  ({invitesNeededForNext}{" "}
                  {invitesNeededForNext === 1 ? "invite" : "invites"}) to unlock{" "}
                  <span className="font-medium text-white">
                    {nextPlan?.name ?? "VPS Nano"}
                  </span>
                  .
                </p>
              </div>
            )}

            {/* Monotonic Cap Progress */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                {nextPlan ? (
                  <>
                    <span className="text-neutral-400">
                      Next:{" "}
                      <span className="font-medium text-white">
                        {nextPlan.name}
                      </span>{" "}
                      ({formatRamGb(nextPlan.ram_mb)})
                    </span>
                    <span className="font-mono font-semibold text-amber-400 tabular-nums">
                      +{formatBolts(boltsToNext)} ({invitesNeededForNext} inv)
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-medium text-emerald-400">
                      Maximum Free Tier Unlocked
                    </span>
                    <span className="font-mono font-semibold text-emerald-400 tabular-nums">
                      100% · 96 GB DDR4
                    </span>
                  </>
                )}
              </div>
              <div
                role="progressbar"
                aria-valuenow={progressPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="BOLTs progress toward 8,000 account cap"
                className="h-2 w-full overflow-hidden rounded-full bg-white/[0.08]"
              >
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-300",
                    nextPlan ? "bg-amber-400" : "bg-emerald-400",
                  )}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="panel-cta inline-flex h-10 items-center justify-center rounded-xl px-4 text-xs font-semibold transition-opacity hover:opacity-95 sm:text-sm"
            >
              Join Discord to Earn
            </a>
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="panel-btn-secondary inline-flex h-10 items-center justify-center rounded-xl px-4 text-xs font-medium transition-colors hover:border-white/25 hover:text-white sm:text-sm"
            >
              Open Panel
            </a>
          </div>
        </div>
      </div>

      {/* 10-Tier Ladder */}
      <div className="border-t border-white/[0.08] p-6 sm:p-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
            10-Tier Unlock Ladder (Click a tier to set required invites)
          </span>
          <span className="font-mono text-[11px] text-neutral-400 tabular-nums">
            {sortedPlans.filter((p) => effectiveBolts >= p.bolts).length} /{" "}
            {sortedPlans.length} unlocked
          </span>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-5 lg:grid-cols-10">
          {sortedPlans.map((plan) => {
            const isUnlocked = effectiveBolts >= plan.bolts;
            const isCurrent = unlockedPlan?.id === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => selectLadderTier(plan.bolts)}
                className={cn(
                  "flex cursor-pointer flex-col items-start px-3 py-2.5 text-left transition-colors",
                  isCurrent
                    ? "bg-amber-400/15 text-white"
                    : isUnlocked
                      ? "bg-surface text-neutral-200 hover:bg-raised"
                      : "bg-black text-neutral-500 hover:bg-plate hover:text-neutral-300",
                )}
              >
                <span className="truncate text-[11px] font-semibold">
                  {plan.name.replace("VPS ", "")}
                </span>
                <span
                  className={cn(
                    "font-mono text-[10px] tabular-nums",
                    isCurrent || isUnlocked ? "text-amber-400" : "text-neutral-500",
                  )}
                >
                  {formatRamGb(plan.ram_mb)}
                </span>
                <span className="font-mono text-[10px] text-neutral-500 tabular-nums">
                  {plan.bolts / 1000}k
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
