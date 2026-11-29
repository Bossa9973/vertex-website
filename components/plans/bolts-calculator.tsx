"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  HardDrive,
  MemoryStick,
  MessageSquare,
  RotateCcw,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import { VertexBoltIcon } from "@/components/vertex-logo";
import { cn, formatBolts, formatRamGb } from "@/lib/utils";
import {
  BOLTS_RULES,
  FREE_BOLTS_PLANS,
  VERTEX_LINKS,
  type PlatformPlan,
} from "@/lib/vertex-data";

type BoostLevel = 0 | 1 | 2;
type ChatMilestone = "none" | "200" | "300";

const BOOST_OPTIONS: readonly {
  level: BoostLevel;
  label: string;
  bolts: number;
  note: string;
}[] = [
  { level: 0, label: "0 Boosts", bolts: 0, note: "None" },
  { level: 1, label: "1 Boost", bolts: 3000, note: "+3,000 BOLTs" },
  { level: 2, label: "2 Boosts", bolts: 5000, note: "+5,000 BOLTs" },
];

const CHAT_OPTIONS: readonly {
  id: ChatMilestone;
  label: string;
  bolts: number;
  note: string;
}[] = [
  { id: "none", label: "None", bolts: 0, note: "0 BOLTs" },
  { id: "200", label: "200 msgs", bolts: 3000, note: "+3,000 BOLTs" },
  { id: "300", label: "300 msgs", bolts: 3000, note: "+3,000 BOLTs" },
];

export function BoltsCalculator({
  plans = FREE_BOLTS_PLANS,
}: {
  plans?: readonly PlatformPlan[];
}) {
  const [invites, setInvites] = useState<number>(15);
  const [boosts, setBoosts] = useState<BoostLevel>(0);
  const [chatMilestone, setChatMilestone] = useState<ChatMilestone>("none");
  const [doubleEvent, setDoubleEvent] = useState<boolean>(false);

  const sortedPlans = useMemo(
    () => [...plans].sort((a, b) => a.bolts - b.bolts),
    [plans],
  );

  const inviteBolts = invites * BOLTS_RULES.boltsPerInvite;
  const boostBolts =
    BOOST_OPTIONS.find((opt) => opt.level === boosts)?.bolts ?? 0;
  const chatBolts =
    CHAT_OPTIONS.find((opt) => opt.id === chatMilestone)?.bolts ?? 0;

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

    if (!next) {
      return {
        unlockedPlan: highest,
        nextPlan: null,
        progressPct: 100,
        boltsToNext: 0,
      };
    }

    const floor = highest?.bolts ?? 0;
    const span = Math.max(next.bolts - floor, 1);
    const pct = Math.min(
      100,
      Math.max(0, Math.round(((effectiveBolts - floor) / span) * 100)),
    );

    return {
      unlockedPlan: highest,
      nextPlan: next,
      progressPct: pct,
      boltsToNext: next.bolts - effectiveBolts,
    };
  }, [sortedPlans, effectiveBolts]);

  const resetCalculator = () => {
    setInvites(0);
    setBoosts(0);
    setChatMilestone("none");
    setDoubleEvent(false);
  };

  const applyPreset = (
    nextInvites: number,
    nextBoosts: BoostLevel,
    nextChat: ChatMilestone,
    nextDouble: boolean,
  ) => {
    setInvites(nextInvites);
    setBoosts(nextBoosts);
    setChatMilestone(nextChat);
    setDoubleEvent(nextDouble);
  };

  const invitesNeededForNext = Math.ceil(
    boltsToNext / (doubleEvent ? BOLTS_RULES.boltsPerInvite * 2 : BOLTS_RULES.boltsPerInvite),
  );

  return (
    <section
      id="calculator"
      aria-labelledby="bolts-calculator-heading"
      className="plate-card relative overflow-hidden p-6 sm:p-8 lg:p-10"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
        style={{ background: "var(--v-glow-secondary)" }}
      />

      {/* Section Header */}
      <div className="relative flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-capsule border border-bolts/25 bg-bolts-soft px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-bolts uppercase">
            <VertexBoltIcon className="h-3.5 w-3.5" />
            <span>Interactive BOLTs Unlock Calculator</span>
          </div>
          <h2
            id="bolts-calculator-heading"
            className="text-headline font-semibold tracking-tight text-text"
          >
            Calculate Your Free Ryzen 9 Tier
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
            Combine valid Discord invites, server boosts, chat activity milestones, and{" "}
            <span className="font-medium text-text">2× multiplier events</span> to see which
            AMD Ryzen 9 5950X KVM tier you unlock. Accounts cap at{" "}
            <span className="font-mono font-semibold text-bolts">
              {formatBolts(BOLTS_RULES.accountCap)} BOLTs
            </span>
            .
          </p>
        </div>

        {/* Quick presets */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => applyPreset(5, 0, "none", false)}
            className="cursor-pointer rounded-capsule border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-line-strong hover:text-text"
          >
            5 Invites (Nano)
          </button>
          <button
            type="button"
            onClick={() => applyPreset(0, 1, "none", false)}
            className="cursor-pointer rounded-capsule border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-line-strong hover:text-text"
          >
            1 Boost (Medium)
          </button>
          <button
            type="button"
            onClick={() => applyPreset(0, 2, "200", false)}
            className="cursor-pointer rounded-capsule border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-line-strong hover:text-text"
          >
            2 Boosts + Chat (Max)
          </button>
          <button
            type="button"
            onClick={resetCalculator}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-capsule border border-line bg-plate px-3 py-1.5 font-mono text-xs text-faint transition-colors hover:border-line-strong hover:text-text"
            aria-label="Reset BOLTs calculator"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="relative mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Controls */}
        <div className="space-y-6 lg:col-span-7">
          {/* 1. Discord Invites Slider */}
          <div className="rounded-card border border-line bg-surface/75 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="bolts-invites-range"
                className="flex items-center gap-2 text-sm font-semibold text-text"
              >
                <Users className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Valid Discord Invites</span>
              </label>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-semibold text-text tabular-nums">
                  {invites} {invites === 1 ? "invite" : "invites"}
                </span>
                <span className="rounded-capsule bg-bolts-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-bolts tabular-nums">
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
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-inset border border-line bg-plate font-mono text-sm font-semibold text-text transition-colors hover:border-line-strong disabled:cursor-not-allowed disabled:opacity-40"
              >
                −
              </button>
              <input
                id="bolts-invites-range"
                type="range"
                min={0}
                max={40}
                step={1}
                value={invites}
                onChange={(e) => setInvites(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-capsule bg-raised accent-bolts"
              />
              <button
                type="button"
                onClick={() => setInvites((v) => Math.min(40, v + 1))}
                disabled={invites >= 40}
                aria-label="Increase Discord invites"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-inset border border-line bg-plate font-mono text-sm font-semibold text-text transition-colors hover:border-line-strong disabled:cursor-not-allowed disabled:opacity-40"
              >
                +
              </button>
            </div>

            <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-faint tabular-nums">
              <span>0</span>
              <span>10 (2k)</span>
              <span>20 (4k)</span>
              <span>30 (6k)</span>
              <span>40 (8k)</span>
            </div>
            <p className="mt-3 text-xs text-muted">
              Invited accounts must be &gt;3 months old and stay in{" "}
              <span className="font-mono text-text">discord.gg/freevps</span>. Each valid
              invite awards <span className="font-mono font-medium text-bolts">200 BOLTs</span>.
            </p>
          </div>

          {/* 2. Server Boosts */}
          <div className="rounded-card border border-line bg-surface/75 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-text">
                <Sparkles className="h-4 w-4 text-bolts" aria-hidden="true" />
                <span>Discord Server Boosts</span>
              </div>
              <span className="font-mono text-xs font-semibold text-bolts tabular-nums">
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
                      "flex cursor-pointer flex-col items-start rounded-control border px-3.5 py-2.5 text-left transition-all",
                      active
                        ? "border-bolts/50 bg-bolts-soft text-text shadow-[inset_0_0_0_1px_var(--v-bolts)]"
                        : "border-line bg-plate text-muted hover:border-line-strong hover:text-text",
                    )}
                  >
                    <span className="text-xs font-semibold sm:text-sm">
                      {option.label}
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 font-mono text-[11px] tabular-nums",
                        active ? "font-semibold text-bolts" : "text-faint",
                      )}
                    >
                      {option.note}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-xs text-muted">
              Active monthly server boost rewards: 1 boost = 3,000 BOLTs (VPS Medium), 2
              boosts = 5,000 BOLTs (VPS XXL).
            </p>
          </div>

          {/* 3. Chat Activity Milestones & 2x Event Toggle */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Chat Milestones */}
            <div className="rounded-card border border-line bg-surface/75 p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-text">
                  <MessageSquare
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                  <span>Chat Milestone</span>
                </div>
                <span className="font-mono text-xs font-semibold text-bolts tabular-nums">
                  +{formatBolts(chatBolts)}
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label="Chat activity milestone"
                className="mt-3.5 grid grid-cols-3 gap-1.5"
              >
                {CHAT_OPTIONS.map((option) => {
                  const active = chatMilestone === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setChatMilestone(option.id)}
                      className={cn(
                        "flex cursor-pointer flex-col items-center justify-center rounded-row border px-2 py-2 text-center transition-all",
                        active
                          ? "border-accent/50 bg-accent/15 text-text"
                          : "border-line bg-plate text-muted hover:border-line-strong hover:text-text",
                      )}
                    >
                      <span className="text-xs font-semibold">{option.label}</span>
                      <span className="mt-0.5 font-mono text-[10px] text-faint tabular-nums">
                        {option.bolts > 0 ? "+3k" : "0"}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-muted">
                200 msgs or 300 msgs each grant 3,000 BOLTs when chat quests are enabled.
              </p>
            </div>

            {/* 2x Multiplier Event */}
            <div className="flex flex-col justify-between rounded-card border border-line bg-surface/75 p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm font-semibold text-text">
                    <Zap className="h-4 w-4 text-bolts" aria-hidden="true" />
                    <span>2× Multiplier Event</span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted">
                    Simulate scheduled double-BOLTs claim windows announced on Discord.
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={doubleEvent}
                  aria-label="Toggle 2x BOLTs multiplier event"
                  onClick={() => setDoubleEvent((v) => !v)}
                  className={cn(
                    "relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-capsule border transition-colors",
                    doubleEvent
                      ? "border-bolts bg-bolts"
                      : "border-line-strong bg-plate",
                  )}
                >
                  <span
                    className={cn(
                      "inline-block h-5 w-5 rounded-full bg-accent-contrast shadow-sm transition-transform",
                      doubleEvent ? "translate-x-6" : "translate-x-1",
                    )}
                  />
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-row border border-line bg-plate px-3 py-2 font-mono text-xs">
                <span className="text-muted">Event multiplier</span>
                <span
                  className={cn(
                    "font-semibold tabular-nums",
                    doubleEvent ? "text-bolts" : "text-faint",
                  )}
                >
                  {doubleEvent ? "2.0× ACTIVE" : "1.0× Standard"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live Result & Unlocked Tier */}
        <div className="flex flex-col justify-between rounded-card border border-line-strong bg-ground/70 p-6 lg:col-span-5">
          <div className="space-y-5">
            {/* Total BOLTs Readout */}
            <div className="flex items-start justify-between gap-3 border-b border-line pb-5">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-faint uppercase">
                  Effective Account Balance
                </p>
                <div className="mt-1.5 flex items-baseline gap-2.5">
                  <VertexBoltIcon className="h-6 w-6 self-center" />
                  <span className="font-mono text-4xl font-bold tracking-tight text-text tabular-nums sm:text-[42px]">
                    {formatBolts(effectiveBolts)}
                  </span>
                  <span className="font-mono text-sm font-semibold text-bolts">
                    BOLTs
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-xs text-muted tabular-nums">
                  {doubleEvent
                    ? `Base ${formatBolts(baseBolts)} × 2 = ${formatBolts(multipliedBolts)} BOLTs`
                    : `Subtotal ${formatBolts(baseBolts)} / ${formatBolts(BOLTS_RULES.accountCap)} max cap`}
                </p>
              </div>

              {isCapped && (
                <span className="inline-flex shrink-0 items-center rounded-capsule border border-warning/35 bg-bolts-soft px-2.5 py-1 font-mono text-[11px] font-semibold text-bolts">
                  8,000 Cap Reached
                </span>
              )}
            </div>

            {isCapped && (
              <div className="rounded-row border border-warning/30 bg-bolts-soft px-3.5 py-2.5 text-xs leading-relaxed text-text">
                <span className="font-semibold text-bolts">Account cap applied:</span>{" "}
                Vertex caps free accounts at{" "}
                <span className="font-mono font-semibold">8,000 BOLTs</span> (your inputs
                total{" "}
                <span className="font-mono font-semibold tabular-nums">
                  {formatBolts(multipliedBolts)}
                </span>{" "}
                BOLTs) — enough to deploy the flagship{" "}
                <span className="font-semibold">VPS Enterprise</span>.
              </div>
            )}

            {/* Highest Unlocked Tier Card */}
            {unlockedPlan ? (
              <div className="rounded-control border border-bolts/35 bg-plate p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-success uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Highest Unlocked Tier</span>
                  </span>
                  <span className="rounded-capsule bg-bolts-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-bolts tabular-nums">
                    {formatBolts(unlockedPlan.bolts)} BOLTs
                  </span>
                </div>

                <div className="mt-2.5 flex items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold tracking-tight text-text">
                    {unlockedPlan.name}
                  </h3>
                  <span className="font-mono text-xs text-faint">
                    AMD Ryzen 9 5950X
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3.5">
                  <div className="rounded-inset bg-surface/80 px-2.5 py-2">
                    <div className="flex items-center gap-1 text-[10px] font-medium text-faint uppercase">
                      <Cpu className="h-3 w-3 text-accent" aria-hidden="true" />
                      <span>CPU</span>
                    </div>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-text tabular-nums">
                      {unlockedPlan.cpu} vCPU
                    </p>
                  </div>
                  <div className="rounded-inset bg-surface/80 px-2.5 py-2">
                    <div className="flex items-center gap-1 text-[10px] font-medium text-faint uppercase">
                      <MemoryStick
                        className="h-3 w-3 text-accent"
                        aria-hidden="true"
                      />
                      <span>DDR4</span>
                    </div>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-text tabular-nums">
                      {formatRamGb(unlockedPlan.ram_mb)}
                    </p>
                  </div>
                  <div className="rounded-inset bg-surface/80 px-2.5 py-2">
                    <div className="flex items-center gap-1 text-[10px] font-medium text-faint uppercase">
                      <HardDrive
                        className="h-3 w-3 text-accent"
                        aria-hidden="true"
                      />
                      <span>NVMe</span>
                    </div>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-text tabular-nums">
                      {unlockedPlan.disk_gb} GB
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-control border border-line bg-plate p-4">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-faint uppercase">
                  No Tier Unlocked Yet
                </p>
                <p className="mt-1.5 text-sm text-muted">
                  Earn{" "}
                  <span className="font-mono font-semibold text-bolts tabular-nums">
                    {formatBolts(boltsToNext)} more BOLTs
                  </span>{" "}
                  ({invitesNeededForNext}{" "}
                  {invitesNeededForNext === 1 ? "invite" : "invites"}) to unlock{" "}
                  <span className="font-semibold text-text">
                    {nextPlan?.name ?? "VPS Nano"}
                  </span>{" "}
                  (3 vCPU · 13 GB DDR4 · 100 GB NVMe).
                </p>
              </div>
            )}

            {/* Progress to Next Tier */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                {nextPlan ? (
                  <>
                    <span className="text-muted">
                      Next tier:{" "}
                      <span className="font-semibold text-text">{nextPlan.name}</span>{" "}
                      <span className="font-mono text-faint">
                        ({formatRamGb(nextPlan.ram_mb)})
                      </span>
                    </span>
                    <span className="font-mono font-semibold text-bolts tabular-nums">
                      +{formatBolts(boltsToNext)} BOLTs ({invitesNeededForNext} inv)
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-medium text-success">
                      Maximum Free Tier Unlocked
                    </span>
                    <span className="font-mono font-semibold text-success tabular-nums">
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
                aria-label={
                  nextPlan
                    ? `Progress toward ${nextPlan.name}`
                    : "Maximum tier unlocked"
                }
                className="h-2.5 w-full overflow-hidden rounded-capsule bg-surface"
              >
                <div
                  className={cn(
                    "h-full rounded-capsule transition-all duration-300",
                    nextPlan ? "bg-bolts" : "bg-success",
                  )}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Direct CTAs */}
          <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-line pt-5 sm:grid-cols-2">
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-control bg-accent px-4 text-xs font-semibold text-accent-contrast shadow-[0_0_24px_-6px_var(--v-glow-primary)] transition-all hover:brightness-110 active:scale-[0.99] sm:text-[13px]"
            >
              <span>Join Discord to Earn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-control border border-line-strong bg-plate px-4 text-xs font-semibold text-text transition-colors hover:bg-surface sm:text-[13px]"
            >
              <span>Open Panel</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Interactive 10-Tier Ladder Strip */}
      <div className="relative mt-7 border-t border-line pt-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold tracking-wider text-faint uppercase">
            10-Tier Unlock Ladder (Click any tier to preview invites)
          </span>
          <span className="font-mono text-[11px] text-muted tabular-nums">
            {sortedPlans.filter((p) => effectiveBolts >= p.bolts).length} /{" "}
            {sortedPlans.length} tiers unlocked
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 lg:grid-cols-10">
          {sortedPlans.map((plan) => {
            const isUnlocked = effectiveBolts >= plan.bolts;
            const isCurrent = unlockedPlan?.id === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => {
                  setBoosts(0);
                  setChatMilestone("none");
                  setDoubleEvent(false);
                  setInvites(Math.min(40, plan.invites));
                }}
                className={cn(
                  "flex cursor-pointer flex-col items-start rounded-row border px-2.5 py-2 text-left transition-all",
                  isCurrent
                    ? "border-bolts bg-bolts-soft text-text shadow-[0_0_0_1px_var(--v-bolts)]"
                    : isUnlocked
                      ? "border-bolts/30 bg-surface/90 text-text hover:border-bolts/60"
                      : "border-line bg-plate/60 text-faint hover:border-line-strong hover:text-muted",
                )}
              >
                <span className="truncate text-[11px] font-semibold">
                  {plan.name.replace("VPS ", "")}
                </span>
                <span
                  className={cn(
                    "font-mono text-[10px] tabular-nums",
                    isCurrent || isUnlocked ? "text-bolts" : "text-faint",
                  )}
                >
                  {formatRamGb(plan.ram_mb)}
                </span>
                <span className="font-mono text-[10px] opacity-75 tabular-nums">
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
