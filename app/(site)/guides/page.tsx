import type { Metadata } from "next";
import Link from "next/link";
import { GuidesHub } from "@/components/guides/guides-hub";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Operational Guides — Pterodactyl, Zero-IPv4 SSH & BOLTs",
  description:
    "Step-by-step operational guides for Vertex Nodes: 1-Click Pterodactyl Panel + Wings over Cloudflare Tunnels (with real screenshots), Zero-IPv4 SSH via sish/tmate/noVNC, and earning BOLTs with 72h activity renewals.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Operational Guides · Vertex Nodes",
    description:
      "Complete visual walkthroughs for 1-Click Pterodactyl + Cloudflare Tunnel setup, Zero-IPv4 SSH access, and BOLTs free VPS lifecycle management.",
    url: "/guides",
  },
};

export default function GuidesPage() {
  return (
    <div className="relative overflow-hidden bg-black pb-20 pt-[calc(var(--nav-height)+40px)] sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-80"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 0%, var(--v-glow-primary) 0%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-[0.035]"
      />

      <div className="container-page relative z-10 space-y-10">
        <header className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
              Operational Playbooks
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
              Vertex Deployment &amp; Operations Guides
            </h1>
            <p className="text-base leading-relaxed text-neutral-400 sm:text-lg">
              Production walkthroughs for 1-Click Pterodactyl over Cloudflare
              Tunnels, Zero-IPv4 SSH access, and BOLTs free VPS lifecycle
              renewals.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/apps"
              className="panel-btn-secondary inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-medium transition-colors hover:border-white/25 hover:text-white"
            >
              Explore 1-Click Apps
            </Link>
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="panel-cta inline-flex h-10 items-center justify-center rounded-xl px-5 text-sm font-medium transition-all hover:brightness-110"
            >
              Open Vertex Panel
            </a>
          </div>
        </header>

        <GuidesHub />

        {/* Bottom Support Band */}
        <section className="panel-surface flex flex-col items-start justify-between gap-5 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-7">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-white">
              Need help with a Tunnel route or SSH session?
            </h2>
            <p className="max-w-xl text-sm text-neutral-400">
              Ask Eon 24/7 AI support or community helpers inside Discord for
              Cloudflare Tunnel, tmate, and renewal troubleshooting.
            </p>
          </div>
          <a
            href={VERTEX_LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="panel-cta inline-flex h-10 shrink-0 items-center justify-center rounded-xl px-5 text-sm font-medium transition-all hover:brightness-110"
          >
            Get help on Discord
          </a>
        </section>
      </div>
    </div>
  );
}
