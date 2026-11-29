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
          className="plate-card relative overflow-hidden border-t-blue-500/35 px-6 py-14 text-center sm:px-12 sm:py-20"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 grid-backdrop opacity-45"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
            <VertexMark className="h-8 w-9 text-white" />

            <h2
              id="final-cta-heading"
              className="mt-6 text-headline font-semibold text-text"
            >
              Deploy your Ryzen 9 KVM VPS in under 60 seconds.
            </h2>

            <p className="mt-4 max-w-xl text-lede text-muted">
              Sign in with Discord, Google, or email on Vertex Panel to claim
              BOLTs, launch 1-click Pterodactyl over Cloudflare Tunnels, or
              request a dedicated public IPv4 node.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={VERTEX_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                className="panel-cta inline-flex h-12 items-center px-6 text-sm font-semibold transition-all hover:brightness-110 active:scale-[0.98]"
              >
                Open Vertex Panel
              </a>

              <a
                href={VERTEX_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="panel-btn-secondary inline-flex h-12 items-center px-6 text-sm font-semibold transition-colors hover:border-line-strong hover:bg-raised active:scale-[0.98]"
              >
                Join Discord Community
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
