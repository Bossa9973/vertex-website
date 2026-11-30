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
  { id: "marketing-site", title: "1. Cookieless marketing website" },
  { id: "oauth-panel", title: "2. Account, Discord & Google OAuth data" },
  { id: "infrastructure", title: "3. Infrastructure, renewals & security logs" },
  { id: "crypto-payments", title: "4. Crypto checkout & reseller payouts" },
  { id: "eon-ai", title: "5. Eon AI support & CLI device auth" },
  { id: "retention", title: "6. Data retention, deletion & contact" },
] as const;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

export default function PrivacyPage() {
  return (
    <div className="bg-black">
      {/* Header */}
      <section className="border-b border-[#272727] pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="container-page">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono caption-4 text-white/65">
              ./privacy · Cookieless marketing site
            </p>
            <h1 className="heading-1 text-white">
              Privacy policy
            </h1>
            <p className="body-2 max-w-2xl text-white/65">
              We keep data collection minimal and transparent. This policy
              explains how this marketing website operates and how Vertex Panel (
              <span className="font-mono text-white">dash.vertexnodes.top</span>)
              processes OAuth, infrastructure, and crypto billing data.
            </p>
          </div>
        </div>
      </section>

      <div className="container-page space-y-10 py-12 sm:py-16">
        {/* Privacy Highlights Strip */}
        <div className="panel-surface grid grid-cols-1 divide-y divide-[#272727] overflow-hidden md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="p-5">
            <p className="title-4 text-white">
              Zero tracking cookies here
            </p>
            <p className="mt-1 caption-4 leading-relaxed text-white/65">
              This marketing site sets zero ad cookies, third party trackers, or
              personal storage tokens.
            </p>
          </div>
          <div className="p-5">
            <p className="title-4 text-white">
              Discord &amp; Google OAuth
            </p>
            <p className="mt-1 caption-4 leading-relaxed text-white/65">
              Used strictly for panel authentication, BOLTs invite and boost
              verification, and optional deployment DMs.
            </p>
          </div>
          <div className="p-5">
            <p className="title-4 text-white">
              No stored credit cards
            </p>
            <p className="mt-1 caption-4 leading-relaxed text-white/65">
              Crypto checkout runs via NOWPayments &amp; Maxelpay using
              transaction IDs and payout wallets only.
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
                aria-label="Privacy sections"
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
                  href="/terms"
                  className={`rounded font-medium text-white underline underline-offset-4 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white/80 ${FOCUS_RING}`}
                >
                  Terms of service
                </Link>
                .
              </div>
            </div>
          </aside>

          {/* Hairline Divided Legal Sections */}
          <article className="panel-surface min-w-0 divide-y divide-[#272727] overflow-hidden lg:col-span-8">
            <section id="marketing-site" className="scroll-mt-28 space-y-3 p-6 sm:p-8">
              <h2 className="title-1 text-white">
                1. Cookieless marketing website (
                {VERTEX_LINKS.site.replace("https://", "")})
              </h2>
              <p className="body-4 text-white/65">
                Our public marketing website is built to remain fast and
                cookieless:
              </p>
              <ul className="list-disc space-y-2.5 pl-5 body-4 text-white/65 marker:text-[#A3A3A3]">
                <li>
                  <strong className="text-white">
                    No tracking cookies or ad pixels:
                  </strong>{" "}
                  We do not drop marketing cookies, cross site tracking scripts,
                  or behavioral advertising pixels on this site.
                </li>
                <li>
                  <strong className="text-white">
                    No client preference tracking:
                  </strong>{" "}
                  This site runs a single obsidian design system with no local
                  theme cookies or browser fingerprinting.
                </li>
                <li>
                  <strong className="text-white">
                    Read only live catalog:
                  </strong>{" "}
                  The Landing, Plans, and Status pages fetch public,
                  non personal node capacity and template metadata via{" "}
                  <code className="font-mono text-white">/api/catalog</code>.
                </li>
              </ul>
            </section>

            <section id="oauth-panel" className="scroll-mt-28 space-y-3 p-6 sm:p-8">
              <h2 className="title-1 text-white">
                2. Account, Discord OAuth &amp; Google OAuth data (Vertex Panel)
              </h2>
              <p className="body-4 text-white/65">
                When you register or sign in on{" "}
                <span className="font-mono text-white">
                  dash.vertexnodes.top
                </span>
                , we collect only the minimum data needed to operate your
                virtual servers and prevent abuse:
              </p>
              <ul className="list-disc space-y-2.5 pl-5 body-4 text-white/65 marker:text-[#A3A3A3]">
                <li>
                  <strong className="text-white">Account identity:</strong>{" "}
                  Email address, username, hashed password (if using email
                  registration), and email verification status for account
                  recovery and Eon CLI eligibility.
                </li>
                <li>
                  <strong className="text-white">Discord OAuth:</strong> Your
                  Discord User ID, username, avatar, and server membership or
                  boost status on{" "}
                  <span className="font-mono text-white">
                    discord.gg/freevps
                  </span>
                  , used to verify valid invites (&gt;3 month account age),
                  credit boost and chat BOLTs rewards, and send optional
                  Pterodactyl deployment DMs.
                </li>
                <li>
                  <strong className="text-white">Google OAuth:</strong> Your
                  Google account ID, verified email address, and display name
                  solely for single sign on authentication.
                </li>
                <li>
                  <strong className="text-white">
                    Essential session cookies:
                  </strong>{" "}
                  Vertex Panel uses strictly necessary encrypted session and
                  CSRF cookies to keep you logged in securely.
                </li>
              </ul>
            </section>

            <section id="infrastructure" className="scroll-mt-28 space-y-3 p-6 sm:p-8">
              <h2 className="title-1 text-white">
                3. Infrastructure telemetry, activity renewals &amp; security
                logs
              </h2>
              <p className="body-4 text-white/65">
                To maintain cluster security and fair resource allocation across
                shared Ryzen 9 5950X Proxmox nodes, Vertex processes operational
                metadata:
              </p>
              <ul className="list-disc space-y-2.5 pl-5 body-4 text-white/65 marker:text-[#A3A3A3]">
                <li>
                  <strong className="text-white">Proxmox telemetry:</strong>{" "}
                  CPU, RAM, disk, network throughput, and power state metrics
                  for your provisioned KVM servers.
                </li>
                <li>
                  <strong className="text-white">
                    Abuse &amp; anti bot verification:
                  </strong>{" "}
                  Login IP addresses, rate limit events, Cloudflare Turnstile
                  verification tokens, Shrinkme.io completion callbacks for 72
                  hour free tier renewals, and VMGuard anti crypto miner alerts
                  where enabled.
                </li>
                <li>
                  <strong className="text-white">We never sell your data:</strong>{" "}
                  Personal account information is never sold or rented to data
                  brokers.
                </li>
              </ul>
            </section>

            <section id="crypto-payments" className="scroll-mt-28 space-y-3 p-6 sm:p-8">
              <h2 className="title-1 text-white">
                4. Crypto checkout &amp; reseller settlement data
              </h2>
              <p className="body-4 text-white/65">
                Paid VPS orders and reseller storefront checkouts (
                <code className="font-mono text-white">/pay/&#123;uuid&#125;</code>{" "}
                and{" "}
                <code className="font-mono text-white">
                  /store/&#123;slug&#125;
                </code>
                ) are processed via third party cryptocurrency gateways
                (NOWPayments and Maxelpay). Vertex stores only invoice
                identifiers, payment status, transaction hashes, currency
                amounts, and reseller provided withdrawal wallet addresses
                (USDT, SOL, BTC, LTC, ETH). We do not collect or store credit
                card numbers.
              </p>
            </section>

            <section id="eon-ai" className="scroll-mt-28 space-y-3 p-6 sm:p-8">
              <h2 className="title-1 text-white">
                5. Eon AI support &amp; CLI device authorization
              </h2>
              <p className="body-4 text-white/65">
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

            <section id="retention" className="scroll-mt-28 space-y-4 p-6 sm:p-8">
              <h2 className="title-1 text-white">
                6. Data retention, deletion &amp; your rights
              </h2>
              <div className="rounded-xl border border-[#272727] bg-black p-4 caption-4 leading-relaxed text-white/65">
                Suspended free VMs and their virtual disks are permanently
                purged after 15 days. Essential audit and abuse prevention logs
                and finalized financial or crypto ledger records may be retained
                as required to prevent fraud and maintain accounting integrity.
              </div>
              <p className="body-4 text-white/65">
                You may unlink Discord OAuth, revoke Eon CLI sessions, or
                request account data export or deletion at any time by
                contacting our support team via email or an official Discord
                ticket.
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
