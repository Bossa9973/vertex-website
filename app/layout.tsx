import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";
import { VERTEX_LINKS } from "@/lib/vertex-data";
import "./globals.css";

const SEO_TITLE =
  "Vertex Nodes | Free & Crypto Bare Metal Ryzen 9 KVM VPS Hosting";
const SEO_DESCRIPTION =
  "Deploy 13 GB to 96 GB DDR4 ECC Proxmox KVM servers on AMD Ryzen 9 5950X nodes. Earn free compute with Discord BOLTs or launch dedicated IPv4 VPS tiers from $14 a month.";

export const metadata: Metadata = {
  metadataBase: new URL(VERTEX_LINKS.site),
  title: {
    default: SEO_TITLE,
    template: `%s · ${VERTEX_LINKS.brandName}`,
  },
  description: SEO_DESCRIPTION,
  applicationName: VERTEX_LINKS.brandName,
  keywords: [
    "Vertex Nodes",
    "Vertex Panel",
    "Free KVM VPS",
    "Ryzen 9 5950X VPS",
    "Proxmox KVM Hosting",
    "BOLTs VPS",
    "Pterodactyl Cloudflare Tunnel",
    "Zero IPv4 VPS",
    "Crypto VPS Reseller",
    "Incus Discord Bot",
  ],
  alternates: { canonical: "https://vertexnodes.top" },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    siteName: VERTEX_LINKS.brandName,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: "https://vertexnodes.top",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: VERTEX_LINKS.brandName,
  url: VERTEX_LINKS.site,
  description: SEO_DESCRIPTION,
  sameAs: [VERTEX_LINKS.discord, VERTEX_LINKS.panel],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-xl focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-contrast"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
