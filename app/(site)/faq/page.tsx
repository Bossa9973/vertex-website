import type { Metadata } from "next";
import Link from "next/link";
import { FaqExplorer } from "@/components/faq/faq-explorer";
import { FAQ_ITEMS, type FaqItem, VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Vertex Nodes: Free BOLTs VPS tiers (13 GB – 96 GB RAM), 72-hour activity renewals, 15-day deletion policy, Paid Dedicated-IPv4 plans, 1-Click Pterodactyl & Incus Bot, and crypto reselling.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "FAQ · Vertex Nodes",
    description:
      "Searchable answers on BOLTs earning, 72h Shrinkme + Turnstile checks, Zero-IPv4 SSH, 1-Click Pterodactyl, VMGuard, Eon CLI, and crypto VPS reselling.",
    url: "/faq",
  },
};

const EXTENDED_FAQ_ITEMS: readonly FaqItem[] = [
  ...FAQ_ITEMS,
  {
    id: "linux-only-free",
    category: "free-bolts",
    question: "Can I install Windows on a free or invite-earned VPS?",
    answer:
      "No. Free and BOLTs-earned KVM tiers are strictly Linux-only (Ubuntu 22.04/24.04, Debian 11/12, Alpine, Arch, AlmaLinux). Installing Windows on free or invite tiers is prohibited under our Terms of Service and may result in immediate suspension.",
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
      "Eon provides 24/7 Discord technical support grounded in Vertex's live knowledge base, plus OAuth device authentication at dash.vertexnodes.top/device for Eon CLI. Verified users unlock 10 free LLM models, and active Paid VPS holders automatically unlock 2 additional Pro models.",
  },
  {
    id: "suspended-deletion-15d",
    category: "lifecycle",
    question:
      "How long does Vertex keep a suspended free VM before permanent deletion?",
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
    <div className="bg-black pb-20 pt-[calc(var(--nav-height)+40px)] sm:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="container-page space-y-10">
        <header className="max-w-3xl space-y-3 border-b border-white/[0.08] pb-8">
          <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
            Knowledge Base · Instant Search
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="text-base leading-relaxed text-neutral-400 sm:text-lg">
            Everything you need to know about BOLTs, 72-hour activity renewals,
            Paid Dedicated-IPv4 plans, 1-Click Pterodactyl, Zero-IPv4 SSH, and
            our crypto reseller platform.
          </p>
        </header>

        <FaqExplorer items={EXTENDED_FAQ_ITEMS} />

        {/* Bottom Support Banner */}
        <section className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/[0.08] bg-[#07080b] p-6 sm:flex-row sm:items-center sm:p-7">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-white">
              Still have a specific question?
            </h2>
            <p className="max-w-lg text-sm text-neutral-400">
              Ask Eon 24/7 AI support or open a ticket in Discord, or browse our
              step-by-step operational guides.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/guides"
              className="panel-btn-secondary inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-medium transition-colors hover:border-white/25 hover:text-white"
            >
              Browse guides
            </Link>
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="panel-cta inline-flex h-10 items-center justify-center rounded-xl px-5 text-sm font-medium transition-all hover:brightness-110"
            >
              Join Discord
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
