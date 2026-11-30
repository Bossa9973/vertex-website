import { CheckCircle, XCircle } from "@phosphor-icons/react/ssr";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

interface ComparisonPoint {
  title: string;
  detail: string;
}

const BOTTLENECK_POINTS: readonly ComparisonPoint[] = [
  {
    title: "Memory starvation under load",
    detail:
      "2 GB shared plans crash modded Minecraft, Rust, and multi container Docker stacks with out of memory kills.",
  },
  {
    title: "Throttled vCPU steal",
    detail:
      "Oversold cores stall tick rates and build pipelines whenever neighboring tenants spike.",
  },
  {
    title: "Identity checks and card locks",
    detail:
      "KYC verification and recurring credit card holds block builders, students, and international teams.",
  },
  {
    title: "No nested virtualization",
    detail:
      "Locked container kernels block Proxmox LXC, Incus, Docker bridge rules, and custom Linux tooling.",
  },
];

const VERTEX_POINTS: readonly ComparisonPoint[] = [
  {
    title: "13 GB to 96 GB DDR4 ECC",
    detail:
      "Error correcting memory headroom keeps JVM heaps, databases, and busy game worlds online.",
  },
  {
    title: "AMD Ryzen 9 5950X compute",
    detail:
      "Up to 16 Zen 3 vCPUs and NVMe Gen4 RAID storage sustain fast single core tick performance.",
  },
  {
    title: "Full Proxmox VE KVM isolation",
    detail:
      "Dedicated kernel space gives you root access, Docker, and nested Incus LXC containers.",
  },
  {
    title: "Discord BOLTs or crypto IPv4",
    detail:
      "Earn free capacity through community activity or unlock dedicated IPv4 from $14 a month with zero KYC.",
  },
];

export function ProblemSolutionBand() {
  return (
    <section
      aria-labelledby="problem-solution-heading"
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
        <ScrollReveal>
          <div className="max-w-2xl">
            <h2
              id="problem-solution-heading"
              className="heading-2 text-white"
            >
              Built where cheap shared VPSs break down
            </h2>
            <p className="body-3 mt-4 max-w-[680px] text-neutral-400">
              Low memory boxes and identity paywalls stall modded game servers,
              Docker stacks, and container labs before they start.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-2">
            {/* Bottleneck Contrast Card */}
            <article className="panel-surface flex flex-col justify-between rounded-2xl p-2">
              <div className="rounded-lg p-4 sm:p-6">
                <p className="caption-3 text-neutral-400">
                  Typical budget hosts
                </p>
                <h3 className="title-2 mt-2 text-white">
                  2 GB noisy neighbors and KYC gates
                </h3>

                <ul className="mt-6 space-y-4">
                  {BOTTLENECK_POINTS.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <XCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500"
                        weight="fill"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="title-4 text-neutral-200">{item.title}</p>
                        <p className="body-4 mt-1 text-neutral-400">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="panel-well mt-2 rounded-lg p-4">
                <p className="caption-2 font-mono break-words text-neutral-400">
                  2 GB shared RAM · High CPU steal · KYC required
                </p>
              </div>
            </article>

            {/* Vertex Bare Metal Card */}
            <article className="panel-surface flex flex-col justify-between rounded-2xl p-2">
              <div className="rounded-lg p-4 sm:p-6">
                <p className="caption-3 text-blue-400">Vertex bare metal KVM</p>
                <h3 className="title-2 mt-2 text-white">
                  Ryzen 9 5950X and nested Proxmox
                </h3>

                <ul className="mt-6 space-y-4">
                  {VERTEX_POINTS.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <CheckCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                        weight="fill"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="title-4 text-white">{item.title}</p>
                        <p className="body-4 mt-1 text-neutral-300">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="panel-well mt-2 rounded-lg p-4">
                <p className="caption-2 font-mono break-words text-neutral-200">
                  13 GB to 96 GB DDR4 ECC · NVMe Gen4 · Nested KVM
                </p>
              </div>
            </article>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
