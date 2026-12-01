import type { Metadata } from "next";
import "@/components/sites/hidencloud/hidencloud.css";

export const metadata: Metadata = {
  title: {
    absolute: "Game Server Hosting - Minecraft, ARK, Rust & 20+ Games | HidenCloud",
  },
  description:
    "Professional game server hosting for all popular games. Instant setup, DDoS protection, mod support, and 24/7 uptime. Starting at €1.99/month.",
};

export default function HidenCloudLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
