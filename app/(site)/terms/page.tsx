import type { Metadata } from "next";
import Link from "next/link";
import { BOLTS_RULES, RESELLER_PROGRAM, VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service and Acceptable Use Policy for Vertex Nodes (dash.vertexnodes.top): zero crypto mining, no DDoS or abuse, Linux only free tiers, 72h renewal & 15 day deletion rules, crypto payment finality, and reseller terms.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service · Vertex Nodes",
    description:
      "Acceptable Use Policy, free VPS lifecycle rules, crypto payment finality, and B2B reseller program terms for Vertex Nodes.",
    url: "/terms",
  },
};

const SECTIONS = [
  { id: "eligibility", title: "1. Accounts & free tier limits" },
  { id: "aup", title: "2. Acceptable use policy" },
  { id: "free-lifecycle", title: "3. Free VPS lifecycle & 15 day deletion" },
  { id: "paid-crypto", title: "4. Paid plans & crypto payment finality" },
  { id: "resellers", title: "5. Reseller program terms" },
  { id: "apps-automation", title: "6. 1 click apps & VMGuard enforcement" },
  { id: "availability", title: "7. Liability, termination & contact" },
] as const;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

export default function TermsPage() {
  return (
    <div className="bg-black">
      {/* Header */}
      <section className="border-b border-[#272727] pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="container-page">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono caption-4 text-white/65">
              ./terms · Legal · Effective 2026
            </p>
            <h1 className="heading-1 text-white">
              Terms of service
            </h1>
            <p className="body-2 max-w-2xl text-white/65">
              These Terms govern your access to Vertex Nodes infrastructure, the
              Vertex Panel (
              <span className="font-mono text-white">dash.vertexnodes.top</span>),
              our community BOLTs economy, Paid Dedicated IPv4 virtual servers,
              1 click Applications, and the B2B Reseller Platform.
            </p>
          </div>
        </div>
      </section>

      <div className="container-page space-y-10 py-12 sm:py-16">
        {/* Key Policy Summary Strip */}
        <div className="panel-surface grid grid-cols-1 divide-y divide-[#272727] overflow-hidden md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="p-5">
            <p className="title-4 text-white">
              Zero mining · Zero abuse
            </p>
            <p className="mt-1 caption-4 leading-relaxed text-white/65">
              Cryptocurrency mining, DDoS attacks, botnets, and port scanning
              lead to immediate termination.
            </p>
          </div>
          <div className="p-5">
            <p className="title-4 text-white">
              Linux only free tiers &amp; 72h checks
            </p>
            <p className="mt-1 caption-4 leading-relaxed text-white/65">
              Windows is prohibited on free or invite VMs. Suspended VMs are
              permanently deleted after 15 days.
            </p>
          </div>
          <div className="p-5">
            <p className="title-4 text-white">
              Crypto settlement finality
            </p>
            <p className="mt-1 caption-4 leading-relaxed text-white/65">
              Confirmed cryptocurrency transactions are final once a KVM server
              is provisioned.
            </p>
          </div>
        </div>

        {/* Two column editorial layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sticky TOC */}
          <aside className="min-w-0 lg:col-span-4">
            <div className="panel-surface sticky top-28 p-5">
              <p className="font-mono caption-4 font-semibold text-white/65">
                On this page
              </p>
              <nav
                aria-label="Terms sections"
                className="mt-3 flex flex-col gap-1"
              >
                {SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className={`rounded-lg px-3 py-2 body-4 text-white/65 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#1F1F1F] hover:text-white ${FOCUS_RING}`}
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>
              <div className="mt-5 border-t border-[#272727] pt-4 caption-4 text-white/65">
                Also see our{" "}
                <Link
                  href="/privacy"
                  className={`rounded font-medium text-white underline underline-offset-4 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white/80 ${FOCUS_RING}`}
                >
                  Privacy policy
                </Link>
                .
              </div>
            </div>
          </aside>

          {/* Hairline Divided Legal Sections */}
          <article className="panel-surface min-w-0 divide-y divide-[#272727] overflow-hidden lg:col-span-8">
            <section id="eligibility" className="scroll-mt-28 space-y-3 p-6 sm:p-8">
              <h2 className="title-1 text-white">
                1. Accounts, BOLTs &amp; free tier limits
              </h2>
              <p className="body-4 text-white/65">
                By creating an account on{" "}
                <span className="font-mono text-white">
                  dash.vertexnodes.top
                </span>{" "}
                or using any Vertex service, you agree to maintain accurate
                account details and comply with these Terms. Free VPS access
                requires linking an authentic Discord account in good standing
                on{" "}
                <span className="font-mono text-white">discord.gg/freevps</span>
                .
              </p>
              <ul className="list-disc space-y-2.5 pl-5 body-4 text-white/65 marker:text-[#A3A3A3]">
                <li>
                  <strong className="text-white">
                    Non transferable BOLTs:
                  </strong>{" "}
                  BOLTs have no cash value, cannot be traded or transferred
                  between accounts, and are capped at{" "}
                  <span className="font-mono text-white tabular-nums">
                    {BOLTS_RULES.accountCap.toLocaleString("en-US")} BOLTs
                  </span>{" "}
                  per account.
                </li>
                <li>
                  <strong className="text-white">Instance cap:</strong> Free
                  accounts may operate at most{" "}
                  <span className="font-mono text-white tabular-nums">
                    {BOLTS_RULES.maxActiveFreeInstances}
                  </span>{" "}
                  active free VPS instances concurrently. Creating alt accounts
                  to farm invites, chat rewards, or bypass resource caps is
                  strictly prohibited and grounds for permanent ban.
                </li>
                <li>
                  <strong className="text-white">Valid invites:</strong> Invited
                  Discord accounts must be older than 3 months and remain
                  genuine community members. Artificial, botted, or fake invites
                  are revoked without warning.
                </li>
              </ul>
            </section>

            <section id="aup" className="scroll-mt-28 space-y-3 p-6 sm:p-8">
              <h2 className="title-1 text-white">
                2. Acceptable use policy (strictly enforced)
              </h2>
              <p className="body-4 text-white/65">
                To keep high RAM Ryzen 9 5950X nodes fast and online for
                legitimate developers and game hosts, the following activities
                are strictly forbidden on all Vertex servers (Free, Paid, and
                Reseller):
              </p>
              <ul className="list-disc space-y-2.5 pl-5 body-4 text-white/65 marker:text-[#A3A3A3]">
                <li>
                  <strong className="text-white">
                    No cryptocurrency mining:
                  </strong>{" "}
                  Mining, staking pool proof of work, XMRig, Stratum
                  connections, or CPU/GPU abusing hash workloads are prohibited
                  and subject to automated termination.
                </li>
                <li>
                  <strong className="text-white">
                    No DDoS, botnets, or network abuse:
                  </strong>{" "}
                  Outbound denial of service attacks, UDP/SYN floods, stressers,
                  unauthorized port scanning, credential stuffing, phishing,
                  malware distribution, or spam relays are banned.
                </li>
                <li>
                  <strong className="text-white">
                    No Windows on free or invite tiers:
                  </strong>{" "}
                  Free and BOLTs earned KVM tiers are strictly Linux only
                  (Ubuntu, Debian, Alpine, Arch, AlmaLinux). Uploading or
                  installing Windows ISOs on free or invite tiers violates these
                  Terms and triggers suspension.
                </li>
                <li>
                  <strong className="text-white">
                    No illegal content or abuse of nested hosts:
                  </strong>{" "}
                  You are responsible for all workloads running inside your VM,
                  including Docker containers and nested Incus containers
                  provisioned for third parties.
                </li>
              </ul>
            </section>

            <section id="free-lifecycle" className="scroll-mt-28 space-y-3 p-6 sm:p-8">
              <h2 className="title-1 text-white">
                3. Free VPS lifecycle, 72 hour renewal &amp; 15 day deletion rule
              </h2>
              <p className="body-4 text-white/65">
                Free KVM instances are community subsidized and follow a strict
                automated lifecycle to reclaim abandoned hardware:
              </p>
              <ul className="list-disc space-y-2.5 pl-5 body-4 text-white/65 marker:text-[#A3A3A3]">
                <li>
                  <strong className="text-white">
                    72 hour activity check:
                  </strong>{" "}
                  Every{" "}
                  <span className="font-mono text-white tabular-nums">
                    {BOLTS_RULES.activityCheckHours} hours
                  </span>
                  , you must complete 1 Shrinkme.io + Cloudflare Turnstile
                  verification link from your dashboard. Bypassing, scripting,
                  or automating ad unlock links is prohibited.
                </li>
                <li>
                  <strong className="text-white">
                    Grace window &amp; reactivation:
                  </strong>{" "}
                  When the 72 hour timer expires, a{" "}
                  <span className="font-mono text-white tabular-nums">
                    {BOLTS_RULES.graceWindowMinutes} minute
                  </span>{" "}
                  grace window begins before the VM is suspended. Suspended VMs
                  can be restored by completing{" "}
                  <span className="font-mono text-white tabular-nums">
                    {BOLTS_RULES.reactivationLinksRequired}
                  </span>{" "}
                  verification links.
                </li>
                <li>
                  <strong className="text-white">
                    Monthly BOLTs renewal:
                  </strong>{" "}
                  Free VMs also renew on a{" "}
                  <span className="font-mono text-white tabular-nums">
                    {BOLTS_RULES.billingCycleDays} day
                  </span>{" "}
                  cycle using BOLTs matching the tier cost.
                </li>
                <li>
                  <strong className="text-white">
                    15 day permanent deletion:
                  </strong>{" "}
                  Any VM remaining suspended for{" "}
                  <span className="font-mono text-white tabular-nums">
                    {BOLTS_RULES.suspensionDeletionDays} days
                  </span>{" "}
                  is permanently deleted along with all local disks and
                  snapshots. Vertex cannot recover purged VMs; you remain solely
                  responsible for maintaining off site backups.
                </li>
              </ul>
            </section>

            <section id="paid-crypto" className="scroll-mt-28 space-y-3 p-6 sm:p-8">
              <h2 className="title-1 text-white">
                4. Paid Dedicated IPv4 plans &amp; crypto payment finality
              </h2>
              <p className="body-4 text-white/65">
                Paid Dedicated IPv4 KVM servers are quoted via official Discord
                sales tickets and settled primarily in cryptocurrency (BTC, ETH,
                SOL, USDT, LTC). Paid servers are exempt from 72 hour Shrinkme.io
                activity checks and ad unlock gates.
              </p>
              <ul className="list-disc space-y-2.5 pl-5 body-4 text-white/65 marker:text-[#A3A3A3]">
                <li>
                  <strong className="text-white">Payment finality:</strong> Due
                  to the irreversible nature of blockchain settlement and
                  instant Proxmox resource allocation, cryptocurrency payments
                  are final and non refundable once your server is provisioned,
                  except where Vertex fails to deliver the agreed infrastructure
                  due to a verified platform outage.
                </li>
                <li>
                  <strong className="text-white">
                    Network fees &amp; underpayments:
                  </strong>{" "}
                  Buyers are responsible for blockchain network fees and sending
                  the exact quoted invoice amount within the gateway expiration
                  window.
                </li>
              </ul>
            </section>

            <section id="resellers" className="scroll-mt-28 space-y-3 p-6 sm:p-8">
              <h2 className="title-1 text-white">
                5. Reseller program terms
              </h2>
              <p className="body-4 text-white/65">
                Reseller privileges are granted to admin vetted partners.
                Partners agree to abide by the following commercial rules:
              </p>
              <ul className="list-disc space-y-2.5 pl-5 body-4 text-white/65 marker:text-[#A3A3A3]">
                <li>
                  <strong className="text-white">
                    Zero cost vs. own inventory:
                  </strong>{" "}
                  Zero cost partners pay $0 upfront and are strictly capped at a{" "}
                  <span className="font-mono text-white tabular-nums">30%</span>{" "}
                  markup over wholesale base price (retaining 100% of markup).
                  Own inventory partners bring prepaid or allocated wholesale
                  capacity, set custom retail pricing, and receive 100% of
                  checkout proceeds.
                </li>
                <li>
                  <strong className="text-white">
                    Referral commissions &amp; payouts:
                  </strong>{" "}
                  Eligible partners earn{" "}
                  <span className="font-mono text-white tabular-nums">
                    {RESELLER_PROGRAM.referralCommissionPct}%
                  </span>{" "}
                  on referred resellers&apos; net profits. Withdrawals via
                  NOWPayments or Maxelpay require a minimum balance of roughly{" "}
                  <span className="font-mono text-white tabular-nums">$10 USD</span>{" "}
                  (10 USDT, 0.05 SOL, 0.0002 BTC, 0.15 LTC, or 0.003 ETH).
                </li>
                <li>
                  <strong className="text-white">End client compliance:</strong>{" "}
                  Resellers must enforce Vertex&apos;s Acceptable Use Policy
                  across their end buyers. Repeated unmitigated abuse
                  originating from a reseller&apos;s clients may result in
                  account review or suspension.
                </li>
              </ul>
            </section>

            <section id="apps-automation" className="scroll-mt-28 space-y-3 p-6 sm:p-8">
              <h2 className="title-1 text-white">
                6. 1 click applications, QEMU Guest Agent &amp; VMGuard
              </h2>
              <p className="body-4 text-white/65">
                Using Vertex&apos;s 1 click installers (Pterodactyl Panel +
                Wings, Incus VPS Discord Bot + VMGuard) or 1 click tmate Repair
                authorizes Vertex Panel to execute automated setup and
                diagnostic scripts inside your guest VM via the Proxmox QEMU
                Guest Agent. When deploying nested container hosts, you are
                encouraged to keep VMGuard active in{" "}
                <span className="font-mono text-white">
                  TERMINATE_CONFIRMED
                </span>{" "}
                mode to protect your host server from abusive sub containers.
              </p>
            </section>

            <section id="availability" className="scroll-mt-28 space-y-4 p-6 sm:p-8">
              <h2 className="title-1 text-white">
                7. Service availability, suspension &amp; contact
              </h2>
              <p className="body-4 text-white/65">
                Vertex provides free and community earned infrastructure on an
                &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. We
                reserve the right to perform scheduled or emergency maintenance,
                adjust BOLTs reward rates or tier caps to protect cluster
                stability, and suspend accounts that violate these Terms.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${VERTEX_LINKS.supportEmail}`}
                  className={`panel-btn-secondary button-sm inline-flex h-10 items-center justify-center px-4 font-mono transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] ${FOCUS_RING}`}
                >
                  {VERTEX_LINKS.supportEmail}
                </a>
                <a
                  href={VERTEX_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`panel-cta button-sm inline-flex h-10 items-center justify-center px-4 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98] ${FOCUS_RING}`}
                >
                  Discord support tickets
                </a>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
