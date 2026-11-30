import Link from "next/link";
import { VERTEX_LINKS } from "@/lib/vertex-data";
import { VertexLogo } from "./vertex-logo";

const FOOTER_COLUMNS = [
  {
    title: "Infrastructure",
    links: [
      { label: "Home", href: "/" },
      { label: "VPS plans & BOLTs", href: "/plans" },
      { label: "One click apps", href: "/apps" },
      { label: "Live node status", href: "/status" },
    ],
  },
  {
    title: "Ecosystem",
    links: [
      { label: "Reseller program", href: "/resellers" },
      { label: "Deployment guides", href: "/guides" },
      { label: "FAQ", href: "/faq" },
      {
        label: "Open Vertex Panel",
        href: VERTEX_LINKS.panel,
        external: true,
      },
    ],
  },
  {
    title: "Community & access",
    links: [
      {
        label: "Discord community",
        href: VERTEX_LINKS.discord,
        external: true,
      },
      {
        label: "Earn free BOLTs",
        href: VERTEX_LINKS.panelEarn,
        external: true,
      },
      {
        label: "Pterodactyl one click guide",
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
      { label: "Terms of service", href: "/terms" },
      { label: "Privacy policy", href: "/privacy" },
    ],
  },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-black text-text">
      <div className="container-page py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-4">
            <Link
              href="/"
              aria-label="Vertex Nodes home"
              className="inline-flex items-center rounded-lg py-1 transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-85 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              <VertexLogo />
            </Link>
            <p className="body-6 max-w-xs text-muted">
              Bare metal AMD Ryzen 9 5950X KVM virtual servers. Earn 13 GB to
              96 GB DDR4 compute with BOLTs, launch one click Pterodactyl over
              Cloudflare Tunnels, or build a crypto native VPS brand.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <code className="panel-well caption-4 inline-flex max-w-full items-center rounded-lg px-3 py-2 font-mono break-all text-muted">
                ssh {VERTEX_LINKS.sshHost}
              </code>
              <Link
                href="/status"
                className="caption-4 inline-flex items-center rounded-lg border border-white/[0.08] bg-black px-3 py-2 font-mono text-emerald-400 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/20 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-blue-400"
              >
                Node status
              </Link>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-3">
                <h2 className="title-5 text-neutral-400">{col.title}</h2>
                <ul className="space-y-2">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      {"external" in item && item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="body-6 inline-block rounded text-muted transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-text focus-visible:outline-2 focus-visible:outline-blue-400"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="body-6 inline-block rounded text-muted transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-text focus-visible:outline-2 focus-visible:outline-blue-400"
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
        <div className="caption-4 mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-neutral-400 sm:flex-row sm:items-center">
          <p>
            © {year} Vertex Nodes. Powered by Proxmox VE KVM &amp; AMD Ryzen 9
            5950X.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="caption-4 rounded font-mono text-muted underline-offset-4 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-text hover:underline focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              dash.vertexnodes.top
            </a>
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="caption-4 rounded font-mono text-muted underline-offset-4 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-text hover:underline focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              discord.gg/freevps
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
