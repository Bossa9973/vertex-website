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
  themeColor: "#06070a",
  colorScheme: "dark",
};

const structuredDataJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${VERTEX_LINKS.site}/#organization`,
      name: VERTEX_LINKS.brandName,
      url: VERTEX_LINKS.site,
      description: SEO_DESCRIPTION,
      sameAs: [VERTEX_LINKS.discord, VERTEX_LINKS.panel],
    },
    {
      "@type": "WebSite",
      "@id": `${VERTEX_LINKS.site}/#website`,
      name: VERTEX_LINKS.brandName,
      url: VERTEX_LINKS.site,
      description: SEO_DESCRIPTION,
      publisher: {
        "@id": `${VERTEX_LINKS.site}/#organization`,
      },
    },
  ],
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
      <body className="min-h-[100dvh] bg-[#06070a] font-sans text-[#f8fafc] antialiased">
        <a
          href="#main"
          className="button-sm sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-black focus:outline-2 focus:outline-offset-2 focus:outline-white/70"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataJsonLd).replace(
              /</g,
              "\\u003c",
            ),
          }}
        />
      </body>
    </html>
  );
}
