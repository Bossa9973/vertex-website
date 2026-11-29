import { ArrowUpRight, BookOpen, MessageSquare } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { GuidesHub } from "@/components/guides/guides-hub";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Operational Guides — Pterodactyl, Zero-IPv4 SSH & BOLTs",
  description:
    "Step-by-step operational guides for Vertex Nodes: 1-Click Pterodactyl Panel + Wings over Cloudflare Tunnels (with real screenshots), Zero-IPv4 SSH via sish/tmate/noVNC, and earning BOLTs with 72h activity renewals.",
  openGraph: {
    title: "Operational Guides · Vertex Nodes",
    description:
      "Complete visual walkthroughs for 1-Click Pterodactyl + Cloudflare Tunnel setup, Zero-IPv4 SSH access, and BOLTs free VPS lifecycle management.",
  },
};

export default function GuidesPage() {
  return (
    <div className="relative pb-24 pt-[calc(var(--nav-height)+40px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[400px] opacity-55"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 0%, var(--v-glow-primary) 0%, transparent 72%)",
        }}
      />

      <section className="container-page relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-capsule border border-line bg-plate/90 px-3.5 py-1.5 font-mono text-xs font-medium text-accent">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Operational Playbooks</span>
            </div>
            <h1 className="text-display font-semibold text-text">
              Vertex Deployment &amp; Operations Guides
            </h1>
            <p className="text-lede text-muted">
              Verified walkthroughs straight from Vertex&apos;s production panel — complete with click-to-zoom Cloudflare Tunnel screenshots, copyable Zero-IPv4 SSH commands, and exact BOLTs renewal rules.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/apps"
              className="inline-flex h-10 items-center rounded-capsule border border-line-strong bg-plate px-4 text-sm font-semibold text-text transition-colors hover:bg-surface"
            >
              Explore 1-Click Apps
            </Link>
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-capsule bg-accent px-5 text-sm font-semibold text-accent-contrast shadow-[0_0_24px_-6px_var(--v-glow-primary)] transition-all hover:brightness-110"
            >
              <span>Open Vertex Panel</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Interactive Tabbed Guides Hub */}
        <div className="mt-10">
          <GuidesHub />
        </div>

        {/* Need Help Card */}
        <div
          data-reveal
          className="plate-card mt-12 flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-7"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-row border border-line bg-surface text-accent">
              <MessageSquare className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-text">
                Stuck on a Tunnel Route or SSH Connection?
              </h2>
              <p className="max-w-xl text-sm text-muted">
                Ask Eon 24/7 AI support or our community helpers inside Discord — most Cloudflare Tunnel and tmate questions are resolved in under two minutes.
              </p>
            </div>
          </div>
          <a
            href={VERTEX_LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-capsule bg-accent px-5 text-sm font-semibold text-accent-contrast transition-all hover:brightness-110"
          >
            <span>Get Help on Discord</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
