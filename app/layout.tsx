import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  VERTEX_LINKS,
} from "@/lib/vertex-data";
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
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050506" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
  colorScheme: "dark light",
};

/**
 * Synchronous zero-FOUC theme bootstrapper:
 * Priority: ?theme=<id> query param (persisted to localStorage) -> localStorage['vertex-theme'] -> 'cobalt'
 */
const THEME_INIT_SCRIPT = `(function(){try{var valid={cobalt:1,editorial:1,cyber:1,obsidian:1};var p=new URLSearchParams(window.location.search).get("theme");var t=null;if(p&&valid[p]){t=p;try{window.localStorage.setItem("${THEME_STORAGE_KEY}",p);}catch(e){}}if(!t){try{var s=window.localStorage.getItem("${THEME_STORAGE_KEY}");if(s&&valid[s])t=s;}catch(e){}}document.documentElement.dataset.theme=t||"${DEFAULT_THEME}";}catch(e){document.documentElement.dataset.theme="${DEFAULT_THEME}";}})();`;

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
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-control focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-contrast"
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
