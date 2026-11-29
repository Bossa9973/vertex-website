import { ArrowUpRight, Bot, HelpCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FaqExplorer } from "@/components/faq/faq-explorer";
import { FAQ_ITEMS, type FaqItem, VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Vertex Nodes: Free BOLTs VPS tiers (13 GB – 96 GB RAM), 72-hour activity renewals, 15-day deletion policy, Paid Dedicated-IPv4 plans, 1-Click Pterodactyl & Incus Bot, and crypto reselling.",
  openGraph: {
    title: "FAQ · Vertex Nodes",
    description:
      "Searchable answers on BOLTs earning, 72h Shrinkme + Turnstile checks, Zero-IPv4 SSH, 1-Click Pterodactyl, VMGuard, Eon CLI, and crypto VPS reselling.",
  },
};

const EXTENDED_FAQ_ITEMS: readonly FaqItem[] = [
  ...FAQ_ITEMS,
  {
    id: "linux-only-free",
    category: "free-bolts",
    question: "Can I install Windows on a free or invite-earned VPS?",
    answer:
      "No. Free and BOLTs-earned KVM tiers are strictly Linux-only (Ubuntu 22.04/24.04, Debian 11/12, Alpine, Arch, Kali, AlmaLinux). Installing Windows on free or invite tiers is prohibited under our Terms of Service and may result in immediate suspension.",
  },
  {
    id: "incus-bot-vmguard",
    category: "apps-network",
    question: "How do I unlock the Incus VPS Discord Bot + VMGuard 1-click app?",
    answer:
      "The encrypted Incus VPS Discord Bot with VMGuard anti-crypto-miner protection (supporting ALERT_ONLY and TERMINATE_CONFIRMED modes plus webhook alerts) is included automatically on Paid Dedicated-IPv4 plans, and can be unlocked on Free tiers by completing 3 Shrinkme verification links in the Server Apps tab.",
  },
  {
    id: "eon-cli-models",
    category: "apps-network",
    question: "What does Eon AI & Eon CLI include for Vertex users?",
    answer:
      "Eon provides 24/7 Discord technical support grounded in Vertex's live knowledge base, plus OAuth device authentication at dash.vertexnodes.top/device for Eon CLI. Verified users unlock 10 free LLM models (plus a 10 BOLTs email verification bonus), and active Paid VPS holders automatically unlock 2 additional Pro models.",
  },
  {
    id: "suspended-deletion-15d",
    category: "lifecycle",
    question: "How long does Vertex keep a suspended free VM before permanent deletion?",
    answer:
      "Once a free server suspends after missing its 72-hour activity check (and 30-minute grace window), its disk stays intact while you complete 3 verification links to reactivate it. Servers that remain suspended for 15 days are permanently deleted so hardware capacity returns to active users.",
  },
] as const;

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: EXTENDED_FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="relative pb-24 pt-[calc(var(--nav-height)+40px)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[380px] opacity-55"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 0%, var(--v-glow-primary) 0%, transparent 72%)",
        }}
      />

      <section className="container-page relative max-w-4xl">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-capsule border border-line bg-plate/90 px-3.5 py-1.5 font-mono text-xs font-medium text-accent">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Knowledge Base · Instant Search</span>
          </div>
          <h1 className="text-display font-semibold text-text">
            Frequently Asked Questions
          </h1>
          <p className="text-lede text-muted">
            Everything you need to know about BOLTs, 72-hour activity renewals, Paid Dedicated-IPv4 quotes, 1-Click Pterodactyl, Zero-IPv4 SSH, and our crypto reseller platform.
          </p>
        </div>

        <div className="mt-10">
          <FaqExplorer items={EXTENDED_FAQ_ITEMS} />
        </div>

        {/* Bottom Support Banner */}
        <div
          data-reveal
          className="plate-card mt-12 flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-7"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-row border border-line bg-surface text-accent">
              <Bot className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-text">
                Still Have a Specific Question?
              </h2>
              <p className="max-w-lg text-sm text-muted">
                Ask Eon 24/7 AI support or open a ticket in Discord — or check our step-by-step operational guides.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/guides"
              className="inline-flex h-10 items-center rounded-capsule border border-line-strong bg-surface px-4 text-sm font-semibold text-text transition-colors hover:bg-raised"
            >
              Browse Guides
            </Link>
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-capsule bg-accent px-5 text-sm font-semibold text-accent-contrast transition-all hover:brightness-110"
            >
              <span>Join Discord</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
