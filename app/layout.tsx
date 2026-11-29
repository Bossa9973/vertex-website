import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";
import { Reveals } from "@/components/reveals";
import { VERTEX_LINKS } from "@/lib/vertex-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(VERTEX_LINKS.site),
  title: {
    default: `${VERTEX_LINKS.brandName} — High-RAM Ryzen 9 5950X KVM VPS Hosting`,
    template: `%s · ${VERTEX_LINKS.brandName}`,
  },
  description: VERTEX_LINKS.description,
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
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    siteName: VERTEX_LINKS.brandName,
    title: `${VERTEX_LINKS.brandName} — High-RAM Ryzen 9 5950X KVM VPS Hosting`,
    description: VERTEX_LINKS.description,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${VERTEX_LINKS.brandName} — High-RAM Ryzen 9 5950X KVM VPS Hosting`,
    description: VERTEX_LINKS.description,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#050506",
  colorScheme: "dark",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: VERTEX_LINKS.brandName,
  url: VERTEX_LINKS.site,
  description: VERTEX_LINKS.description,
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
        <Reveals />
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
