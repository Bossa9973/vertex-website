import { ArrowUpRight, MessageCircle } from "lucide-react";
import { VertexMark } from "@/components/vertex-logo";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative border-t border-line py-24 sm:py-32"
    >
      <div className="container-page">
        <div
          data-reveal=""
          className="plate-card relative overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20"
        >
          <div
            className="pointer-events-none absolute inset-0 grid-backdrop opacity-50"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-0 left-1/2 h-56 w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-3xl"
            style={{ background: "var(--v-glow-primary)" }}
            aria-hidden="true"
          />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-control bg-accent text-accent-contrast shadow-[0_0_32px_-4px_var(--v-glow-primary)]"
              aria-hidden="true"
            >
              <VertexMark className="h-6 w-6" />
            </span>

            <h2
              id="final-cta-heading"
              className="mt-6 text-headline font-semibold text-text"
            >
              Deploy your Ryzen 9 KVM VPS in under 60 seconds.
            </h2>

            <p className="mt-4 max-w-xl text-lede text-muted">
              Sign in with Discord, Google, or email on Vertex Panel to claim BOLTs,
              launch 1-click Pterodactyl over Cloudflare Tunnels, or request a dedicated
              public IPv4 node.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={VERTEX_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-capsule bg-accent px-6 text-sm font-semibold text-accent-contrast shadow-[0_12px_32px_-10px_var(--v-glow-primary)] transition-all hover:brightness-110 active:scale-[0.98]"
              >
                <span>Open Vertex Panel</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={VERTEX_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-capsule border border-line-strong bg-surface px-6 text-sm font-semibold text-text transition-colors hover:border-accent hover:bg-raised active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4 text-discord" aria-hidden="true" />
                <span>Join Discord Community</span>
                <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
