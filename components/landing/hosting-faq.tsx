import { Plus } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { VERTEX_LINKS } from "@/lib/vertex-data";

const HOSTING_FAQS = [
  {
    question: "How do I deploy a free Ryzen 9 KVM server?",
    answer:
      "Sign in to Vertex Panel with Discord and earn BOLTs through valid server invites (200 BOLTs each for accounts older than 3 months), Discord server boosts (3,000 to 5,000 BOLTs per month), or active community quests. Five valid invites unlock VPS Nano with 13 GB DDR4 RAM.",
  },
  {
    question: "How does the 72 hour activity check work?",
    answer:
      "Free tiers require one Shrinkme.io and Cloudflare Turnstile verification every 72 hours from your dashboard, with a 30 minute grace window before suspension. Paid dedicated IPv4 plans are exempt from activity checks.",
  },
  {
    question: "How do I connect to a Zero IPv4 server?",
    answer:
      "Every free NAT KVM server includes outbound reverse SSH via ssh.vertexnodes.top (sish), on demand tmate.io and sshx terminal sessions, and built in Proxmox noVNC and xTerm.js browser consoles inside Vertex Panel.",
  },
  {
    question: "Can I run Pterodactyl Panel on a free tier?",
    answer:
      "Yes. The one click installer runs over the Proxmox QEMU Guest Agent and configures Nginx, PHP 8.3, MariaDB, Redis, Docker, Panel, Wings, and cloudflared automatically, routing your panel and daemon over a Cloudflare Zero Trust Tunnel.",
  },
  {
    question: "What is the difference between Free BOLTs and Paid IPv4 tiers?",
    answer:
      "Free BOLTs plans run Linux KVM behind Zero IPv4 NAT with an 8,000 BOLTs cap and up to 2 active VMs per account. Paid plans provide a dedicated public IPv4 address, Linux or Windows custom ISOs, exemption from 72 hour checks, and crypto settlement in USDT, SOL, BTC, LTC, or ETH.",
  },
  {
    question: "What happens to my files if I miss a 72 hour check?",
    answer:
      "When the 72 hour timer expires, a 30 minute grace window begins before your server is suspended. During suspension, your virtual disk stays preserved for a 15 day recovery window inside Vertex Panel, where completing 3 verification links restores your instance without data loss.",
  },
  {
    question: "Why do free servers require a Shrinkme and Turnstile check?",
    answer:
      "The Shrinkme.io and Cloudflare Turnstile check stops automated bots from hoarding idle RAM and offsets bare metal power and bandwidth costs alongside our paid dedicated IPv4 plans.",
  },
  {
    question:
      "Can I migrate from a free BOLTs server to a paid dedicated IPv4 tier?",
    answer:
      "Yes. Open a ticket in Discord (discord.gg/freevps) so support can provision a dedicated IPv4 allocation on your account. Snapshot backups or Proxmox relocation (ServerRelocation) can be coordinated before tearing down your free slot, keeping your Linux environment intact.",
  },
] as const;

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
  return (
    <section
      aria-labelledby="hosting-faq-heading"
      className="bg-black py-16 sm:py-20"
    >
      <div className="container-page">
        <ScrollReveal>
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-12">
            <div>
              <h2
                id="hosting-faq-heading"
                className="heading-2 text-white"
              >
                Technical FAQ
              </h2>
              <p className="mt-3 max-w-md body-3 text-neutral-400">
                Core architecture, BOLTs eligibility, 72 hour checks, and
                networking details.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/guides"
                  className="panel-cta inline-flex items-center justify-center rounded-lg px-3 py-2 button-md transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110 active:scale-[0.98]"
                >
                  Read guides
                </Link>
                <a
                  href={VERTEX_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-btn-secondary inline-flex items-center justify-center rounded-lg px-3 py-2 button-md transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/25 hover:text-white active:scale-[0.98]"
                >
                  Join Discord
                </a>
              </div>
            </div>

            <div className="panel-surface rounded-2xl p-2">
              <div className="rounded-lg border border-white/[0.08] bg-[#090b10]/90 px-6">
                {HOSTING_FAQS.map((item) => (
                  <details
                    key={item.question}
                    className="eon-faq last:border-b-0"
                  >
                    <summary>
                      <span>{item.question}</span>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </summary>
                    <p className="max-w-2xl pb-6 body-4 text-neutral-400">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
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
