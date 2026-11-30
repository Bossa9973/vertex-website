"use client";

import { ArrowsClockwise, Minus, Plus } from "@phosphor-icons/react";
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
  { id: "none", label: "No chat quest", bolts: 0, note: "0 BOLTs" },
  {
    id: "milestone",
    label: "Chat milestone",
    bolts: 3000,
    note: "+3,000 (200 to 300 msgs)",
  },
];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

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
      className="panel-surface scroll-mt-28 overflow-hidden"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-[#272727] p-6 sm:p-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1.5">
          <p className="font-mono caption-4 text-white/65">
            ./calculator · BOLTs unlock calculator
          </p>
          <h2
            id="bolts-calculator-heading"
            className="heading-2 text-white"
          >
            Estimate your free Ryzen 9 tier
          </h2>
          <p className="body-4 max-w-2xl text-white/65">
            Combine valid Discord invites (200 BOLTs each), server boosts, active
            chat quests, and 2× events up to the{" "}
            <span className="font-mono font-medium text-white tabular-nums">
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
            className={cn(
              "cursor-pointer rounded-lg border border-[#272727] bg-black px-3 py-1.5 font-mono caption-4 text-white/75 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] hover:text-white active:scale-[0.98]",
              FOCUS_RING,
            )}
          >
            5 Invites (Nano)
          </button>
          <button
            type="button"
            onClick={() => applyPreset(0, 1, "none", false)}
            className={cn(
              "cursor-pointer rounded-lg border border-[#272727] bg-black px-3 py-1.5 font-mono caption-4 text-white/75 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] hover:text-white active:scale-[0.98]",
              FOCUS_RING,
            )}
          >
            1 Boost (Medium)
          </button>
          <button
            type="button"
            onClick={() => applyPreset(0, 2, "milestone", false)}
            className={cn(
              "cursor-pointer rounded-lg border border-[#272727] bg-black px-3 py-1.5 font-mono caption-4 text-white/75 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] hover:text-white active:scale-[0.98]",
              FOCUS_RING,
            )}
          >
            2 Boosts + Chat (Max)
          </button>
          <button
            type="button"
            onClick={resetCalculator}
            aria-label="Reset BOLTs calculator"
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#272727] bg-black px-3 py-1.5 font-mono caption-4 text-white/65 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] hover:text-white active:scale-[0.98]",
              FOCUS_RING,
            )}
          >
            <ArrowsClockwise className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Split Layout */}
      <div className="grid grid-cols-1 divide-y divide-[#272727] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left: Inputs */}
        <div className="min-w-0 divide-y divide-[#272727] lg:col-span-7">
          {/* 1. Invites */}
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="bolts-invites-range"
                className="title-4 text-white"
              >
                Valid Discord invites
              </label>
              <div className="flex items-center gap-3 font-mono caption-4 tabular-nums">
                <span className="text-white/75">
                  {invites} {invites === 1 ? "invite" : "invites"}
                </span>
                <span className="font-semibold text-white">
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
                className={cn(
                  "flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#272727] bg-black text-white transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40",
                  FOCUS_RING,
                )}
              >
                <Minus className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
              </button>
              <input
                id="bolts-invites-range"
                type="range"
                min={0}
                max={40}
                step={1}
                value={invites}
                onChange={(e) => setInvites(Number(e.target.value))}
                className={cn(
                  "h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#272727] accent-white",
                  FOCUS_RING,
                )}
              />
              <button
                type="button"
                onClick={() => setInvites((v) => Math.min(40, v + 1))}
                disabled={invites >= 40}
                aria-label="Increase Discord invites"
                className={cn(
                  "flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#272727] bg-black text-white transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40",
                  FOCUS_RING,
                )}
              >
                <Plus className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-2.5 flex items-center justify-between font-mono caption-4 text-white/45 tabular-nums">
              <span>0</span>
              <span>10 (2k)</span>
              <span>20 (4k)</span>
              <span>30 (6k)</span>
              <span>40 (8k)</span>
            </div>
            <p className="mt-3 caption-4 text-white/65">
              Invited accounts must be older than 3 months and remain in{" "}
              <span className="font-mono text-white">discord.gg/freevps</span>.
            </p>
          </div>

          {/* 2. Server Boosts */}
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <span className="title-4 text-white">
                Discord server boosts
              </span>
              <span className="font-mono caption-4 font-semibold text-white tabular-nums">
                +{formatBolts(boostBolts)} BOLTs
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label="Discord server boosts"
              className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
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
                      "flex cursor-pointer flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                      active
                        ? "border-white bg-white text-black"
                        : "border-[#272727] bg-black text-white/65 hover:border-[#313131] hover:bg-[#1F1F1F] hover:text-white",
                      FOCUS_RING,
                    )}
                  >
                    <span className="title-4">
                      {option.label}
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 font-mono caption-4 tabular-nums",
                        active ? "text-black/70" : "text-white/45",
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
          <div className="grid grid-cols-1 divide-y divide-[#272727] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="min-w-0 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <span className="title-4 text-white">
                  Chat quest
                </span>
                <span className="font-mono caption-4 font-semibold text-white tabular-nums">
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
                        "flex cursor-pointer flex-col items-start rounded-xl border px-3 py-2 text-left transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                        active
                          ? "border-white bg-white text-black"
                          : "border-[#272727] bg-black text-white/65 hover:border-[#313131] hover:bg-[#1F1F1F] hover:text-white",
                        FOCUS_RING,
                      )}
                    >
                      <span className="caption-3 font-semibold">
                        {option.label}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 font-mono caption-4 tabular-nums",
                          active ? "text-black/70" : "text-white/45",
                        )}
                      >
                        {option.bolts > 0 ? "+3,000" : "0"}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 caption-4 text-white/65">
                Awards 3,000 BOLTs at 200 or 300 messages when chat quests are
                enabled.
              </p>
            </div>

            <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="title-4 text-white">
                    2× multiplier event
                  </span>
                  <p className="caption-4 leading-relaxed text-white/65">
                    Simulates scheduled double BOLTs claim windows announced in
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
                    "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                    doubleEvent
                      ? "border-white bg-white"
                      : "border-[#313131] bg-black",
                    FOCUS_RING,
                  )}
                >
                  <span
                    className={cn(
                      "inline-block h-4 w-4 rounded-full transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      doubleEvent
                        ? "translate-x-6 bg-black"
                        : "translate-x-1 bg-white",
                    )}
                  />
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#272727] pt-3 font-mono caption-4">
                <span className="text-white/65">Multiplier</span>
                <span
                  className={cn(
                    "font-semibold tabular-nums",
                    doubleEvent ? "text-white" : "text-white/45",
                  )}
                >
                  {doubleEvent ? "2.0× active" : "1.0× standard"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Output Summary */}
        <div className="flex min-w-0 flex-col justify-between bg-[#000000] p-6 sm:p-8 lg:col-span-5">
          <div className="space-y-6">
            <div className="border-b border-[#272727] pb-5">
              <p className="font-mono caption-4 text-white/65">
                Effective balance
              </p>
              <div className="mt-2 flex items-baseline gap-2.5">
                <BoltMark className="h-5 w-5 self-center text-white" />
                <span className="font-mono text-4xl font-bold tracking-tight text-white tabular-nums">
                  {formatBolts(effectiveBolts)}
                </span>
                <span className="font-mono body-4 font-semibold text-white/75">
                  BOLTs
                </span>
              </div>
              <p className="mt-1.5 font-mono caption-4 text-white/65 tabular-nums">
                {doubleEvent
                  ? `Base ${formatBolts(baseBolts)} × 2 = ${formatBolts(multipliedBolts)} BOLTs`
                  : `${formatBolts(baseBolts)} / ${formatBolts(BOLTS_RULES.accountCap)} cap`}
                {isCapped ? " (capped at 8,000)" : ""}
              </p>
            </div>

            {/* Unlocked Tier Readout */}
            {unlockedPlan ? (
              <div className="space-y-3 border-b border-[#272727] pb-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono caption-4 font-semibold text-white">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
                    />
                    <span>Unlocked tier</span>
                  </span>
                  <span className="font-mono caption-4 font-semibold text-white tabular-nums">
                    {formatBolts(unlockedPlan.bolts)} BOLTs
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="title-1 text-white">
                    {unlockedPlan.name}
                  </h3>
                  <span className="font-mono caption-4 text-white/45">
                    Ryzen 9 5950X
                  </span>
                </div>

                <dl className="grid grid-cols-3 divide-x divide-[#272727] border-t border-[#272727] pt-3 font-mono tabular-nums">
                  <div className="pr-2">
                    <dt className="caption-4 text-white/45">
                      CPU
                    </dt>
                    <dd className="mt-0.5 title-4 text-white">
                      {unlockedPlan.cpu} vCPU
                    </dd>
                  </div>
                  <div className="px-2">
                    <dt className="caption-4 text-white/45">
                      DDR4
                    </dt>
                    <dd className="mt-0.5 title-4 text-white">
                      {formatRamGb(unlockedPlan.ram_mb)}
                    </dd>
                  </div>
                  <div className="pl-2">
                    <dt className="caption-4 text-white/45">
                      NVMe
                    </dt>
                    <dd className="mt-0.5 title-4 text-white">
                      {unlockedPlan.disk_gb} GB
                    </dd>
                  </div>
                </dl>
              </div>
            ) : (
              <div className="space-y-1.5 border-b border-[#272727] pb-5">
                <p className="font-mono caption-4 text-white/65">
                  No tier unlocked yet
                </p>
                <p className="body-4 text-white/65">
                  Add{" "}
                  <span className="font-mono font-semibold text-white tabular-nums">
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
              <div className="flex items-center justify-between gap-2 caption-4">
                {nextPlan ? (
                  <>
                    <span className="text-white/65">
                      Next:{" "}
                      <span className="font-medium text-white">
                        {nextPlan.name}
                      </span>{" "}
                      ({formatRamGb(nextPlan.ram_mb)})
                    </span>
                    <span className="font-mono font-semibold text-white tabular-nums">
                      +{formatBolts(boltsToNext)} ({invitesNeededForNext} inv)
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-medium text-white">
                      Maximum free tier unlocked
                    </span>
                    <span className="font-mono font-semibold text-white tabular-nums">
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
                className="h-2 w-full overflow-hidden rounded-full bg-[#272727]"
              >
                <div
                  className="h-full rounded-full bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#272727] pt-5 sm:grid-cols-2">
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "panel-cta button-md inline-flex h-10 items-center justify-center px-4 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98]",
                FOCUS_RING,
              )}
            >
              Join Discord to earn
            </a>
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "panel-btn-secondary button-md inline-flex h-10 items-center justify-center px-4 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98]",
                FOCUS_RING,
              )}
            >
              Open Panel
            </a>
          </div>
        </div>
      </div>

      {/* 10 Tier Ladder */}
      <div className="border-t border-[#272727] p-6 sm:p-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono caption-4 text-white/65">
            10 tier unlock ladder (click a tier to set required invites)
          </span>
          <span className="font-mono caption-4 text-white/65 tabular-nums">
            {sortedPlans.filter((p) => effectiveBolts >= p.bolts).length} /{" "}
            {sortedPlans.length} unlocked
          </span>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#272727] bg-[#272727] sm:grid-cols-5 lg:grid-cols-10">
          {sortedPlans.map((plan) => {
            const isUnlocked = effectiveBolts >= plan.bolts;
            const isCurrent = unlockedPlan?.id === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => selectLadderTier(plan.bolts)}
                className={cn(
                  "flex cursor-pointer flex-col items-start px-3 py-2.5 text-left transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                  isCurrent
                    ? "bg-white text-black"
                    : isUnlocked
                      ? "bg-[#1F1F1F] text-white hover:bg-[#313131]"
                      : "bg-black text-white/45 hover:bg-[#181818] hover:text-white/75",
                  FOCUS_RING,
                )}
              >
                <span className="truncate caption-3 font-semibold">
                  {plan.name.replace("VPS ", "")}
                </span>
                <span
                  className={cn(
                    "font-mono caption-4 tabular-nums",
                    isCurrent
                      ? "font-semibold text-black/80"
                      : isUnlocked
                        ? "text-white/75"
                        : "text-white/45",
                  )}
                >
                  {formatRamGb(plan.ram_mb)}
                </span>
                <span
                  className={cn(
                    "font-mono caption-4 tabular-nums",
                    isCurrent ? "text-black/65" : "text-white/45",
                  )}
                >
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
