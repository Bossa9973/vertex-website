import { TaglineReveal } from "@/components/motion/tagline-reveal";

const STATEMENT_LINES = [
  "Bare metal performance should not sit behind enterprise invoices.",
  "Bring your community, keep your server active, and build on real hardware.",
] as const;

export function TaglineRevealBand() {
  return (
    <section
      aria-label="Core hardware commitment"
      className="relative overflow-x-hidden bg-black py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="blueprint-grid absolute inset-0 opacity-60" />
        <div className="grain absolute inset-0 opacity-[0.04]" />
      </div>

      <div className="container-page relative z-10">
        <TaglineReveal lines={STATEMENT_LINES} />
      </div>
    </section>
  );
}
