import { TaglineReveal } from "@/components/motion/tagline-reveal";

const STATEMENT_LINES = [
  "Bare metal performance should not sit behind enterprise invoices.",
  "Bring your community, keep your server active, and build on real hardware.",
] as const;

export function TaglineRevealBand() {
  return (
    <section
      aria-label="Core hardware commitment"
      className="relative scroll-mt-24 overflow-x-hidden border-y border-[#272727] bg-[#131209] py-24"
    >
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6">
        <TaglineReveal
          lines={STATEMENT_LINES}
          className="heading-2 max-w-[680px]"
        />
      </div>
    </section>
  );
}
