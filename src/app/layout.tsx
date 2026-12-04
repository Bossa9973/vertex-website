import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#f7f8fa",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Nodaroo — Free VPS & Docker hosting",
  description:
    "Start with a free Linux VPS or Docker container. Host Minecraft, Python, Node.js, and Nginx, then add hosting resources with prepaid credits.",
  icons: {
    icon: "/mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/assets/inter-tight.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
