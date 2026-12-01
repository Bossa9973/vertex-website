import type { Metadata } from "next";
import { FAQ_ITEMS, type FaqItem } from "@/lib/vertex-data";
import { VertexV2Faq } from "@/components/sites/vertex-v2/VertexV2Faq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Searchable answers on Vertex Nodes: Free BOLTs VPS tiers (13 GB to 96 GB RAM), 72-hour renewals, 15-day deletion policy, Dedicated IPv4, 1-click Pterodactyl, and crypto reselling.",
};

const EXTENDED_FAQ_ITEMS: readonly FaqItem[] = [
  ...FAQ_ITEMS,
  {
    id: "linux-only-free",
    category: "free-bolts",
    question: "Can I install Windows on a free or invite-earned VPS?",
    answer:
      "No. Free and BOLTs-earned KVM tiers are strictly Linux only (Ubuntu 22.04/24.04, Debian 11/12, Alpine, Arch, AlmaLinux). Installing Windows on free or invite tiers is prohibited under our Terms of Service and may result in immediate suspension.",
  },
  {
    id: "incus-bot-vmguard",
    category: "apps-network",
    question: "How do I unlock the Incus VPS Discord Bot + VMGuard 1-click app?",
    answer:
      "The encrypted Incus VPS Discord Bot with VMGuard anti-crypto-miner protection (supporting ALERT_ONLY and TERMINATE_CONFIRMED modes plus webhook alerts) is included automatically on Paid Dedicated IPv4 plans, and can be unlocked on Free tiers by completing 3 Shrinkme verification links in the Server Apps tab.",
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
];

export default function VertexV2FaqPage() {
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <VertexV2Faq items={EXTENDED_FAQ_ITEMS} />
    </>
  );
}
