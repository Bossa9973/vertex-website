import Link from "next/link";
import { ArrowRight, Clock, Coins } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { BoltMark } from "@/components/vertex-logo";

export function HonestModelBand() {
  return (
    <section
      aria-labelledby="honest-model-heading"
      className="relative overflow-hidden bg-[#06070a] py-16 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0 opacity-[0.035]"
      />
      <div className="container-page relative z-10">
        <ScrollReveal>
          <div className="max-w-2xl">
            <h2
              id="honest-model-heading"
              className="heading-2 text-white"
            >
              How free compute stays sustainable
            </h2>
            <p className="mt-3 body-3 text-neutral-400">
              Three mechanisms keep bare metal AMD Ryzen 9 5950X nodes
              sustainable for active builders.
            </p>
          </div>

          <div className="panel-surface mt-8 rounded-2xl p-2">
            <div className="grid gap-2 md:grid-cols-3">
              {/* Card 1: Community BOLTs */}
              <article className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#090b10]/90 p-6">
                <div>
                  <div className="flex items-center gap-2">
                    <BoltMark className="h-4 w-4 text-amber-400" />
                    <p className="caption-3 font-mono text-neutral-400">
                      Community BOLTs
                    </p>
                  </div>
                  <h3 className="mt-3 title-2 text-white">
                    Earned through Discord activity
                  </h3>
                  <p className="mt-3 body-4 text-neutral-400">
                    Valid server invites earn 200 BOLTs each for accounts older
                    than 3 months, server boosts grant 3,000 to 5,000 BOLTs per
                    month, and active chat quests scale up to the 8,000 BOLTs
                    account cap.
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href="/plans#calculator"
                    className="inline-flex items-center gap-1.5 rounded-lg button-sm text-blue-400 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-blue-300 active:scale-[0.98]"
                  >
                    <span>Open BOLTs calculator</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* Card 2: 72 hour active check */}
              <article className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#090b10]/90 p-6">
                <div>
                  <div className="flex items-center gap-2">
                    <Clock
                      className="h-4 w-4 text-blue-400"
                      aria-hidden="true"
                    />
                    <p className="caption-3 font-mono text-neutral-400">
                      72 hour active check
                    </p>
                  </div>
                  <h3 className="mt-3 title-2 text-white">
                    Prevents idle RAM hoarding
                  </h3>
                  <p className="mt-3 body-4 text-neutral-400">
                    Free instances require one Shrinkme.io and Cloudflare
                    Turnstile verification every 72 hours, with a 30 minute
                    grace window and up to 15 days to recover suspended servers.
                  </p>
                </div>
                <div className="mt-6">
                  <span className="caption-4 font-mono text-neutral-400">
                    Managed in the Vertex Panel renewal modal
                  </span>
                </div>
              </article>

              {/* Card 3: Dedicated IPv4 & Resellers */}
              <article className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#090b10]/90 p-6">
                <div>
                  <div className="flex items-center gap-2">
                    <Coins
                      className="h-4 w-4 text-emerald-400"
                      aria-hidden="true"
                    />
                    <p className="caption-3 font-mono text-neutral-400">
                      Dedicated IPv4 &amp; Resellers
                    </p>
                  </div>
                  <h3 className="mt-3 title-2 text-white">
                    Commercial cluster revenue
                  </h3>
                  <p className="mt-3 body-4 text-neutral-400">
                    Paid dedicated IPv4 tiers from $14 a month in crypto, with
                    Linux or Windows custom ISOs and zero 72 hour checks, plus
                    white label resellers fund hardware expansion.
                  </p>
                </div>
                <div className="mt-6">
                  <a
                    href="#plans"
                    className="inline-flex items-center gap-1.5 rounded-lg button-sm text-blue-400 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-blue-300 active:scale-[0.98]"
                  >
                    <span>View paid tiers</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
