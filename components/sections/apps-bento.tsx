import {
  ArrowRight,
  Bot,
  Cloud,
  Shield,
  Sparkles,
  Terminal,
} from "lucide-react";
import Link from "next/link";
import { ONE_CLICK_APPS } from "@/lib/vertex-data";

const APP_ICONS = {
  pterodactyl: Cloud,
  "incus-bot": Shield,
  "zero-ipv4-ssh": Terminal,
  "eon-ai": Sparkles,
} as const;

export function AppsBento() {
  const [ptero, incus, sshApp, eon] = ONE_CLICK_APPS;

  return (
    <section
      aria-labelledby="apps-bento-heading"
      className="relative border-t border-line py-24 sm:py-32"
    >
      <div className="container-page">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal="">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              Zero-IPv4 Automation
            </p>
            <h2
              id="apps-bento-heading"
              className="mt-3 text-headline font-semibold text-text"
            >
              1-Click Apps built for NAT &amp; Zero-IPv4 hosts.
            </h2>
            <p className="mt-4 text-lede text-muted">
              No manual port forwarding, no Certbot headaches, and no SSH bootstrapping.
              QEMU Guest Agent injects complete stacks straight into your KVM instance.
            </p>
          </div>

          <Link
            href="/apps"
            className="group inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-capsule border border-line bg-plate px-5 text-sm font-semibold text-text transition-colors hover:border-line-strong hover:bg-surface md:self-auto"
          >
            <span>Explore All 1-Click Apps</span>
            <ArrowRight
              className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Asymmetric 12-Col Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Card 1: Pterodactyl + Cloudflare Tunnel (7 cols) */}
          <article
            data-reveal="fade"
            className="plate-card relative flex flex-col justify-between overflow-hidden p-6 sm:p-8 md:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-row border border-line-strong bg-surface text-accent">
                  <Cloud className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="rounded-capsule border border-success/30 bg-success-soft px-3 py-1 font-mono text-[11px] font-semibold text-success">
                  {ptero.badge}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-text">
                {ptero.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {ptero.summary}
              </p>

              {/* Visual Route Pipeline Preview */}
              <div className="mt-6 rounded-row border border-line bg-surface/80 p-4">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded-inset border border-line bg-plate px-2.5 py-1 text-text">
                    Nginx + PHP 8.3
                  </span>
                  <span className="text-faint">-&gt;</span>
                  <span className="rounded-inset border border-line bg-plate px-2.5 py-1 text-text">
                    MariaDB + Redis
                  </span>
                  <span className="text-faint">-&gt;</span>
                  <span className="rounded-inset border border-line bg-plate px-2.5 py-1 text-text">
                    Docker + Wings
                  </span>
                  <span className="text-faint">-&gt;</span>
                  <span className="rounded-inset border border-success/35 bg-success-soft px-2.5 py-1 font-semibold text-success">
                    Cloudflare Tunnel
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px] text-muted">
                  <span>panel.yourdomain.com -&gt; localhost:80</span>
                  <span className="text-faint">·</span>
                  <span>node1.yourdomain.com -&gt; localhost:8080</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/guides#pterodactyl"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                <span>Read Step-by-Step Guide</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/apps"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-text"
              >
                <span>App Details</span>
              </Link>
            </div>
          </article>

          {/* Card 2: Incus VPS Discord Bot + VMGuard (5 cols) */}
          <article
            data-reveal="fade"
            style={{ "--delay": "70ms" } as React.CSSProperties}
            className="plate-card flex flex-col justify-between p-6 sm:p-8 md:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-row border border-line-strong bg-surface text-bolts">
                  <Bot className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="rounded-capsule border border-bolts/30 bg-bolts-soft px-3 py-1 font-mono text-[11px] font-semibold text-bolts">
                  {incus.badge}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold tracking-[-0.025em] text-text">
                {incus.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {incus.summary}
              </p>

              <ul className="mt-5 space-y-2 text-xs text-muted">
                {incus.bullets.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bolts" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-2">
              <Link
                href="/apps#incus-bot"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-text hover:text-accent"
              >
                <span>See Incus + VMGuard Stack</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Card 3: Zero-IPv4 SSH & Browser Access (5 cols) */}
          <article
            data-reveal="fade"
            style={{ "--delay": "120ms" } as React.CSSProperties}
            className="plate-card flex flex-col justify-between p-6 sm:p-8 md:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-row border border-line-strong bg-surface text-success">
                  <Terminal className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="rounded-capsule border border-line bg-surface px-3 py-1 font-mono text-[11px] font-medium text-muted">
                  {sshApp.badge}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold tracking-[-0.025em] text-text">
                {sshApp.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {sshApp.summary}
              </p>

              <div className="mt-5 rounded-row border border-line bg-surface px-3.5 py-2.5 font-mono text-xs text-text">
                <span className="text-accent">$</span> ssh root@ssh.vertexnodes.top
              </div>
            </div>

            <div className="mt-6 pt-2">
              <Link
                href="/apps#zero-ipv4-ssh"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-text hover:text-accent"
              >
                <span>sish, tmate &amp; noVNC Access</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Card 4: Eon AI & CLI (7 cols) */}
          <article
            data-reveal="fade"
            style={{ "--delay": "170ms" } as React.CSSProperties}
            className="plate-card flex flex-col justify-between p-6 sm:p-8 md:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-row border border-line-strong bg-surface text-accent">
                  {(() => {
                    const Icon = APP_ICONS["eon-ai"];
                    return <Icon className="h-5 w-5" aria-hidden="true" />;
                  })()}
                </span>
                <span className="rounded-capsule border border-accent/30 bg-accent/12 px-3 py-1 font-mono text-[11px] font-semibold text-accent">
                  {eon.badge}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-text">
                {eon.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {eon.summary}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-row border border-line bg-surface/80 p-3">
                  <div className="font-mono text-sm font-semibold text-text">24/7 AI</div>
                  <div className="mt-0.5 text-xs text-muted">Discord KB troubleshooting</div>
                </div>
                <div className="rounded-row border border-line bg-surface/80 p-3">
                  <div className="font-mono text-sm font-semibold text-text">10 Free LLMs</div>
                  <div className="mt-0.5 text-xs text-muted">+ 2 Pro models for paid VPS</div>
                </div>
                <div className="rounded-row border border-line bg-surface/80 p-3">
                  <div className="font-mono text-sm font-semibold text-text">/device Auth</div>
                  <div className="mt-0.5 text-xs text-muted">OAuth flow for Eon CLI</div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-2">
              <Link
                href="/apps#eon-ai"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                <span>Explore Eon AI &amp; CLI</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
