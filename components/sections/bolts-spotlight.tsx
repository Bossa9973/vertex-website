import {
  ArrowRight,
  Flame,
  MessageSquare,
  Sparkles,
  Users,
} from "lucide-react";
import Link from "next/link";
import { VertexBoltIcon } from "@/components/vertex-logo";
import { BOLTS_RULES } from "@/lib/vertex-data";

const EARN_PILLARS = [
  {
    id: "invites",
    icon: Users,
    title: "Valid Discord Invites",
    highlight: "200 BOLTs / invite",
    detail: "5 to 40 valid members (account > 3 months) unlock 1,000 to 8,000 BOLTs.",
  },
  {
    id: "boosts",
    icon: Sparkles,
    title: "Server Boosts",
    highlight: "3,000 – 5,000 BOLTs",
    detail: "1 active boost earns 3,000 BOLTs/mo (VPS Medium); 2 boosts earn 5,000 BOLTs/mo (VPS XXL).",
  },
  {
    id: "chat",
    icon: MessageSquare,
    title: "Chat Activity",
    highlight: "3,000 BOLTs / milestone",
    detail: "Hit 200 or 300 message milestones during active community chat quests.",
  },
  {
    id: "events",
    icon: Flame,
    title: "2× Events & Drops",
    highlight: "2× Multiplier",
    detail: "Catch double-BOLTs windows, Happy Hour VPS drops, giveaways, and /redeem codes.",
  },
] as const;

const CAP_MILESTONES = [
  { label: "VPS Nano", bolts: "1,000", specs: "3C · 13 GB", pct: "12.5%" },
  { label: "VPS Medium", bolts: "3,000", specs: "8C · 32 GB", pct: "37.5%" },
  { label: "VPS XL", bolts: "4,000", specs: "10C · 50 GB", pct: "50%" },
  { label: "VPS Enterprise", bolts: "8,000", specs: "16C · 96 GB", pct: "100%" },
] as const;

export function BoltsSpotlight() {
  return (
    <section
      aria-labelledby="bolts-spotlight-heading"
      className="relative border-t border-line py-24 sm:py-32"
    >
      <div className="container-page">
        <div
          data-reveal=""
          className="plate-card relative overflow-hidden p-6 sm:p-10 lg:p-12"
        >
          <div
            className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
            style={{ background: "var(--v-bolts-soft)" }}
            aria-hidden="true"
          />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-capsule border border-bolts/30 bg-bolts-soft px-3 py-1 font-mono text-xs font-semibold text-bolts">
                <VertexBoltIcon className="h-3.5 w-3.5" />
                BOLTs Compute Economy
              </span>
              <h2
                id="bolts-spotlight-heading"
                className="mt-4 text-headline font-semibold text-text"
              >
                Turn community activity into 96 GB of Ryzen 9 RAM.
              </h2>
              <p className="mt-3 text-lede text-muted">
                Every linked account can hold up to{" "}
                <strong className="font-semibold text-text">
                  {BOLTS_RULES.accountCap.toLocaleString("en-US")} BOLTs
                </strong>{" "}
                and deploy up to {BOLTS_RULES.maxActiveFreeInstances} active KVM instances —
                no billing card needed.
              </p>
            </div>

            <Link
              href="/plans#calculator"
              className="group inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-capsule bg-bolts px-5 text-sm font-semibold text-ink transition-all hover:brightness-110 lg:self-auto"
            >
              <span>Open BOLTs Calculator</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* 4 Earning Methods */}
          <div className="relative mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EARN_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="rounded-card border border-line bg-surface/75 p-5 transition-colors hover:border-line-strong"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-row border border-line bg-plate text-bolts">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-bolts">
                      {item.highlight}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold tracking-[-0.02em] text-text">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Visual 8,000 BOLTs Cap Scale */}
          <div className="relative mt-8 rounded-card border border-line bg-surface/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono uppercase tracking-wider text-faint">
                Account Cap Progression (Non-Transferable)
              </span>
              <span className="font-mono font-semibold text-bolts">
                Cap: 8,000 BOLTs · 30-Day Renewal
              </span>
            </div>

            <div className="mt-3.5 h-2.5 w-full overflow-hidden rounded-capsule bg-raised">
              <div
                className="h-full rounded-capsule"
                style={{
                  width: "100%",
                  background:
                    "linear-gradient(90deg, var(--v-accent) 0%, var(--v-bolts) 100%)",
                }}
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {CAP_MILESTONES.map((m) => (
                <div key={m.label} className="rounded-row border border-line bg-plate/80 px-3 py-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-text">{m.label}</span>
                    <span className="font-mono text-[11px] font-semibold text-bolts">
                      {m.bolts}
                    </span>
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-muted">{m.specs}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
