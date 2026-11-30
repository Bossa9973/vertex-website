import {
  Lightning,
  PlugsConnected,
  TerminalWindow,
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
  icon: ComponentType<{
    className?: string;
    weight?: "regular";
    "aria-hidden"?: boolean;
  }>;
}

const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    number: "01",
    title: "Sign in with Discord",
    description:
      "Authenticate inside Vertex Panel in seconds with zero credit cards, phone checks, or KYC gates.",
    actionLabel: "Open Vertex Panel",
    href: VERTEX_LINKS.panelRegister,
    external: true,
    icon: PlugsConnected,
  },
  {
    number: "02",
    title: "Collect 1,000 BOLTs",
    description:
      "Earn 200 BOLTs per valid invite, 3,000 to 5,000 BOLTs monthly per Discord boost, or complete community quests.",
    actionLabel: "Calculate BOLTs",
    href: "#economics",
    icon: Lightning,
  },
  {
    number: "03",
    title: "Deploy in under a minute",
    description:
      "Pick Frankfurt, New York, or Singapore, select your Linux OS or one click Pterodactyl stack, and open root SSH or noVNC.",
    actionLabel: "Compare free and paid",
    href: "#compare",
    icon: TerminalWindow,
  },
];

export function HowItWorksBand() {
  return (
    <section
      id="start"
      aria-labelledby="how-it-works-heading"
      className="relative scroll-mt-24 overflow-x-hidden bg-black py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0"
      />

      <div className="container-page relative z-10">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="caption-4 font-mono text-neutral-400">./start</p>
            <h2 id="how-it-works-heading" className="heading-2 mt-3 text-white">
              How a server starts.
            </h2>
            <p className="body-3 mt-4 max-w-[65ch] text-[#A3A3A3]">
              Three direct steps from Discord sign in to a running bare metal
              KVM instance.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 divide-y divide-[#272727] border-y border-[#272727] md:grid-cols-3 md:divide-x md:divide-y-0">
            {WORKFLOW_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.number}
                  className="flex min-w-0 flex-col justify-between py-8 md:px-8 md:first:pl-0 md:last:pr-0"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="caption-2 font-mono tabular-nums text-neutral-400">
                        {step.number}
                      </span>
                      <Icon
                        className="h-4 w-4 text-[#A3A3A3]"
                        weight="regular"
                        aria-hidden={true}
                      />
                    </div>
                    <h3 className="title-2 mt-4 text-white">{step.title}</h3>
                    <p className="body-6 mt-2 max-w-[65ch] text-[#A3A3A3]">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    {step.external ? (
                      <a
                        href={step.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="button-sm inline-flex items-center rounded text-white underline decoration-[#313131] underline-offset-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:decoration-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                      >
                        {step.actionLabel}
                      </a>
                    ) : (
                      <Link
                        href={step.href}
                        className="button-sm inline-flex items-center rounded text-white underline decoration-[#313131] underline-offset-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:decoration-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                      >
                        {step.actionLabel}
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
