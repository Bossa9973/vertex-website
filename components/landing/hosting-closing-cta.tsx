import { ArrowRight, Check } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { VERTEX_LINKS } from "@/lib/vertex-data";

const CLOSING_CHECKLIST = [
  "Bare metal Ryzen 9",
  "Custom Vertex Panel",
  "One click Pterodactyl",
  "Reverse SSH & noVNC",
  "15 day disk recovery",
  "Zero credit card or KYC",
] as const;

export function HostingClosingCta() {
  return (
    <section
      aria-labelledby="hosting-closing-heading"
      className="relative overflow-x-hidden border-t border-[#272727] bg-[#131209] py-24"
    >
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0"
      />

      <div className="container-page relative z-10">
        <ScrollReveal>
          <div className="max-w-[680px]">
            <h2 id="hosting-closing-heading" className="heading-2 text-white">
              Stop overthinking it. Launch your server.
            </h2>

            <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              {CLOSING_CHECKLIST.map((item) => (
                <li
                  key={item}
                  className="body-6 flex items-center gap-2 text-[#A3A3A3]"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-[#10B981]"
                    weight="regular"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href={VERTEX_LINKS.panelRegister}
                target="_blank"
                rel="noopener noreferrer"
                className="button-md inline-flex items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 text-black transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-neutral-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#131209]"
              >
                <span>Create free server</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0"
                  weight="regular"
                  aria-hidden="true"
                />
              </a>
            </div>

            <p className="body-6 mt-6 text-[#A3A3A3]">
              Need dedicated IPv4, Windows ISOs, or wholesale capacity?{" "}
              <Link
                href="/plans"
                className="text-white underline decoration-[#313131] underline-offset-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#131209]"
              >
                View paid plans
              </Link>{" "}
              and{" "}
              <Link
                href="/resellers"
                className="text-white underline decoration-[#313131] underline-offset-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#131209]"
              >
                resellers
              </Link>
              .
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
