"use client";

import { ArrowRight, Clock, Coins, Minus, Plus } from "@phosphor-icons/react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { BoltMark } from "@/components/vertex-logo";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn, formatBolts, formatRamGb } from "@/lib/utils";
import {
  BOLTS_RULES,
  FALLBACK_PAID_PLANS,
  FREE_BOLTS_PLANS,
  type PlatformPlan,
  VERTEX_LINKS,
} from "@/lib/vertex-data";

type BoostCount = 0 | 1 | 2;

const BOOST_TIERS: readonly {
  count: BoostCount;
  label: string;
  bolts: number;
  perk: string;
}[] = [
  { count: 0, label: "0 boosts", bolts: 0, perk: "Invites only" },
  { count: 1, label: "1 boost", bolts: 3000, perk: "32 GB monthly" },
  { count: 2, label: "2 boosts", bolts: 5000, perk: "64 GB monthly" },
];

const CHAT_QUEST_MILESTONE_BOLTS = 3000;
const MAX_CHAT_QUESTS = 2;

const TIER_MILESTONES = [
  { ram: "13 GB", bolts: 1000 },
  { ram: "32 GB", bolts: 3000 },
  { ram: "64 GB", bolts: 5000 },
  { ram: "96 GB", bolts: 8000 },
] as const;

export function HonestModelBand() {
  const { data } = useVertexCatalog();
  const [invites, setInvites] = useState<number>(5);
  const [boosts, setBoosts] = useState<BoostCount>(0);
  const [chatQuests, setChatQuests] = useState<number>(0);

  const sortedPlans = useMemo(() => {
    const source =
      data.platform_plans.length > 0 ? data.platform_plans : FREE_BOLTS_PLANS;
    return [...source].sort((a, b) => a.bolts - b.bolts);
  }, [data.platform_plans]);

  const lowestPaidPrice = useMemo(() => {
    const source =
      data.paid_plans.length > 0 ? data.paid_plans : FALLBACK_PAID_PLANS;
    return Math.min(...source.map((plan) => plan.price_usd));
  }, [data.paid_plans]);

  const inviteBolts = invites * BOLTS_RULES.boltsPerInvite;
  const boostBolts =
    BOOST_TIERS.find((tier) => tier.count === boosts)?.bolts ?? 0;
  const chatBolts = chatQuests * CHAT_QUEST_MILESTONE_BOLTS;
  const rawBolts = inviteBolts + boostBolts + chatBolts;
  const earnedBolts = Math.min(rawBolts, BOLTS_RULES.accountCap);
  const isCapped = rawBolts > BOLTS_RULES.accountCap;

  const { unlockedPlan, nextPlan, progressRatio, progressPct } = useMemo(() => {
    let highest: PlatformPlan | null = null;
    for (const plan of sortedPlans) {
      if (earnedBolts >= plan.bolts) {
        highest = plan;
      }
    }
    const next = sortedPlans.find((plan) => plan.bolts > earnedBolts) ?? null;
    const ratio = Math.min(1, Math.max(0, earnedBolts / BOLTS_RULES.accountCap));

    return {
      unlockedPlan: highest,
      nextPlan: next,
      progressRatio: ratio,
      progressPct: Math.round(ratio * 100),
    };
  }, [earnedBolts, sortedPlans]);

  const nanoPlan = sortedPlans[0];
  const boltsNeededForNano = nanoPlan
    ? Math.max(0, nanoPlan.bolts - earnedBolts)
    : 1000;
  const invitesRatio = invites / 40;
  const chatRatio = chatQuests / MAX_CHAT_QUESTS;

  return (
    <section
      id="economics"
      aria-labelledby="honest-model-heading"
      className="relative scroll-mt-24 overflow-x-hidden bg-black py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0"
      />

      <div className="container-page relative z-10">
        <ScrollReveal>
          <p className="caption-4 font-mono text-neutral-400">./economics</p>

          <div className="mt-3 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left 7 Columns: Heading, Explanation & Interactive BOLTs Calculator */}
            <div className="min-w-0 lg:col-span-7">
              <h2 id="honest-model-heading" className="heading-2 text-white">
                Why is it free?
              </h2>
              <p className="body-3 mt-4 max-w-[65ch] text-[#A3A3A3]">
                Community BOLTs allocate bare metal capacity while active
                browser verification and commercial IPv4 clusters fund AMD Ryzen
                9 5950X hardware.
              </p>

              {/* Interactive BOLTs Calculator */}
              <div className="mt-8 rounded-2xl border border-[#272727] bg-[#181818] p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#272727] pb-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <BoltMark className="h-4 w-4 text-white" />
                      <span className="caption-4 font-mono text-[#A3A3A3]">
                        Interactive BOLTs calculator
                      </span>
                    </div>
                    <h3 className="title-2 mt-2 text-white">
                      Estimate your free Ryzen 9 tier
                    </h3>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="caption-4 font-mono text-[#A3A3A3]">
                      Total earned balance
                    </span>
                    <div className="mt-1 flex items-baseline gap-2 sm:justify-end">
                      <span className="heading-3 font-mono tabular-nums text-white">
                        {formatBolts(earnedBolts)}
                      </span>
                      <span className="caption-3 font-mono text-[#A3A3A3]">
                        BOLTs
                      </span>
                    </div>
                    {isCapped ? (
                      <span className="caption-5 font-mono tabular-nums text-[#A3A3A3]">
                        Capped at {formatBolts(BOLTS_RULES.accountCap)} BOLTs
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Controls: Invites, Discord Server Boosts, Active Chat Quests */}
                <div className="mt-6 space-y-6">
                  {/* 1. Valid Discord Invites */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="home-bolts-invites"
                        className="title-4 text-white"
                      >
                        Valid Discord invites
                      </label>
                      <span className="caption-4 font-mono tabular-nums text-[#A3A3A3]">
                        <span className="text-white">{invites}</span>{" "}
                        {invites === 1 ? "invite" : "invites"} · +
                        {formatBolts(inviteBolts)} BOLTs
                      </span>
                    </div>
                    <p className="caption-5 mt-1 text-[#A3A3A3]">
                      200 BOLTs per invited Discord account older than 3 months.
                    </p>

                    <div className="mt-3 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setInvites((prev) => Math.max(0, prev - 1))
                        }
                        disabled={invites <= 0}
                        aria-label="Decrease valid Discord invites"
                        className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#272727] bg-[#000000] text-white transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Minus
                          className="h-4 w-4 text-[#A3A3A3]"
                          weight="regular"
                          aria-hidden="true"
                        />
                      </button>

                      <div className="relative flex h-8 w-full items-center">
                        <div className="pointer-events-none h-2 w-full overflow-hidden rounded-lg bg-[#313131]">
                          <div
                            className="h-full w-full origin-left bg-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                            style={{ transform: `scaleX(${invitesRatio})` }}
                          />
                        </div>
                        <input
                          id="home-bolts-invites"
                          type="range"
                          min={0}
                          max={40}
                          step={1}
                          value={invites}
                          onChange={(e) => setInvites(Number(e.target.value))}
                          className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent accent-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setInvites((prev) => Math.min(40, prev + 1))
                        }
                        disabled={invites >= 40}
                        aria-label="Increase valid Discord invites"
                        className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#272727] bg-[#000000] text-white transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Plus
                          className="h-4 w-4 text-[#A3A3A3]"
                          weight="regular"
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between caption-5 font-mono tabular-nums text-[#A3A3A3]">
                      <span>0</span>
                      <span>10</span>
                      <span>20</span>
                      <span>30</span>
                      <span>40 max</span>
                    </div>
                  </div>

                  {/* 2. Discord Server Boosts (Highlighted Monthly Perk) */}
                  <div className="rounded-xl border border-[#272727] bg-[#131209] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="title-4 text-white">
                        Discord server boosts
                      </span>
                      <span className="caption-4 font-mono tabular-nums text-white">
                        +{formatBolts(boostBolts)} BOLTs monthly
                      </span>
                    </div>
                    <p className="caption-5 mt-1 text-[#A3A3A3]">
                      Monthly boost perk: earn 3,000 to 5,000 BOLTs every 30
                      days on discord.gg/freevps with zero invite grinding.
                    </p>

                    <div
                      role="radiogroup"
                      aria-label="Discord server boosts"
                      className="mt-3 grid grid-cols-3 gap-2 rounded-2xl border border-[#272727] bg-[#000000] p-2"
                    >
                      {BOOST_TIERS.map((tier) => {
                        const active = boosts === tier.count;
                        return (
                          <button
                            key={tier.count}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setBoosts(tier.count)}
                            className={cn(
                              "flex min-w-0 cursor-pointer flex-col items-start rounded-lg px-3 py-2 text-left transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000]",
                              active
                                ? "bg-white text-black"
                                : "bg-[#181818] text-[#A3A3A3] hover:bg-[#1F1F1F] hover:text-white",
                            )}
                          >
                            <span className="button-sm">{tier.label}</span>
                            <span
                              className={cn(
                                "caption-5 mt-1 font-mono tabular-nums",
                                active ? "text-black/75" : "text-[#A3A3A3]",
                              )}
                            >
                              +{formatBolts(tier.bolts)}
                            </span>
                            <span
                              className={cn(
                                "caption-5 mt-0.5 hidden sm:block",
                                active ? "text-black/70" : "text-neutral-500",
                              )}
                            >
                              {tier.perk}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Active Chat Quests */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="home-bolts-quests"
                        className="title-4 text-white"
                      >
                        Active chat quests
                      </label>
                      <span className="caption-4 font-mono tabular-nums text-[#A3A3A3]">
                        <span className="text-white">{chatQuests}</span>{" "}
                        {chatQuests === 1 ? "milestone" : "milestones"} · +
                        {formatBolts(chatBolts)} BOLTs
                      </span>
                    </div>
                    <p className="caption-5 mt-1 text-[#A3A3A3]">
                      3,000 BOLTs per Discord chat milestone when active.
                      Combined account balance caps at 8,000 BOLTs.
                    </p>

                    <div className="mt-3 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setChatQuests((prev) => Math.max(0, prev - 1))
                        }
                        disabled={chatQuests <= 0}
                        aria-label="Decrease chat quest milestones"
                        className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#272727] bg-[#000000] text-white transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Minus
                          className="h-4 w-4 text-[#A3A3A3]"
                          weight="regular"
                          aria-hidden="true"
                        />
                      </button>

                      <div className="relative flex h-8 w-full items-center">
                        <div className="pointer-events-none h-2 w-full overflow-hidden rounded-lg bg-[#313131]">
                          <div
                            className="h-full w-full origin-left bg-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                            style={{ transform: `scaleX(${chatRatio})` }}
                          />
                        </div>
                        <input
                          id="home-bolts-quests"
                          type="range"
                          min={0}
                          max={MAX_CHAT_QUESTS}
                          step={1}
                          value={chatQuests}
                          onChange={(e) =>
                            setChatQuests(Number(e.target.value))
                          }
                          className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent accent-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setChatQuests((prev) =>
                            Math.min(MAX_CHAT_QUESTS, prev + 1),
                          )
                        }
                        disabled={chatQuests >= MAX_CHAT_QUESTS}
                        aria-label="Increase chat quest milestones"
                        className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#272727] bg-[#000000] text-white transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Plus
                          className="h-4 w-4 text-[#A3A3A3]"
                          weight="regular"
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between caption-5 font-mono tabular-nums text-[#A3A3A3]">
                      <span>0 quests</span>
                      <span>1 quest (+3,000)</span>
                      <span>2 quests (+6,000)</span>
                    </div>
                  </div>
                </div>

                {/* Live Unlocked Tier Readout */}
                <div className="mt-6 rounded-xl border border-[#272727] bg-[#000000] p-4 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="caption-4 font-mono text-[#A3A3A3]">
                        Unlocked Ryzen 9 tier
                      </span>
                      <p className="title-2 mt-1 text-white">
                        {unlockedPlan
                          ? unlockedPlan.name
                          : "Below 1,000 BOLTs minimum"}
                      </p>
                    </div>
                    <span className="caption-4 font-mono tabular-nums text-[#A3A3A3]">
                      {unlockedPlan
                        ? `${formatBolts(unlockedPlan.bolts)} BOLTs tier`
                        : `${formatBolts(boltsNeededForNano)} more BOLTs for 13 GB`}
                    </span>
                  </div>

                  {/* GPU-only Transform Progress Bar (Never animates width) */}
                  <div
                    role="progressbar"
                    aria-valuenow={progressPct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Unlocked Ryzen 9 tier progress from 0 to 8,000 BOLTs"
                    className="mt-4 h-2 w-full overflow-hidden rounded-lg bg-[#313131]"
                  >
                    <div
                      className="h-full w-full origin-left rounded-lg bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ transform: `scaleX(${progressRatio})` }}
                    />
                  </div>

                  {/* Tier Threshold Markers */}
                  <div className="mt-2 flex items-center justify-between caption-5 font-mono tabular-nums">
                    {TIER_MILESTONES.map((milestone) => {
                      const reached = earnedBolts >= milestone.bolts;
                      return (
                        <span
                          key={milestone.ram}
                          className={cn(
                            "transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                            reached ? "text-white" : "text-neutral-500",
                          )}
                        >
                          {milestone.ram}
                        </span>
                      );
                    })}
                  </div>

                  <dl className="mt-4 grid grid-cols-3 gap-4 border-t border-[#272727] pt-4 font-mono tabular-nums">
                    <div>
                      <dt className="caption-4 text-[#A3A3A3]">Memory</dt>
                      <dd className="title-4 mt-1 text-white">
                        {unlockedPlan
                          ? formatRamGb(unlockedPlan.ram_mb)
                          : "0 GB"}
                      </dd>
                    </div>
                    <div>
                      <dt className="caption-4 text-[#A3A3A3]">Compute</dt>
                      <dd className="title-4 mt-1 text-white">
                        {unlockedPlan ? `${unlockedPlan.cpu} vCPU` : "0 vCPU"}
                      </dd>
                    </div>
                    <div>
                      <dt className="caption-4 text-[#A3A3A3]">Storage</dt>
                      <dd className="title-4 mt-1 text-white">
                        {unlockedPlan
                          ? `${unlockedPlan.disk_gb} GB NVMe`
                          : "0 GB"}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#272727] pt-4">
                    <span className="caption-4 font-mono tabular-nums text-[#A3A3A3]">
                      {nextPlan
                        ? `Next tier: ${nextPlan.name} (${formatRamGb(nextPlan.ram_mb)})`
                        : "Maximum 96 GB tier unlocked"}
                    </span>

                    <a
                      href={VERTEX_LINKS.panelRegister}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button-sm inline-flex items-center gap-2 rounded-lg text-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#A3A3A3] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000]"
                    >
                      <span>Create free server</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#A3A3A3]"
                        weight="regular"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Two Stacked Matte #181818 Modules */}
            <div className="flex min-w-0 flex-col gap-6 lg:col-span-5 lg:pt-24">
              <div className="flex flex-col divide-y divide-[#272727] rounded-2xl border border-[#272727] bg-[#181818]">
                {/* Module 1: Active server checks */}
                <article className="flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center gap-2">
                      <Clock
                        className="h-4 w-4 text-[#A3A3A3]"
                        weight="regular"
                        aria-hidden="true"
                      />
                      <span className="caption-4 font-mono text-[#A3A3A3]">
                        Idle protection
                      </span>
                    </div>
                    <h3 className="title-2 mt-3 text-white">
                      Active server checks
                    </h3>
                    <p className="body-6 mt-3 max-w-[65ch] text-[#A3A3A3]">
                      One 15 second browser verification check every 72 hours
                      keeps idle accounts from hoarding bare metal RAM, backed
                      by a 30 minute grace window and 15 days to recover
                      suspended disks.
                    </p>
                  </div>

                  <div className="mt-6">
                    <Link
                      href="#faq"
                      className="button-sm inline-flex items-center gap-2 rounded-lg text-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#A3A3A3] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
                    >
                      <span>Read verification details in FAQ</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#A3A3A3]"
                        weight="regular"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>

                {/* Module 2: Commercial IPv4 & Resellers */}
                <article className="flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center gap-2">
                      <Coins
                        className="h-4 w-4 text-[#A3A3A3]"
                        weight="regular"
                        aria-hidden="true"
                      />
                      <span className="caption-4 font-mono text-[#A3A3A3]">
                        Hardware funding
                      </span>
                    </div>
                    <h3 className="title-2 mt-3 text-white">
                      Commercial IPv4 &amp; Resellers
                    </h3>
                    <p className="body-6 mt-3 max-w-[65ch] text-[#A3A3A3]">
                      Paid dedicated IPv4 tiers from ${lowestPaidPrice} a month
                      in crypto and white label resellers fund new Frankfurt,
                      New York, and Singapore hardware.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-6">
                    <Link
                      href="/resellers"
                      className="button-sm inline-flex items-center gap-2 rounded-lg text-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#A3A3A3] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
                    >
                      <span>Explore reseller program</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#A3A3A3]"
                        weight="regular"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
