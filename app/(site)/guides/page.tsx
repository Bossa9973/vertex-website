import type { Metadata } from "next";
import Link from "next/link";
import { GuidesHub } from "@/components/guides/guides-hub";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Operational Guides · Pterodactyl, Zero IPv4 SSH & BOLTs",
  description:
    "Step by step operational guides for Vertex Nodes: 1 click Pterodactyl Panel + Wings over Cloudflare Tunnels (with real screenshots), Zero IPv4 SSH via sish/tmate/noVNC, and earning BOLTs with 72h activity renewals.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Operational Guides · Vertex Nodes",
    description:
      "Complete visual walkthroughs for 1 click Pterodactyl + Cloudflare Tunnel setup, Zero IPv4 SSH access, and BOLTs free VPS lifecycle management.",
    url: "/guides",
  },
};

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

export default function GuidesPage() {
  return (
    <div className="relative overflow-hidden bg-black">
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-x-0 top-0 h-[420px]"
      />

      {/* Page Header */}
      <section className="relative z-10 border-b border-[#272727] pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="container-page flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono caption-4 text-white/65">
              ./guides · Operational playbooks
            </p>
            <h1 className="heading-1 text-white">
              Vertex deployment &amp; operations guides
            </h1>
            <p className="body-2 max-w-2xl text-white/65">
              Production walkthroughs for 1 click Pterodactyl over Cloudflare
              Tunnels, Zero IPv4 SSH access, and BOLTs free VPS lifecycle
              renewals.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/apps"
              className={`panel-btn-secondary button-md inline-flex h-10 items-center justify-center px-4 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] ${FOCUS_RING}`}
            >
              Explore 1 click apps
            </Link>
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className={`panel-cta button-md inline-flex h-10 items-center justify-center px-5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98] ${FOCUS_RING}`}
            >
              Open Vertex Panel
            </a>
          </div>
        </div>
      </section>

      <div className="container-page relative z-10 space-y-12 py-12 sm:space-y-16 sm:py-16">
        <GuidesHub />

        {/* Bottom Support Band */}
        <section className="panel-surface flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-7">
          <div className="space-y-1">
            <h2 className="title-2 text-white">
              Need help with a Tunnel route or SSH session?
            </h2>
            <p className="body-4 max-w-xl text-white/65">
              Ask Eon 24/7 AI support or community helpers inside Discord for
              Cloudflare Tunnel, tmate, and renewal troubleshooting.
            </p>
          </div>
          <a
            href={VERTEX_LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className={`panel-cta button-md inline-flex h-10 shrink-0 items-center justify-center px-5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98] ${FOCUS_RING}`}
          >
            Get help on Discord
          </a>
        </section>
      </div>
    </div>
  );
}
