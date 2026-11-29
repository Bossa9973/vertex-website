import { PlusIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import type { CSSProperties } from "react";
import { VERTEX_LINKS } from "@/lib/vertex-data";

const HOSTING_FAQS = [
  {
    question: "How do I deploy a free Ryzen 9 KVM server?",
    answer:
      "Sign in to Vertex Panel with Discord and earn BOLTs through valid server invites (200 BOLTs each, accounts older than 3 months), Discord server boosts (3,000 to 5,000 BOLTs per month), or active community quests. Five valid invites unlock VPS Nano with 13 GB DDR4 RAM.",
  },
  {
    question: "How does the 72-hour activity check work?",
    answer:
      "Free tiers require one quick Shrinkme.io and Cloudflare Turnstile verification every 72 hours from your dashboard, with a 30-minute grace window before suspension. Paid Dedicated-IPv4 plans have zero activity checks.",
  },
  {
    question: "How do I connect to a Zero-IPv4 server?",
    answer:
      "Every free NAT KVM server includes outbound reverse SSH via ssh.vertexnodes.top (sish), on-demand tmate.io and sshx terminal sessions, and built-in Proxmox noVNC and xTerm.js browser consoles inside Vertex Panel.",
  },
  {
    question: "Can I run Pterodactyl Panel on a free tier?",
    answer:
      "Yes. The 1-click installer runs over the Proxmox QEMU Guest Agent and configures Nginx, PHP 8.3, MariaDB, Redis, Docker, Panel, Wings, and cloudflared automatically, routing your panel and daemon over a Cloudflare Zero Trust Tunnel.",
  },
  {
    question: "What is the difference between Free BOLTs and Paid IPv4 tiers?",
    answer:
      "Free BOLTs plans run Linux KVM behind Zero-IPv4 NAT with an 8,000 BOLTs cap and up to 2 active VMs per account. Paid plans provide a dedicated public IPv4 address, Linux or Windows custom ISOs, zero 72-hour checks, and crypto settlement in USDT, SOL, BTC, LTC, or ETH.",
  },
] as const;

export function HostingFaq() {
  return (
    <section
      aria-labelledby="hosting-faq-heading"
      className="mx-auto grid max-w-7xl items-start gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.45fr]"
    >
      {/* Left Column */}
      <div data-reveal="">
        <h2
          id="hosting-faq-heading"
          className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
        >
          Questions, answered.
        </h2>
        <p className="mt-3 max-w-md text-base leading-relaxed text-neutral-400">
          Everything you need to know before launching your first server.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="/guides"
            className="panel-cta inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-medium transition-all hover:brightness-110"
          >
            Read guides
          </Link>
          <a
            href={VERTEX_LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="panel-btn-secondary inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-medium transition-colors hover:border-white/25 hover:text-white"
          >
            Join Discord
          </a>
        </div>
      </div>

      {/* Right Column: Native Eon Smooth <details> Accordions */}
      <div className="border-t border-white/[0.08]">
        {HOSTING_FAQS.map((item, index) => (
          <details
            key={item.question}
            data-reveal=""
            style={{ "--delay": `${index * 60}ms` } as CSSProperties}
            className="eon-faq group border-b border-white/[0.08]"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-medium tracking-[-0.015em] text-white [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <PlusIcon
                className="h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-300 group-open:rotate-45 group-open:text-blue-400"
                aria-hidden="true"
              />
            </summary>
            <p className="max-w-2xl pb-6 text-sm leading-relaxed text-neutral-400">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
