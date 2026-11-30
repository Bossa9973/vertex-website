import type { Metadata } from "next";
import Link from "next/link";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Vertex Nodes: cookieless marketing website plus transparent Discord/Google OAuth, Proxmox telemetry, crypto checkout, and Eon AI data handling.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy · Vertex Nodes",
    description:
      "Cookieless marketing website and minimal data collection across Vertex Panel OAuth, Proxmox telemetry, crypto billing, and Eon CLI.",
    url: "/privacy",
  },
};

const SECTIONS = [
  { id: "marketing-site", title: "1. Cookieless Marketing Website" },
  { id: "oauth-panel", title: "2. Account, Discord & Google OAuth Data" },
  { id: "infrastructure", title: "3. Infrastructure, Renewals & Security Logs" },
  { id: "crypto-payments", title: "4. Crypto Checkout & Reseller Payouts" },
  { id: "eon-ai", title: "5. Eon AI Support & CLI Device Auth" },
  { id: "retention", title: "6. Data Retention, Deletion & Contact" },
] as const;

export default function PrivacyPage() {
  return (
    <div className="bg-black pb-20 pt-[calc(var(--nav-height)+40px)] sm:pb-24">
      <div className="container-page space-y-10">
        {/* Header */}
        <header className="max-w-3xl space-y-3 border-b border-white/[0.08] pb-8">
          <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
            Privacy · Cookieless Marketing Site
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="text-base leading-relaxed text-neutral-400 sm:text-lg">
            We keep data collection minimal and transparent. This policy
            explains how this marketing website operates and how Vertex Panel (
            <span className="font-mono text-white">dash.vertexnodes.top</span>)
            processes OAuth, infrastructure, and crypto billing data.
          </p>
        </header>

        {/* Privacy Highlights Strip */}
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07080b] md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="p-5">
            <p className="text-sm font-semibold text-white">
              Zero Tracking Cookies Here
            </p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-400">
              This marketing site sets zero ad cookies, third-party trackers, or
              personal storage tokens.
            </p>
          </div>
          <div className="p-5">
            <p className="text-sm font-semibold text-white">
              Discord &amp; Google OAuth
            </p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-400">
              Used strictly for panel authentication, BOLTs invite/boost
              verification, and optional deployment DMs.
            </p>
          </div>
          <div className="p-5">
            <p className="text-sm font-semibold text-white">
              No Stored Credit Cards
            </p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-400">
              Crypto checkout runs via NOWPayments &amp; Maxelpay using
              transaction IDs and payout wallets only.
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
                aria-label="Privacy sections"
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
                  href="/terms"
                  className="font-medium text-blue-400 underline-offset-4 hover:underline"
                >
                  Terms of Service
                </Link>
                .
              </div>
            </div>
          </aside>

          {/* Hairline-Divided Legal Sections */}
          <article className="divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07080b] lg:col-span-8">
            <section id="marketing-site" className="space-y-3 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                1. Cookieless Marketing Website (
                {VERTEX_LINKS.site.replace("https://", "")})
              </h2>
              <p className="text-sm leading-relaxed text-neutral-400">
                Our public marketing website is built to remain fast and
                cookieless:
              </p>
              <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-neutral-400 marker:text-blue-400">
                <li>
                  <strong className="text-white">
                    No Tracking Cookies or Ad Pixels:
                  </strong>{" "}
                  We do not drop marketing cookies, cross-site tracking scripts,
                  or behavioral advertising pixels on this site.
                </li>
                <li>
                  <strong className="text-white">
                    No Client Preference Tracking:
                  </strong>{" "}
                  This site runs a single obsidian design system with no local
                  theme cookies or browser fingerprinting.
                </li>
                <li>
                  <strong className="text-white">
                    Read-Only Live Catalog:
                  </strong>{" "}
                  The Landing, Plans, and Status pages fetch public,
                  non-personal node capacity and template metadata via{" "}
                  <code className="font-mono text-white">/api/catalog</code>.
                </li>
              </ul>
            </section>

            <section id="oauth-panel" className="space-y-3 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                2. Account, Discord OAuth &amp; Google OAuth Data (Vertex Panel)
              </h2>
              <p className="text-sm leading-relaxed text-neutral-400">
                When you register or sign in on{" "}
                <span className="font-mono text-white">
                  dash.vertexnodes.top
                </span>
                , we collect only the minimum data needed to operate your
                virtual servers and prevent abuse:
              </p>
              <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-neutral-400 marker:text-blue-400">
                <li>
                  <strong className="text-white">Account Identity:</strong>{" "}
                  Email address, username, hashed password (if using email
                  registration), and email verification status for account
                  recovery and Eon CLI eligibility.
                </li>
                <li>
                  <strong className="text-white">Discord OAuth:</strong> Your
                  Discord User ID, username, avatar, and server membership/boost
                  status on{" "}
                  <span className="font-mono text-white">
                    discord.gg/freevps
                  </span>
                  , used to verify valid invites (&gt;3-month account age),
                  credit boost/chat BOLTs rewards, and send optional Pterodactyl
                  deployment DMs.
                </li>
                <li>
                  <strong className="text-white">Google OAuth:</strong> Your
                  Google account ID, verified email address, and display name
                  solely for single sign-on authentication.
                </li>
                <li>
                  <strong className="text-white">
                    Essential Session Cookies:
                  </strong>{" "}
                  Vertex Panel uses strictly necessary encrypted session and
                  CSRF cookies to keep you logged in securely.
                </li>
              </ul>
            </section>

            <section id="infrastructure" className="space-y-3 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                3. Infrastructure Telemetry, Activity Renewals &amp; Security
                Logs
              </h2>
              <p className="text-sm leading-relaxed text-neutral-400">
                To maintain cluster security and fair resource allocation across
                shared Ryzen 9 5950X Proxmox nodes, Vertex processes operational
                metadata:
              </p>
              <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-neutral-400 marker:text-blue-400">
                <li>
                  <strong className="text-white">Proxmox Telemetry:</strong>{" "}
                  CPU, RAM, disk, network throughput, and power state metrics
                  for your provisioned KVM servers.
                </li>
                <li>
                  <strong className="text-white">
                    Abuse &amp; Anti-Bot Verification:
                  </strong>{" "}
                  Login IP addresses, rate-limit events, Cloudflare Turnstile
                  verification tokens, Shrinkme.io completion callbacks for
                  72-hour free-tier renewals, and VMGuard anti-crypto-miner
                  alerts where enabled.
                </li>
                <li>
                  <strong className="text-white">We Never Sell Your Data:</strong>{" "}
                  Personal account information is never sold or rented to data
                  brokers.
                </li>
              </ul>
            </section>

            <section id="crypto-payments" className="space-y-3 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                4. Crypto Checkout &amp; Reseller Settlement Data
              </h2>
              <p className="text-sm leading-relaxed text-neutral-400">
                Paid VPS orders and reseller storefront checkouts (
                <code className="font-mono text-white">/pay/&#123;uuid&#125;</code>{" "}
                and{" "}
                <code className="font-mono text-white">
                  /store/&#123;slug&#125;
                </code>
                ) are processed via third-party cryptocurrency gateways
                (NOWPayments and Maxelpay). Vertex stores only invoice
                identifiers, payment status, transaction hashes, currency
                amounts, and reseller-provided withdrawal wallet addresses
                (USDT, SOL, BTC, LTC, ETH). We do not collect or store credit
                card numbers.
              </p>
            </section>

            <section id="eon-ai" className="space-y-3 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                5. Eon AI Support &amp; CLI Device Authorization
              </h2>
              <p className="text-sm leading-relaxed text-neutral-400">
                Messages directed to Eon inside Discord support channels or
                tickets are processed to provide technical answers and audit
                community support ticket quality. When you authorize Eon CLI at{" "}
                <span className="font-mono text-white">
                  dash.vertexnodes.top/device
                </span>
                , Vertex issues scoped OAuth device tokens verifying your
                account tier (free models vs. active Paid VPS Pro models)
                without exposing your panel password.
              </p>
            </section>

            <section id="retention" className="space-y-4 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                6. Data Retention, Deletion &amp; Your Rights
              </h2>
              <div className="rounded-xl border border-white/[0.08] bg-black/50 p-4 text-xs leading-relaxed text-neutral-400">
                Suspended free VMs and their virtual disks are permanently
                purged after 15 days. Essential audit/abuse prevention logs and
                finalized financial/crypto ledger records may be retained as
                required to prevent fraud and maintain accounting integrity.
              </div>
              <p className="text-sm leading-relaxed text-neutral-400">
                You may unlink Discord OAuth, revoke Eon CLI sessions, or
                request account data export or deletion at any time by
                contacting our support team via email or an official Discord
                ticket.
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
                  Request via Discord
                </a>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
