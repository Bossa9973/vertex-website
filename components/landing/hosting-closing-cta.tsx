import {
  ArrowRight,
  Clock,
  LockOpen,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { VERTEX_LINKS } from "@/lib/vertex-data";

const RISK_REVERSAL_ITEMS = [
  {
    icon: LockOpen,
    title: "$0 upfront",
    description:
      "Deploy with community BOLTs from Discord invites, server boosts, or quests.",
  },
  {
    icon: ShieldCheck,
    title: "No credit card required",
    description:
      "Authenticate with Discord only. Zero billing traps or automatic renewals.",
  },
  {
    icon: Clock,
    title: "15 day disk recovery window",
    description:
      "If a 72 hour check is missed, your disk remains recoverable inside Vertex Panel.",
  },
] as const;

export function HostingClosingCta() {
  return (
    <section
      aria-labelledby="hosting-closing-heading"
      className="relative overflow-hidden bg-[#06070a] py-16 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 90% at 85% 50%, rgba(37, 99, 235, 0.16) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0 opacity-[0.035]"
      />

      <div className="container-page relative z-10">
        <ScrollReveal>
          {/* Structured Risk Reversal Strip */}
          <div className="panel-callout-warm rounded-2xl p-2">
            <div className="grid gap-2 md:grid-cols-3">
              {RISK_REVERSAL_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-lg border border-amber-400/15 bg-black/45 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <Icon
                        className="h-4 w-4 shrink-0 text-amber-400"
                        aria-hidden="true"
                      />
                      <span className="title-4 text-white">{item.title}</span>
                    </div>
                    <p className="mt-2 body-6 text-neutral-300">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Final CTA Panel */}
          <div className="panel-surface mt-6 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2
                  id="hosting-closing-heading"
                  className="heading-2 text-white"
                >
                  Deploy on Ryzen 9 5950X infrastructure
                </h2>
                <p className="mt-3 body-3 text-neutral-400">
                  Claim 1,000 BOLTs in Discord for VPS Nano with 13 GB DDR4, or
                  open a ticket for a dedicated IPv4 server.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={VERTEX_LINKS.panel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-cta inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 button-md transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110 active:scale-[0.98]"
                >
                  <span>Deploy a free 13 GB VPS</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={VERTEX_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-btn-secondary inline-flex items-center justify-center rounded-lg px-3 py-2 button-md transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/25 hover:text-white active:scale-[0.98]"
                >
                  Ask on Discord
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
