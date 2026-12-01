import { VERTEX_LINKS } from "@/lib/vertex-data";

export interface VxNavDropdownItem {
  title: string;
  description: string;
  href: string;
  external?: boolean;
}

export const VX_ANNOUNCEMENTS = [
  {
    text: "Bare-metal AMD Ryzen 9 5950X KVM nodes online across Frankfurt, New York & Singapore",
    href: "/vertex/status",
    external: false,
  },
  {
    text: "Deploy 1-click Pterodactyl Panel + Wings over Cloudflare Tunnel — zero IPv4 needed",
    href: "/vertex/guides#pterodactyl",
    external: false,
  },
  {
    text: "Launch a crypto-native VPS reseller brand with $0 upfront and up to 30% markup",
    href: "/vertex/resellers",
    external: false,
  },
] as const;

export const VX_NAV_COMPUTE_LEFT: VxNavDropdownItem[] = [
  {
    title: "Free BOLTs Tiers",
    description: "10 Ryzen 9 KVM sizes from 13 GB to 96 GB DDR4 earned via Discord.",
    href: "/vertex/plans#tiers",
  },
  {
    title: "Dedicated IPv4",
    description: "Paid crypto KVM servers from $14/mo with zero 72h checks.",
    href: "/vertex/plans#compare",
  },
  {
    title: "BOLTs Calculator",
    description: "Calculate invites, server boosts, and chat quests to your target tier.",
    href: "/vertex/plans#calculator",
  },
  {
    title: "Live Node Status",
    description: "Real-time RAM, NVMe, and regional stock across DE, US & SG.",
    href: "/vertex/status",
  },
];

export const VX_NAV_COMPUTE_RIGHT: VxNavDropdownItem = {
  title: "Vertex Panel",
  description: "Provision KVM instances, 1-click apps, and browser noVNC from one control plane.",
  href: VERTEX_LINKS.panel,
  external: true,
};

export const VX_NAV_APPS: VxNavDropdownItem[] = [
  {
    title: "Pterodactyl + Wings",
    description: "1-click Cloudflare Tunnel deployment with Nginx, MariaDB, Redis & Docker.",
    href: "/vertex/apps#pterodactyl",
  },
  {
    title: "Incus Bot + VMGuard",
    description: "Automated nested container host controlled from Discord with anti-miner defense.",
    href: "/vertex/apps#incus-bot",
  },
  {
    title: "Zero-IPv4 Terminal Stack",
    description: "Reach NAT VMs via sish SSH, 7-layer tmate repair, sshx, or Proxmox noVNC.",
    href: "/vertex/apps#zero-ipv4-ssh",
  },
  {
    title: "Eon AI & CLI",
    description: "24/7 Discord AI support + OAuth /device CLI with 10 free & +2 Pro LLM models.",
    href: "/vertex/apps#eon-ai",
  },
];

export const VX_NAV_RESOURCES: VxNavDropdownItem[] = [
  {
    title: "Pterodactyl Tunnel Guide",
    description: "Step-by-step setup with real Cloudflare Zero Trust & Panel screenshots.",
    href: "/vertex/guides#pterodactyl",
  },
  {
    title: "FAQ & Knowledge Base",
    description: "Searchable answers on BOLTs, 72h renewals, Dedicated IPv4, and resellers.",
    href: "/vertex/faq",
  },
  {
    title: "Infrastructure Status",
    description: "Live Proxmox VE node utilization, stock badges, and OS templates.",
    href: "/vertex/status",
  },
  {
    title: "Terms & Privacy",
    description: "Acceptable use policy, 15-day suspension rule, and cookieless privacy.",
    href: "/vertex/terms",
  },
];

export const VX_WHATS_NEW = [
  {
    title: "1-Click Pterodactyl Panel + Wings over Cloudflare Tunnel",
    badge: "Zero IPv4 · 5 min",
    excerpt:
      "Paste a Cloudflare Zero Trust token in the Vertex Deploy Modal. QEMU Guest Agent installs Nginx, MariaDB, Redis, PHP 8.3, Docker, Panel, Wings, and cloudflared automatically.",
    href: "/vertex/guides#pterodactyl",
    thumb: "/images/guides/pterodactyl/deploy-status-ready.jpg",
  },
  {
    title: "Crypto-Native VPS Reseller Program: Zero Cost or Own Inventory",
    badge: "NOWPayments · Maxelpay",
    excerpt:
      "Start with $0 upfront and keep up to 30% markup, or bring prepaid wholesale capacity with unlimited pricing freedom, 10% lifetime referrals, and instant crypto payouts.",
    href: "/vertex/resellers",
    thumb: "/images/guides/pterodactyl/deploy-modal-ptero.jpg",
  },
] as const;

export const VX_TIMELINE_STEPS = [
  {
    id: "earn",
    title: "Earn or pay",
    description:
      "Claim BOLTs via Discord invites (200 each) or boosts (3k–5k/mo), or settle Dedicated IPv4 in crypto.",
  },
  {
    id: "pick",
    title: "Pick stack",
    description:
      "Choose 13 GB to 96 GB DDR4 ECC across Frankfurt, New York, or Singapore with Linux or custom ISOs.",
  },
  {
    id: "deploy",
    title: "1-click deploy",
    description:
      "QEMU Guest Agent installs Pterodactyl + Wings or Incus + VMGuard automatically with live log streaming.",
  },
  {
    id: "connect",
    title: "Connect anywhere",
    description:
      "Access instantly over ssh.vertexnodes.top (sish), tmate, sshx, Cloudflare Tunnel, or browser noVNC.",
  },
] as const;

export const VX_PLATFORM_BENEFITS = [
  {
    id: "ryzen" as const,
    title: "Bare-metal Ryzen 9 5950X.",
    description:
      "16-core / 32-thread Zen 3 nodes boosting to 4.9 GHz, paired with DDR4 ECC memory and NVMe Gen4 SSDs.",
  },
  {
    id: "qemu" as const,
    title: "QEMU Guest Agent automation.",
    description:
      "Install full stacks, stream live setup logs, and trigger 7-layer tmate repair without touching SSH first.",
  },
  {
    id: "network" as const,
    title: "Zero-IPv4 or Dedicated IPv4.",
    description:
      "Run free NAT VMs behind Cloudflare Tunnels and sish, or upgrade to full TCP/UDP dedicated IPv4 from $14/mo.",
  },
] as const;

export const VX_WORKLOAD_SHOWCASE = [
  {
    id: "pterodactyl",
    tag: "1-CLICK GAME PANEL",
    title: "Pterodactyl Panel + Wings over Cloudflare Tunnel",
    quote:
      "\"Paste your Cloudflare Zero Trust tunnel token during deploy — Nginx, MariaDB, Redis, PHP 8.3, Docker, Panel, Wings, and cloudflared boot automatically in ~5 minutes with zero public IPv4.\"",
    metaLeft: "localhost:80 & :8080",
    metaRight: "QEMU Guest Agent",
    image: "/images/guides/pterodactyl/deploy-status-ready.jpg",
    imageAlt: "Vertex Panel Pterodactyl 1-click deployment ready screen",
    ctaLabel: "Read Pterodactyl guide",
    href: "/vertex/guides#pterodactyl",
    secondaryLabel: "Explore 1-click apps",
    secondaryHref: "/vertex/apps#pterodactyl",
  },
  {
    id: "cloudflare-routes",
    tag: "ZERO-IPV4 INGRESS",
    title: "HTTPS Edge Routing Without Port Forwarding",
    quote:
      "\"Map panel.yourdomain.com to http://localhost:80 and node1.yourdomain.com to http://localhost:8080. Cloudflare terminates TLS at the edge while your host KVM stays shielded.\"",
    metaLeft: "TLS at Cloudflare Edge",
    metaRight: "Free & Paid Tiers",
    image: "/images/guides/pterodactyl/cf-tunnel-routes.png",
    imageAlt: "Cloudflare Tunnel public hostname routes configuration",
    ctaLabel: "See Zero-IPv4 stack",
    href: "/vertex/apps#zero-ipv4-ssh",
    secondaryLabel: "View setup steps",
    secondaryHref: "/vertex/guides#pterodactyl",
  },
  {
    id: "deploy-modal",
    tag: "INSTANT PROVISIONING",
    title: "One Deploy Modal for Linux, Apps & Nested Hosts",
    quote:
      "\"Pick from 10 Free BOLTs tiers (13 GB to 96 GB RAM) or 4 Paid Dedicated IPv4 tiers across Frankfurt, New York, and Singapore — and watch live Guest Agent install milestones.\"",
    metaLeft: "13 GB – 96 GB DDR4 ECC",
    metaRight: "FRA · NYC · SGP",
    image: "/images/guides/pterodactyl/deploy-modal-ptero.jpg",
    imageAlt: "Vertex Panel deploy modal with 1-click installer",
    ctaLabel: "Compare all 14 plans",
    href: "/vertex/plans",
    secondaryLabel: "Check node stock",
    secondaryHref: "/vertex/status",
  },
  {
    id: "discord-dm",
    tag: "DISCORD AUTOMATION",
    title: "Credentials, BOLTs & Eon 24/7 Support in Discord",
    quote:
      "\"Deployment URLs and generated admin logins arrive in your dashboard and Discord DM automatically, backed by Eon AI troubleshooting and community helpers.\"",
    metaLeft: "discord.gg/freevps",
    metaRight: "Eon AI + CLI",
    image: "/images/guides/pterodactyl/discord-dm-ready.png",
    imageAlt: "Discord DM notification confirming Pterodactyl deployment",
    ctaLabel: "Explore Eon AI & CLI",
    href: "/vertex/apps#eon-ai",
    secondaryLabel: "Browse FAQ",
    secondaryHref: "/vertex/faq",
  },
] as const;

export const VX_RESELLER_PILLARS = [
  {
    metric: "$0 Upfront",
    subtitle: "Up to 30% markup",
    title: "Zero Cost Partner",
    description:
      "Sell directly from Vertex wholesale inventory with zero deposit, keeping 100% of your custom markup.",
  },
  {
    metric: "100% Revenue",
    subtitle: "Unlimited pricing",
    title: "Own Inventory Partner",
    description:
      "Bring prepaid wholesale capacity with no markup cap, standalone storefront, and white-label mini panel.",
  },
  {
    metric: "10% Lifetime",
    subtitle: "USDT · SOL · BTC · LTC · ETH",
    title: "Referrals & Crypto Payouts",
    description:
      "Automated NOWPayments + Maxelpay settlement, 10% recurring reseller referrals, and $10 min withdrawal.",
  },
] as const;

export const VX_SEARCH_DIRECTORY = [
  { title: "Vertex Overview (Home)", category: "Home", href: "/vertex" },
  { title: "10 Free BOLTs & 4 Paid IPv4 Plans", category: "Plans", href: "/vertex/plans" },
  { title: "Interactive BOLTs Calculator", category: "Plans", href: "/vertex/plans#calculator" },
  { title: "Pterodactyl Panel + Wings (1-Click)", category: "Apps", href: "/vertex/apps#pterodactyl" },
  { title: "Incus VPS Discord Bot + VMGuard", category: "Apps", href: "/vertex/apps#incus-bot" },
  { title: "Zero-IPv4 Terminal Stack (sish / tmate / noVNC)", category: "Apps", href: "/vertex/apps#zero-ipv4-ssh" },
  { title: "Eon 24/7 AI Support & Eon CLI", category: "Apps", href: "/vertex/apps#eon-ai" },
  { title: "Crypto-Native VPS Reseller Program", category: "Resellers", href: "/vertex/resellers" },
  { title: "Live Infrastructure & Node Status", category: "Status", href: "/vertex/status" },
  { title: "Pterodactyl Cloudflare Tunnel Guide", category: "Guides", href: "/vertex/guides#pterodactyl" },
  { title: "Frequently Asked Questions (14 Answers)", category: "FAQ", href: "/vertex/faq" },
  { title: "Terms of Service & Acceptable Use", category: "Legal", href: "/vertex/terms" },
  { title: "Privacy Policy (Cookieless Site)", category: "Legal", href: "/vertex/privacy" },
] as const;
