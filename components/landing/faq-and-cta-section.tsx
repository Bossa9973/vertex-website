import { ArrowRight, Plus } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { VERTEX_LINKS } from "@/lib/vertex-data";

const ESSENTIAL_FAQS = [
  {
    id: "earn-bolts",
    q: "How do I earn BOLTs for a 13 GB to 96 GB free VPS?",
    a: "Sign in with Discord at dash.vertexnodes.top and collect BOLTs from valid server invites (200 BOLTs each for accounts older than 3 months), Discord boosts (3,000 BOLTs/mo for 1 boost, 5,000 BOLTs/mo for 2 boosts), or active chat quests up to the 8,000 BOLTs cap.",
  },
  {
    id: "activity-check",
    q: "How does the 72-hour activity check work?",
    a: "Free VMs require one Shrinkme.io + Cloudflare Turnstile verification check every 72 hours so idle VMs don't hold bare-metal RAM. Missing the timer triggers a 30-minute grace window before suspension, with 15 days to recover your disk via 3 links.",
  },
  {
    id: "ptero-tunnel",
    q: "How does 1-click Pterodactyl work without a public IPv4?",
    a: "Paste a free Cloudflare Zero Trust Tunnel token in the Vertex Deploy Modal. The QEMU Guest Agent installs Nginx, PHP 8.3, MariaDB, Redis, Docker, Panel, Wings, and cloudflared, routing panel.yourdomain.com to localhost:80 and node1.yourdomain.com to localhost:8080.",
  },
  {
    id: "zero-ipv4-ssh",
    q: "How do I SSH into a Zero-IPv4 free server?",
    a: "Every free NAT server includes outbound reverse SSH via ssh.vertexnodes.top (sish), instant tmate and sshx terminal sessions, and Proxmox noVNC / xterm.js directly inside Vertex Panel.",
  },
  {
    id: "paid-ipv4",
    q: "What changes on Paid Dedicated IPv4 plans ($14/mo+)?",
    a: "Paid plans add a dedicated public IPv4 with unrestricted ports, Windows & custom ISO support, Eon CLI Pro models, and complete exemption from 72-hour activity checks — settled in USDT, SOL, BTC, LTC, or ETH via Discord.",
  },
] as const;

export function FaqAndCtaSection() {
  return (
    <>
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="relative border-b border-white/[0.08] bg-[#06070a] py-16 sm:py-20"
      >
        <div className="container-page">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="caption-4 font-mono text-sky-400">./faq</p>
              <h2 id="faq-heading" className="heading-2 mt-2.5 text-white">
                Plain answers.
              </h2>
              <p className="body-6 mt-3 text-slate-300">
                BOLTs limits, 72-hour verification, Cloudflare Tunnel routing,
                and paid IPv4 upgrades.
              </p>
              <div className="mt-5 flex flex-wrap gap-4 text-sm">
                <Link
                  href="/faq"
                  className="font-semibold text-white transition-colors hover:text-sky-300"
                >
                  All FAQ items →
                </Link>
                <Link
                  href="/guides"
                  className="font-medium text-slate-300 transition-colors hover:text-white"
                >
                  Deployment guides
                </Link>
              </div>
            </div>

            <div className="border-t border-white/[0.09] lg:col-span-8">
              {ESSENTIAL_FAQS.map((item) => (
                <details key={item.id} className="eon-faq group">
                  <summary>
                    <span>{item.q}</span>
                    <Plus className="h-4 w-4" weight="bold" aria-hidden="true" />
                  </summary>
                  <p className="body-6 pb-5 pr-8 text-slate-300">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="closing-cta-heading"
        className="relative overflow-hidden bg-[#06070a] py-16 sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_70%_at_50%_100%,rgba(37,99,235,0.22),transparent_72%)]"
        />
        <div className="container-page relative z-10">
          <div className="vertex-card-featured flex flex-col justify-between gap-6 p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-[580px]">
              <p className="caption-4 font-mono text-sky-300">
                Frankfurt · New York · Singapore
              </p>
              <h2
                id="closing-cta-heading"
                className="heading-2 mt-2 text-white"
              >
                Deploy bare-metal Ryzen 9 in under a minute.
              </h2>
              <p className="body-6 mt-3 text-slate-200">
                Sign in with Discord for free BOLTs capacity, or open a ticket
                for dedicated IPv4 and crypto-native VPS reselling.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={VERTEX_LINKS.panelRegister}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#06070a] transition-colors hover:bg-sky-100"
              >
                <span>Create free server</span>
                <ArrowRight className="h-4 w-4" weight="bold" aria-hidden="true" />
              </a>
              <Link
                href="/plans"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#0c1018]/90 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/35"
              >
                <span>Explore plans</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
