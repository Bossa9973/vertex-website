import { VERTEX_LINKS } from "@/lib/vertex-data";

export function HostingClosingCta() {
  return (
    <section
      aria-labelledby="hosting-closing-heading"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#06070a] py-14 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 90% at 85% 50%, rgba(37, 99, 235, 0.16) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0 opacity-[0.035]"
      />

      <div className="container-page relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2
            id="hosting-closing-heading"
            className="text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl"
          >
            Deploy on Ryzen 9 5950X infrastructure
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-neutral-400 sm:text-base">
            Claim 1,000 BOLTs in Discord for VPS Nano (13 GB DDR4), or open a
            ticket for a dedicated IPv4 server.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={VERTEX_LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="panel-btn-secondary inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-medium transition-colors hover:border-white/25 hover:text-white"
          >
            Join Discord
          </a>
          <a
            href={VERTEX_LINKS.panel}
            target="_blank"
            rel="noopener noreferrer"
            className="panel-cta inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-medium transition-all hover:brightness-110"
          >
            Open Panel
          </a>
        </div>
      </div>
    </section>
  );
}
