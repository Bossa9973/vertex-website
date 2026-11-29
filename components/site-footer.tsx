import Link from "next/link";
import { VERTEX_LINKS } from "@/lib/vertex-data";
import { VertexLogo } from "./vertex-logo";

const FOOTER_COLUMNS = [
  {
    title: "Infrastructure",
    links: [
      { label: "Home", href: "/" },
      { label: "VPS Plans & BOLTs", href: "/plans" },
      { label: "1-Click Apps", href: "/apps" },
      { label: "Live Node Status", href: "/status" },
    ],
  },
  {
    title: "Ecosystem",
    links: [
      { label: "Reseller Program", href: "/resellers" },
      { label: "Deployment Guides", href: "/guides" },
      { label: "FAQ", href: "/faq" },
      {
        label: "Open Vertex Panel",
        href: VERTEX_LINKS.panel,
        external: true,
      },
    ],
  },
  {
    title: "Community & Access",
    links: [
      {
        label: "Discord Community",
        href: VERTEX_LINKS.discord,
        external: true,
      },
      {
        label: "Earn Free BOLTs",
        href: VERTEX_LINKS.panelEarn,
        external: true,
      },
      {
        label: "Pterodactyl 1-Click Guide",
        href: "/guides#pterodactyl",
      },
      {
        label: `SSH (${VERTEX_LINKS.sshHost})`,
        href: "/apps#zero-ipv4-ssh",
      },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line bg-ink/80 text-text">
      <div className="container-page py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" className="group inline-flex items-center">
              <VertexLogo />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              High-RAM AMD Ryzen 9 5950X KVM virtual servers. Earn 13 GB – 96 GB
              DDR4 compute with BOLTs, launch 1-click Pterodactyl over Cloudflare
              Tunnels, or build a crypto-native VPS brand.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <code className="panel-well inline-flex items-center px-3 py-1 font-mono text-[11px] text-muted">
                ssh {VERTEX_LINKS.sshHost}
              </code>
              <Link
                href="/status"
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-plate px-3 py-1 font-mono text-[11px] text-success transition-colors hover:border-line-strong"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-success"
                  aria-hidden="true"
                />
                <span>Status</span>
              </Link>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-3">
                <h2 className="text-xs font-semibold text-faint">
                  {col.title}
                </h2>
                <ul className="space-y-2.5 text-sm">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      {"external" in item && item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted transition-colors hover:text-text"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="text-muted transition-colors hover:text-text"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center">
          <p>
            © {year} Vertex Nodes. Powered by Proxmox VE KVM &amp; AMD Ryzen 9
            5950X.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-muted underline-offset-4 hover:text-text hover:underline"
            >
              dash.vertexnodes.top
            </a>
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-muted underline-offset-4 hover:text-text hover:underline"
            >
              discord.gg/freevps
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
