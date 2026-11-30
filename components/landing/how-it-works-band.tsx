import {
  ArrowRight,
  DiscordLogo,
  Lightning,
  RocketLaunch,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { ComponentType } from "react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { VERTEX_LINKS } from "@/lib/vertex-data";

interface WorkflowStep {
  number: string;
  title: string;
  description: string;
  actionLabel: string;
  href: string;
  external?: boolean;
  Icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}

const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    number: "01",
    title: "Sign in with Discord",
    description:
      "Authenticate through Discord inside Vertex Panel in seconds with zero credit cards, phone checks, or KYC gates.",
    actionLabel: "Open Vertex Panel",
    href: VERTEX_LINKS.panel,
    external: true,
    Icon: DiscordLogo,
  },
  {
    number: "02",
    title: "Collect 1,000 BOLTs",
    description:
      "Earn 200 BOLTs per valid Discord invite, 3,000 BOLTs monthly per server boost, or join active Discord quests.",
    actionLabel: "Open BOLTs calculator",
    href: "/plans#calculator",
    Icon: Lightning,
  },
  {
    number: "03",
    title: "Deploy in under a minute",
    description:
      "Pick Frankfurt, New York, or Singapore, select your OS or one click Pterodactyl stack, and open root SSH or noVNC.",
    actionLabel: "View all 10 sizes",
    href: "#plans",
    Icon: RocketLaunch,
  },
];

export function HowItWorksBand() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="relative overflow-x-hidden bg-black py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="blueprint-grid absolute inset-0 opacity-60" />
        <div className="grain absolute inset-0 opacity-[0.04]" />
      </div>

      <div className="container-page relative z-10">
        <ScrollReveal>
          <div className="max-w-2xl">
            <h2 id="how-it-works-heading" className="heading-2 text-white">
              Three steps to bare metal compute
            </h2>
            <p className="body-3 mt-4 max-w-[680px] text-neutral-400">
              Start free with community BOLTs or jump straight into dedicated
              IPv4 clusters whenever your workload grows.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-12">
            {WORKFLOW_STEPS.map((step) => {
              const StepIcon = step.Icon;
              return (
                <article
                  key={step.number}
                  className="panel-surface flex flex-col justify-between rounded-2xl p-2"
                >
                  <div className="rounded-lg p-4 sm:p-6">
                    <div className="flex items-center justify-between gap-4">
                      <span className="panel-well inline-flex h-10 w-10 items-center justify-center rounded-lg text-blue-400">
                        <StepIcon className="h-6 w-6" aria-hidden />
                      </span>
                      <span className="caption-3 font-mono tabular-nums text-neutral-400">
                        Step {step.number}
                      </span>
                    </div>

                    <h3 className="title-2 mt-6 text-white">{step.title}</h3>
                    <p className="body-4 mt-2 text-neutral-400">
                      {step.description}
                    </p>
                  </div>

                  <div className="px-4 pb-4 sm:px-6 sm:pb-6">
                    {step.external ? (
                      <a
                        href={step.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="button-md inline-flex items-center gap-2 text-blue-400 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                      >
                        <span>{step.actionLabel}</span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0"
                          aria-hidden
                        />
                      </a>
                    ) : (
                      <Link
                        href={step.href}
                        className="button-md inline-flex items-center gap-2 text-blue-400 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                      >
                        <span>{step.actionLabel}</span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0"
                          aria-hidden
                        />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
