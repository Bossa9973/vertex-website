import {
  ArrowUpRight,
  Cookie,
  Database,
  KeyRound,
  Lock,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { THEME_STORAGE_KEY, VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Vertex Nodes: cookieless marketing site storing only your localStorage theme preference, plus transparent Discord/Google OAuth, Proxmox telemetry, crypto checkout, and Eon AI data handling.",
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
    <div className="relative pb-24 pt-[calc(var(--nav-height)+40px)]">
      <div className="container-page">
        {/* Header */}
        <header className="max-w-3xl space-y-4 border-b border-line pb-8">
          <div className="inline-flex items-center gap-2 rounded-capsule border border-line bg-plate px-3.5 py-1.5 font-mono text-xs font-medium text-success">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Privacy · Cookieless Marketing Site</span>
          </div>
          <h1 className="text-display font-semibold text-text">
            Privacy Policy
          </h1>
          <p className="text-lede text-muted">
            We keep data collection minimal and transparent. This policy explains what this marketing website stores (only your local theme preference) and how Vertex Panel (
            <span className="font-mono text-text">dash.vertexnodes.top</span>) processes OAuth, infrastructure, and crypto billing data.
          </p>
        </header>

        {/* Privacy Highlights Strip */}
        <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="plate-card flex items-start gap-3 p-4">
            <Cookie
              className="mt-0.5 h-5 w-5 shrink-0 text-success"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-text">
                Zero Tracking Cookies Here
              </p>
              <p className="mt-0.5 text-xs text-muted">
                This marketing site sets zero ad cookies or third-party trackers. Only{" "}
                <code className="font-mono text-text">localStorage[&apos;{THEME_STORAGE_KEY}&apos;]</code>{" "}
                saves your theme choice.
              </p>
            </div>
          </div>
          <div className="plate-card flex items-start gap-3 p-4">
            <KeyRound
              className="mt-0.5 h-5 w-5 shrink-0 text-accent"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-text">
                Discord &amp; Google OAuth
              </p>
              <p className="mt-0.5 text-xs text-muted">
                Used strictly for authentication, BOLTs invite/boost verification, and optional deployment DMs.
              </p>
            </div>
          </div>
          <div className="plate-card flex items-start gap-3 p-4">
            <Lock
              className="mt-0.5 h-5 w-5 shrink-0 text-bolts"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-text">
                No Stored Credit Cards
              </p>
              <p className="mt-0.5 text-xs text-muted">
                Crypto checkout runs via NOWPayments &amp; Maxelpay using transaction IDs and payout wallets only.
              </p>
            </div>
          </div>
        </div>

        {/* Two-column editorial layout */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sticky TOC */}
          <aside className="lg:col-span-4">
            <div className="plate-card sticky top-[calc(var(--nav-height)+24px)] p-5">
              <p className="font-mono text-[11px] font-semibold tracking-wider text-faint uppercase">
                On This Page
              </p>
              <nav aria-label="Privacy sections" className="mt-3 flex flex-col gap-1.5">
                {SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="rounded-row px-3 py-2 text-sm text-muted transition-colors hover:bg-surface hover:text-text"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>
              <div className="mt-5 border-t border-line pt-4 text-xs text-muted">
                Also see our{" "}
                <Link
                  href="/terms"
                  className="font-semibold text-accent underline-offset-4 hover:underline"
                >
                  Terms of Service
                </Link>
                .
              </div>
            </div>
          </aside>

          {/* Content */}
          <article className="space-y-8 lg:col-span-8">
            <section id="marketing-site" className="plate-card space-y-3 p-6 sm:p-7">
              <h2 className="text-xl font-semibold text-text">
                1. Cookieless Marketing Website ({VERTEX_LINKS.site.replace("https://", "")})
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                Our public marketing website is built to be fast and privacy-respecting:
              </p>
              <ul className="space-y-2 text-sm leading-relaxed text-muted">
                <li>
                  • <strong className="text-text">No Tracking Cookies or Ad Pixels:</strong> We do not drop marketing cookies, cross-site tracking scripts, or behavioral advertising pixels on this site.
                </li>
                <li>
                  • <strong className="text-text">Local Theme Preference Only:</strong> Your chosen visual theme (Cobalt, Editorial Light, Cyber, or Obsidian) is stored exclusively in your browser&apos;s{" "}
                  <code className="font-mono text-text">localStorage</code> under the key{" "}
                  <code className="font-mono text-text">{THEME_STORAGE_KEY}</code> so the site remembers your preference without sending it to our servers.
                </li>
                <li>
                  • <strong className="text-text">Read-Only Live Catalog:</strong> The Plans and Status pages may fetch public, non-personal node capacity and template metadata from{" "}
                  <code className="font-mono text-text">/api/public/catalog</code>.
                </li>
              </ul>
            </section>

            <section id="oauth-panel" className="plate-card space-y-3 p-6 sm:p-7">
              <h2 className="text-xl font-semibold text-text">
                2. Account, Discord OAuth &amp; Google OAuth Data (Vertex Panel)
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                When you register or sign in on{" "}
                <span className="font-mono text-text">dash.vertexnodes.top</span>, we collect only the minimum data needed to operate your virtual servers and prevent abuse:
              </p>
              <ul className="space-y-2 text-sm leading-relaxed text-muted">
                <li>
                  • <strong className="text-text">Account Identity:</strong> Email address, username, hashed password (if using email registration), and email verification status (used for account recovery and the +10 BOLTs verification bonus).
                </li>
                <li>
                  • <strong className="text-text">Discord OAuth:</strong> Your Discord User ID, username, avatar, and server membership/boost status on{" "}
                  <span className="font-mono text-text">discord.gg/freevps</span> — used to verify valid invites (&gt;3-month account age), credit boost/chat BOLTs rewards, and send optional Pterodactyl deployment DMs.
                </li>
                <li>
                  • <strong className="text-text">Google OAuth:</strong> Your Google account ID, verified email address, and display name solely for single sign-on authentication.
                </li>
                <li>
                  • <strong className="text-text">Essential Session Cookies:</strong> Vertex Panel uses strictly necessary encrypted session and CSRF cookies to keep you logged in securely.
                </li>
              </ul>
            </section>

            <section id="infrastructure" className="plate-card space-y-3 p-6 sm:p-7">
              <h2 className="text-xl font-semibold text-text">
                3. Infrastructure Telemetry, Activity Renewals &amp; Security Logs
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                To maintain cluster security and fair resource allocation across shared Ryzen 9 5950X Proxmox nodes, Vertex processes operational metadata:
              </p>
              <ul className="space-y-2 text-sm leading-relaxed text-muted">
                <li>
                  • <strong className="text-text">Proxmox Telemetry:</strong> CPU, RAM, disk, network throughput, and power state metrics for your provisioned KVM servers.
                </li>
                <li>
                  • <strong className="text-text">Abuse &amp; Anti-Bot Verification:</strong> Login IP addresses, rate-limit events, Cloudflare Turnstile verification tokens, Shrinkme.io completion callbacks for 72-hour free-tier renewals, and VMGuard anti-crypto-miner alerts where enabled.
                </li>
                <li>
                  • <strong className="text-text">We Never Sell Your Data:</strong> Personal account information is never sold or rented to data brokers.
                </li>
              </ul>
            </section>

            <section id="crypto-payments" className="plate-card space-y-3 p-6 sm:p-7">
              <h2 className="text-xl font-semibold text-text">
                4. Crypto Checkout &amp; Reseller Settlement Data
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                Paid VPS orders and reseller storefront checkouts (<code className="font-mono text-text">/pay/&#123;uuid&#125;</code> and <code className="font-mono text-text">/store/&#123;slug&#125;</code>) are processed via third-party cryptocurrency gateways (NOWPayments and Maxelpay). Vertex stores only invoice identifiers, payment status, transaction hashes, currency amounts, and reseller-provided withdrawal wallet addresses (USDT, SOL, BTC, LTC, ETH). We do not collect or store credit card numbers.
              </p>
            </section>

            <section id="eon-ai" className="plate-card space-y-3 p-6 sm:p-7">
              <h2 className="text-xl font-semibold text-text">
                5. Eon AI Support &amp; CLI Device Authorization
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                Messages directed to Eon inside Discord support channels or tickets are processed to provide technical answers and audit community support ticket quality. When you authorize Eon CLI at{" "}
                <span className="font-mono text-text">dash.vertexnodes.top/device</span>, Vertex issues scoped OAuth device tokens verifying your account tier (free models vs. active Paid VPS Pro models) without exposing your panel password.
              </p>
            </section>

            <section id="retention" className="plate-card space-y-3 p-6 sm:p-7">
              <h2 className="text-xl font-semibold text-text">
                6. Data Retention, Deletion &amp; Your Rights
              </h2>
              <div className="flex items-start gap-3 rounded-control border border-line bg-surface/60 p-4 text-xs leading-relaxed text-muted">
                <Database
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>
                  Suspended free VMs and their virtual disks are permanently purged after 15 days. Essential audit/abuse prevention logs and finalized financial/crypto ledger records may be retained as required to prevent fraud and maintain accounting integrity.
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                You may unlink Discord OAuth, revoke Eon CLI sessions, or request account data export or deletion at any time by contacting our support team via email or an official Discord ticket.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${VERTEX_LINKS.supportEmail}`}
                  className="inline-flex items-center gap-1.5 rounded-capsule border border-line bg-surface px-4 py-2 font-mono text-xs font-medium text-text hover:border-line-strong"
                >
                  {VERTEX_LINKS.supportEmail}
                </a>
                <a
                  href={VERTEX_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-capsule bg-accent px-4 py-2 text-xs font-semibold text-accent-contrast transition-all hover:brightness-110"
                >
                  <span>Request via Discord</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
