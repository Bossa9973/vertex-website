"use client";

import { ArrowRight } from "@phosphor-icons/react";
import Link from "next/link";
import { type KeyboardEvent, useRef, useState } from "react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { cn } from "@/lib/utils";
import { VERTEX_LINKS } from "@/lib/vertex-data";

type FaqTopic = "all" | "bolts" | "nat" | "pterodactyl" | "paid";

interface HomeFaqItem {
  id: string;
  topic: Exclude<FaqTopic, "all">;
  topicLabel: string;
  question: string;
  answer: string;
}

const FAQ_TOPICS: readonly { id: FaqTopic; label: string }[] = [
  { id: "all", label: "All" },
  { id: "bolts", label: "BOLTs" },
  { id: "nat", label: "NAT & SSH" },
  { id: "pterodactyl", label: "Pterodactyl" },
  { id: "paid", label: "Paid IPv4" },
];

const HOSTING_FAQS: readonly HomeFaqItem[] = [
  {
    id: "deploy-free",
    topic: "bolts",
    topicLabel: "BOLTs",
    question: "How do I earn BOLTs and deploy a free Ryzen 9 KVM server?",
    answer:
      "Sign in to Vertex Panel with Discord and collect BOLTs through valid server invites (200 BOLTs per invited account older than 3 months), Discord server boosts (3,000 BOLTs monthly for 1 boost or 5,000 BOLTs monthly for 2 boosts), or active community chat quests up to the 8,000 BOLTs account cap. Five valid invites unlock VPS Nano with 13 GB DDR4 ECC RAM and 100 GB NVMe.",
  },
  {
    id: "why-72h-checks",
    topic: "bolts",
    topicLabel: "BOLTs",
    question: "Why do 72 hour activity checks exist and how does verification work?",
    answer:
      "Free Ryzen 9 servers require one quick browser check every 72 hours inside Vertex Panel using Shrinkme.io and Cloudflare Turnstile verification. This check prevents abandoned accounts from hoarding bare metal RAM and directly offsets hardware and bandwidth costs for active builders.",
  },
  {
    id: "recovery-window",
    topic: "bolts",
    topicLabel: "BOLTs",
    question: "What happens to my server disk if I miss a 72 hour renewal check?",
    answer:
      "When the 72 hour timer expires, a 30 minute grace window begins before the virtual machine suspends. Your virtual disk stays preserved during a 15 day recovery window where completing 3 verification links inside Vertex Panel restores your instance without data loss.",
  },
  {
    id: "zero-ipv4-ssh",
    topic: "nat",
    topicLabel: "NAT & SSH",
    question: "How do I connect to a Zero IPv4 free server?",
    answer:
      "Every free NAT KVM server includes outbound reverse SSH via ssh.vertexnodes.top (sish), instant tmate and sshx terminal sessions, and built in Proxmox noVNC and xTerm.js browser consoles directly inside Vertex Panel.",
  },
  {
    id: "nat-limits",
    topic: "nat",
    topicLabel: "NAT & SSH",
    question: "What limits apply to Free BOLTs accounts?",
    answer:
      "Free BOLTs accounts run Linux KVM behind Zero IPv4 NAT with a non transferable 8,000 BOLTs balance cap, up to 2 active servers per account, a 30 day BOLTs renewal cycle matching your tier, and outbound tunnel access instead of direct inbound IPv4 ports.",
  },
  {
    id: "ptero-tunnel",
    topic: "pterodactyl",
    topicLabel: "Pterodactyl",
    question: "How does one click Pterodactyl work without a public IPv4?",
    answer:
      "The one click installer runs over the Proxmox QEMU Guest Agent and configures Nginx, PHP 8.3, MariaDB, Redis, Docker, Pterodactyl Panel, Wings, and cloudflared automatically. Paste your free Cloudflare Zero Trust Tunnel token in the deploy modal and map panel.yourdomain.com to http://localhost:80 and node1.yourdomain.com to http://localhost:8080 for automatic HTTPS.",
  },
  {
    id: "paid-ipv4",
    topic: "paid",
    topicLabel: "Paid IPv4",
    question: "What is different about Paid Dedicated IPv4 plans?",
    answer:
      "Paid tiers start at $14 a month in crypto (BTC, ETH, SOL, USDT, LTC) and include a dedicated public IPv4 address with unrestricted inbound ports, custom Linux or Windows ISOs, priority Ryzen 9 5950X placement, and complete exemption from 72 hour Shrinkme.io and Turnstile checks.",
  },
  {
    id: "migration-policy",
    topic: "paid",
    topicLabel: "Paid IPv4",
    question: "Can I migrate an existing free BOLTs server to a paid IPv4 plan?",
    answer:
      "Open a ticket in Discord (discord.gg/freevps) to provision a dedicated IPv4 allocation on your account. Self serve disk transfer terms follow {{MIGRATION_POLICY}}, and support can coordinate snapshot backups before you release your free slot.",
  },
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOSTING_FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export function HostingFaq() {
  const [topic, setTopic] = useState<FaqTopic>("all");
  const tabRefs = useRef<Record<FaqTopic, HTMLButtonElement | null>>({
    all: null,
    bolts: null,
    nat: null,
    pterodactyl: null,
    paid: null,
  });

  const visibleFaqs =
    topic === "all"
      ? HOSTING_FAQS
      : HOSTING_FAQS.filter((item) => item.topic === topic);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % FAQ_TOPICS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + FAQ_TOPICS.length) % FAQ_TOPICS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = FAQ_TOPICS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const target = FAQ_TOPICS[nextIndex];
      setTopic(target.id);
      tabRefs.current[target.id]?.focus();
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="hosting-faq-heading"
      className="relative scroll-mt-24 bg-black py-20 sm:py-24"
    >
      <div className="container-page">
        <ScrollReveal>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Sticky Left Column: Heading, Subcopy & Topic Filter Tabs */}
            <div className="min-w-0 self-start lg:sticky lg:top-24 lg:col-span-5">
              <p className="caption-4 font-mono text-neutral-400">./faq</p>
              <h2
                id="hosting-faq-heading"
                className="heading-2 mt-3 text-white"
              >
                Technical questions, plain answers.
              </h2>
              <p className="body-3 mt-4 max-w-[65ch] text-[#A3A3A3]">
                BOLTs limits, 72 hour verification, NAT networking, one click
                Pterodactyl, and paid IPv4 upgrades without fine print.
              </p>

              <div
                role="tablist"
                aria-label="Filter FAQ by topic"
                className="mt-6 flex flex-wrap gap-2 rounded-2xl border border-[#272727] bg-[#181818] p-2"
              >
                {FAQ_TOPICS.map((item, index) => {
                  const active = topic === item.id;
                  return (
                    <button
                      key={item.id}
                      ref={(el) => {
                        tabRefs.current[item.id] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`home-faq-tab-${item.id}`}
                      aria-selected={active}
                      aria-controls="home-faq-tabpanel"
                      tabIndex={active ? 0 : -1}
                      onClick={() => setTopic(item.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                      className={cn(
                        "button-sm cursor-pointer rounded-lg px-3 py-2 transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]",
                        active
                          ? "bg-white text-black"
                          : "text-[#A3A3A3] hover:bg-[#1F1F1F] hover:text-white",
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-6">
                <Link
                  href="/guides"
                  className="button-sm inline-flex items-center gap-2 rounded-lg text-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#A3A3A3] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  <span>Read deployment guides</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#A3A3A3]"
                    weight="regular"
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href={VERTEX_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-sm rounded-lg text-[#A3A3A3] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  Ask on Discord
                </a>
              </div>
            </div>

            {/* Right Column: 8 Clean, Open Hairline-Separated Q&A Items */}
            <div
              role="tabpanel"
              id="home-faq-tabpanel"
              aria-labelledby={`home-faq-tab-${topic}`}
              className="min-w-0 divide-y divide-[#272727] border-y border-[#272727] lg:col-span-7"
            >
              {visibleFaqs.map((item) => (
                <article key={item.id} className="py-6">
                  <span className="caption-4 font-mono text-neutral-400">
                    {item.topicLabel}
                  </span>
                  <h3 className="title-2 mt-2 text-white">{item.question}</h3>
                  <p className="body-6 mt-3 max-w-[65ch] text-[#A3A3A3]">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
    </section>
  );
}
