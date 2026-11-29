import type { CSSProperties } from "react";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export function HostingClosingCta() {
  return (
    <section
      aria-labelledby="hosting-closing-heading"
      className="relative overflow-hidden border-y border-white/[0.08] bg-[#08090c]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 88% 55%, rgba(37, 99, 235, 0.22), transparent 55%)",
        }}
        aria-hidden="true"
      />
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.04]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-center lg:justify-between">
        <div data-reveal="" className="max-w-xl">
          <h2
            id="hosting-closing-heading"
            className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
          >
            Start with five invites — zero card required.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-400">
            Claim 1,000 BOLTs in Discord for VPS Nano (13 GB DDR4), or launch a
            paid dedicated IPv4 server in minutes.
          </p>
        </div>

        <div
          data-reveal=""
          style={{ "--delay": "80ms" } as CSSProperties}
          className="flex flex-wrap items-center gap-3"
        >
          <a
            href={VERTEX_LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="panel-btn-secondary inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-medium transition-colors hover:border-white/25 hover:text-white"
          >
            Join Discord
          </a>
          <a
            href={VERTEX_LINKS.panel}
            target="_blank"
            rel="noopener noreferrer"
            className="panel-cta inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-medium transition-all hover:brightness-110"
          >
            Open Panel
          </a>
        </div>
      </div>
    </section>
  );
}
