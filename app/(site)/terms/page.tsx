import type { Metadata } from "next";
import Link from "next/link";
import { BOLTS_RULES, RESELLER_PROGRAM, VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service and Acceptable Use Policy for Vertex Nodes (dash.vertexnodes.top): zero crypto mining, no DDoS or abuse, Linux-only free tiers, 72h renewal & 15-day deletion rules, crypto payment finality, and reseller terms.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service · Vertex Nodes",
    description:
      "Acceptable Use Policy, free VPS lifecycle rules, crypto payment finality, and B2B reseller program terms for Vertex Nodes.",
    url: "/terms",
  },
};

const SECTIONS = [
  { id: "eligibility", title: "1. Accounts & Free Tier Limits" },
  { id: "aup", title: "2. Acceptable Use Policy" },
  { id: "free-lifecycle", title: "3. Free VPS Lifecycle & 15-Day Deletion" },
  { id: "paid-crypto", title: "4. Paid Plans & Crypto Payment Finality" },
  { id: "resellers", title: "5. Reseller Program Terms" },
  { id: "apps-automation", title: "6. 1-Click Apps & VMGuard Enforcement" },
  { id: "availability", title: "7. Liability, Termination & Contact" },
] as const;

export default function TermsPage() {
  return (
    <div className="bg-black pb-20 pt-[calc(var(--nav-height)+40px)] sm:pb-24">
      <div className="container-page space-y-10">
        {/* Header */}
        <header className="max-w-3xl space-y-3 border-b border-white/[0.08] pb-8">
          <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
            Legal · Effective 2026
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
            Terms of Service
          </h1>
          <p className="text-base leading-relaxed text-neutral-400 sm:text-lg">
            These Terms govern your access to Vertex Nodes infrastructure, the
            Vertex Panel (
            <span className="font-mono text-white">dash.vertexnodes.top</span>),
            our community BOLTs economy, Paid Dedicated-IPv4 virtual servers,
            1-Click Applications, and the B2B Reseller Platform.
          </p>
        </header>

        {/* Key Policy Summary Strip */}
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07080b] md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="p-5">
            <p className="text-sm font-semibold text-white">
              Zero Mining · Zero Abuse
            </p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-400">
              Cryptocurrency mining, DDoS attacks, botnets, and port scanning
              lead to immediate termination.
            </p>
          </div>
          <div className="p-5">
            <p className="text-sm font-semibold text-white">
              Linux-Only Free Tiers &amp; 72h Checks
            </p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-400">
              Windows is prohibited on free/invite VMs. Suspended VMs are
              permanently deleted after 15 days.
            </p>
          </div>
          <div className="p-5">
            <p className="text-sm font-semibold text-white">
              Crypto Settlement Finality
            </p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-400">
              Confirmed cryptocurrency transactions are final once a KVM server
              is provisioned.
            </p>
          </div>
        </div>

        {/* Two-column editorial layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sticky TOC */}
          <aside className="lg:col-span-4">
            <div className="sticky top-[calc(var(--nav-height)+24px)] rounded-2xl border border-white/[0.08] bg-[#07080b] p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                On This Page
              </p>
              <nav
                aria-label="Terms sections"
                className="mt-3 flex flex-col gap-1"
              >
                {SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="rounded-lg px-3 py-2 text-sm text-neutral-400 transition-colors hover:bg-white/[0.04] hover:text-white"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>
              <div className="mt-5 border-t border-white/[0.08] pt-4 text-xs text-neutral-400">
                Also see our{" "}
                <Link
                  href="/privacy"
                  className="font-medium text-blue-400 underline-offset-4 hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </div>
            </div>
          </aside>

          {/* Hairline-Divided Legal Sections */}
          <article className="divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07080b] lg:col-span-8">
            <section id="eligibility" className="space-y-3 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                1. Accounts, BOLTs &amp; Free Tier Limits
              </h2>
              <p className="text-sm leading-relaxed text-neutral-400">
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
              <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-neutral-400 marker:text-blue-400">
                <li>
                  <strong className="text-white">
                    Non-Transferable BOLTs:
                  </strong>{" "}
                  BOLTs have no cash value, cannot be traded or transferred
                  between accounts, and are capped at{" "}
                  <span className="font-mono text-white">
                    {BOLTS_RULES.accountCap.toLocaleString("en-US")} BOLTs
                  </span>{" "}
                  per account.
                </li>
                <li>
                  <strong className="text-white">Instance Cap:</strong> Free
                  accounts may operate at most{" "}
                  <span className="font-mono text-white">
                    {BOLTS_RULES.maxActiveFreeInstances}
                  </span>{" "}
                  active free VPS instances concurrently. Creating alt accounts
                  to farm invites, chat rewards, or bypass resource caps is
                  strictly prohibited and grounds for permanent ban.
                </li>
                <li>
                  <strong className="text-white">Valid Invites:</strong> Invited
                  Discord accounts must be older than 3 months and remain
                  genuine community members. Artificial, botted, or fake invites
                  are revoked without warning.
                </li>
              </ul>
            </section>

            <section id="aup" className="space-y-3 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                2. Acceptable Use Policy (Strictly Enforced)
              </h2>
              <p className="text-sm leading-relaxed text-neutral-400">
                To keep high-RAM Ryzen 9 5950X nodes fast and online for
                legitimate developers and game hosts, the following activities
                are strictly forbidden on all Vertex servers (Free, Paid, and
                Reseller):
              </p>
              <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-neutral-400 marker:text-blue-400">
                <li>
                  <strong className="text-white">
                    No Cryptocurrency Mining:
                  </strong>{" "}
                  Mining, staking-pool proof-of-work, XMRig, Stratum
                  connections, or CPU/GPU-abusing hash workloads are prohibited
                  and subject to automated termination.
                </li>
                <li>
                  <strong className="text-white">
                    No DDoS, Botnets, or Network Abuse:
                  </strong>{" "}
                  Outbound denial-of-service attacks, UDP/SYN floods, stressers,
                  unauthorized port scanning, credential stuffing, phishing,
                  malware distribution, or spam relays are banned.
                </li>
                <li>
                  <strong className="text-white">
                    No Windows on Free / Invite Tiers:
                  </strong>{" "}
                  Free and BOLTs-earned KVM tiers are strictly Linux-only
                  (Ubuntu, Debian, Alpine, Arch, AlmaLinux). Uploading or
                  installing Windows ISOs on free or invite tiers violates these
                  Terms and triggers suspension.
                </li>
                <li>
                  <strong className="text-white">
                    No Illegal Content or Abuse of Nested Hosts:
                  </strong>{" "}
                  You are responsible for all workloads running inside your VM,
                  including Docker containers and nested Incus containers
                  provisioned for third parties.
                </li>
              </ul>
            </section>

            <section id="free-lifecycle" className="space-y-3 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                3. Free VPS Lifecycle, 72-Hour Renewal &amp; 15-Day Deletion Rule
              </h2>
              <p className="text-sm leading-relaxed text-neutral-400">
                Free KVM instances are community-subsidized and follow a strict
                automated lifecycle to reclaim abandoned hardware:
              </p>
              <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-neutral-400 marker:text-blue-400">
                <li>
                  <strong className="text-white">
                    72-Hour Activity Check:
                  </strong>{" "}
                  Every{" "}
                  <span className="font-mono text-white">
                    {BOLTS_RULES.activityCheckHours} hours
                  </span>
                  , you must complete 1 Shrinkme.io + Cloudflare Turnstile
                  verification link from your dashboard. Bypassing, scripting,
                  or automating ad-unlock links is prohibited.
                </li>
                <li>
                  <strong className="text-white">
                    Grace Window &amp; Reactivation:
                  </strong>{" "}
                  When the 72-hour timer expires, a{" "}
                  <span className="font-mono text-white">
                    {BOLTS_RULES.graceWindowMinutes}-minute
                  </span>{" "}
                  grace window begins before the VM is suspended. Suspended VMs
                  can be restored by completing{" "}
                  <span className="font-mono text-white">
                    {BOLTS_RULES.reactivationLinksRequired}
                  </span>{" "}
                  verification links.
                </li>
                <li>
                  <strong className="text-white">
                    Monthly BOLTs Renewal:
                  </strong>{" "}
                  Free VMs also renew on a{" "}
                  <span className="font-mono text-white">
                    {BOLTS_RULES.billingCycleDays}-day
                  </span>{" "}
                  cycle using BOLTs matching the tier cost.
                </li>
                <li>
                  <strong className="text-white">
                    15-Day Permanent Deletion:
                  </strong>{" "}
                  Any VM remaining suspended for{" "}
                  <span className="font-mono text-white">
                    {BOLTS_RULES.suspensionDeletionDays} days
                  </span>{" "}
                  is permanently deleted along with all local disks and
                  snapshots. Vertex cannot recover purged VMs; you remain solely
                  responsible for maintaining off-site backups.
                </li>
              </ul>
            </section>

            <section id="paid-crypto" className="space-y-3 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                4. Paid Dedicated-IPv4 Plans &amp; Crypto Payment Finality
              </h2>
              <p className="text-sm leading-relaxed text-neutral-400">
                Paid Dedicated-IPv4 KVM servers are quoted via official Discord
                sales tickets and settled primarily in cryptocurrency (BTC, ETH,
                SOL, USDT, LTC). Paid servers are exempt from 72-hour
                Shrinkme.io activity checks and ad-unlock gates.
              </p>
              <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-neutral-400 marker:text-blue-400">
                <li>
                  <strong className="text-white">Payment Finality:</strong> Due
                  to the irreversible nature of blockchain settlement and
                  instant Proxmox resource allocation, cryptocurrency payments
                  are final and non-refundable once your server is provisioned,
                  except where Vertex fails to deliver the agreed infrastructure
                  due to a verified platform outage.
                </li>
                <li>
                  <strong className="text-white">
                    Network Fees &amp; Underpayments:
                  </strong>{" "}
                  Buyers are responsible for blockchain network fees and sending
                  the exact quoted invoice amount within the gateway expiration
                  window.
                </li>
              </ul>
            </section>

            <section id="resellers" className="space-y-3 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                5. Reseller Program Terms
              </h2>
              <p className="text-sm leading-relaxed text-neutral-400">
                Reseller privileges are granted to admin-vetted partners.
                Partners agree to abide by the following commercial rules:
              </p>
              <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-neutral-400 marker:text-blue-400">
                <li>
                  <strong className="text-white">
                    Zero-Cost vs. Own-Inventory:
                  </strong>{" "}
                  Zero-Cost partners pay $0 upfront and are strictly capped at
                  a <span className="font-mono text-white">30%</span> markup
                  over wholesale base price (retaining 100% of markup).
                  Own-Inventory partners bring prepaid/allocated wholesale
                  capacity, set custom retail pricing, and receive 100% of
                  checkout proceeds.
                </li>
                <li>
                  <strong className="text-white">
                    Referral Commissions &amp; Payouts:
                  </strong>{" "}
                  Eligible partners earn{" "}
                  <span className="font-mono text-white">
                    {RESELLER_PROGRAM.referralCommissionPct}%
                  </span>{" "}
                  on referred resellers&apos; net profits. Withdrawals via
                  NOWPayments or Maxelpay require a minimum balance of roughly{" "}
                  <span className="font-mono text-white">$10 USD</span> (10
                  USDT, 0.05 SOL, 0.0002 BTC, 0.15 LTC, or 0.003 ETH).
                </li>
                <li>
                  <strong className="text-white">End-Client Compliance:</strong>{" "}
                  Resellers must enforce Vertex&apos;s Acceptable Use Policy
                  across their end buyers. Repeated unmitigated abuse
                  originating from a reseller&apos;s clients may result in
                  account review or suspension.
                </li>
              </ul>
            </section>

            <section id="apps-automation" className="space-y-3 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                6. 1-Click Applications, QEMU Guest Agent &amp; VMGuard
              </h2>
              <p className="text-sm leading-relaxed text-neutral-400">
                Using Vertex&apos;s 1-Click installers (Pterodactyl Panel +
                Wings, Incus VPS Discord Bot + VMGuard) or 1-Click tmate Repair
                authorizes Vertex Panel to execute automated setup and
                diagnostic scripts inside your guest VM via the Proxmox QEMU
                Guest Agent. When deploying nested container hosts, you are
                encouraged to keep VMGuard active in{" "}
                <span className="font-mono text-white">
                  TERMINATE_CONFIRMED
                </span>{" "}
                mode to protect your host server from abusive sub-containers.
              </p>
            </section>

            <section id="availability" className="space-y-4 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                7. Service Availability, Suspension &amp; Contact
              </h2>
              <p className="text-sm leading-relaxed text-neutral-400">
                Vertex provides free and community-earned infrastructure on an
                &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis. We
                reserve the right to perform scheduled or emergency maintenance,
                adjust BOLTs reward rates or tier caps to protect cluster
                stability, and suspend accounts that violate these Terms.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${VERTEX_LINKS.supportEmail}`}
                  className="panel-btn-secondary inline-flex h-10 items-center justify-center rounded-xl px-4 font-mono text-xs font-medium transition-colors hover:border-white/25 hover:text-white"
                >
                  {VERTEX_LINKS.supportEmail}
                </a>
                <a
                  href={VERTEX_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-cta inline-flex h-10 items-center justify-center rounded-xl px-4 text-xs font-medium transition-all hover:brightness-110"
                >
                  Discord Support Tickets
                </a>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
