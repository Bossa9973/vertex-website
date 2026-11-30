/* ──────────────────────────────────────────────────────────────────────────────
 * Vertex Nodes — Single Source of Truth Data
 * Canonical URLs, plans, BOLTs economy, paid dedicated-IPv4 specs, 1-click apps,
 * reseller program, guides (with verified copied screenshots), and FAQs.
 * ──────────────────────────────────────────────────────────────────────────── */

export const VERTEX_LINKS = {
  brandName: "Vertex Nodes",
  shortName: "Vertex",
  tagline: "High-RAM Ryzen 9 5950X KVM VPS Hosting — Community-Earned or Dedicated IPv4",
  description:
    "Deploy 13 GB to 96 GB DDR4 KVM virtual servers on AMD Ryzen 9 5950X hardware. Earn free VPS compute with BOLTs, launch 1-click Pterodactyl over Cloudflare Tunnels, or scale a crypto-native VPS reseller business.",
  site: process.env.NEXT_PUBLIC_SITE_URL || "https://vertexnodes.top",
  panel: process.env.NEXT_PUBLIC_PANEL_URL || "https://dash.vertexnodes.top",
  panelLogin: `${process.env.NEXT_PUBLIC_PANEL_URL || "https://dash.vertexnodes.top"}/auth/login`,
  panelRegister: `${process.env.NEXT_PUBLIC_PANEL_URL || "https://dash.vertexnodes.top"}/auth/register`,
  panelEarn: `${process.env.NEXT_PUBLIC_PANEL_URL || "https://dash.vertexnodes.top"}/earn`,
  panelCredits: `${process.env.NEXT_PUBLIC_PANEL_URL || "https://dash.vertexnodes.top"}/credits`,
  panelReseller: `${process.env.NEXT_PUBLIC_PANEL_URL || "https://dash.vertexnodes.top"}/reseller`,
  panelGuidePterodactyl: `${process.env.NEXT_PUBLIC_PANEL_URL || "https://dash.vertexnodes.top"}/guides/pterodactyl`,
  panelDevice: `${process.env.NEXT_PUBLIC_PANEL_URL || "https://dash.vertexnodes.top"}/device`,
  catalogApi:
    process.env.NEXT_PUBLIC_CATALOG_API_URL ||
    "https://dash.vertexnodes.top/api/public/catalog",
  discord: process.env.NEXT_PUBLIC_DISCORD_URL || "https://discord.gg/freevps",
  sshHost: "ssh.vertexnodes.top",
  supportEmail: "support@vertexnodes.top",
} as const;

export const SITE_NAV_LINKS = [
  { href: "/plans", label: "Plans" },
  { href: "/apps", label: "1-Click Apps" },
  { href: "/resellers", label: "Resellers" },
  { href: "/status", label: "Status" },
  { href: "/guides", label: "Guides" },
  { href: "/faq", label: "FAQ" },
] as const;

export const SITE_ROUTES = [
  "/",
  "/plans",
  "/apps",
  "/resellers",
  "/status",
  "/guides",
  "/faq",
  "/terms",
  "/privacy",
] as const;

export const HARDWARE_SPECS = {
  cpuModel: "AMD Ryzen 9 5950X",
  cpuDetail: "16-core / 32-thread Zen 3 bare-metal nodes up to 4.9 GHz boost",
  memoryType: "DDR4 ECC RAM",
  storageType: "NVMe Gen4 SSD",
  hypervisor: "Proxmox VE KVM",
  automation: "QEMU Guest Agent (Zero-SSH 1-Click Installers)",
  networking: "Zero-IPv4 NAT + Cloudflare Tunnels / sish / tmate / sshx / noVNC, or Dedicated Public IPv4 on Paid plans",
} as const;

export interface PlatformPlan {
  id: number;
  name: string;
  cpu: number;
  ram_mb: number;
  disk_gb: number;
  bolts: number;
  invites: number;
  description: string | null;
  popular?: boolean;
}

export interface PaidPlan {
  id: number;
  name: string;
  cpu: number;
  ram_mb: number;
  disk_gb: number;
  price_usd: number;
  description: string | null;
}

export interface CatalogNode {
  id: number;
  name: string;
  location_code: string | null;
  location_name: string | null;
  memory_utilization_pct: number;
  disk_utilization_pct: number;
  in_stock: boolean;
  status: "operational" | "full" | "maintenance";
}

export interface CatalogTemplate {
  uuid: string;
  name: string;
}

export interface CatalogMeta {
  status: "operational" | "maintenance";
  maintenance: boolean;
  app_installation_enabled: boolean;
  earn_awards_settings: Record<string, unknown>;
  generated_at: string;
  discord_members?: number | null;
  discord_online?: number | null;
}

export interface VertexCatalogResponse {
  platform_plans: PlatformPlan[];
  paid_plans: PaidPlan[];
  nodes: CatalogNode[];
  templates: CatalogTemplate[];
  meta: CatalogMeta;
}

/**
 * Exact 10 Free / BOLTs KVM VPS tiers matching ServerDeployController.php & EarnBoltsContainer.tsx
 */
export const FREE_BOLTS_PLANS: readonly PlatformPlan[] = [
  {
    id: 1,
    name: "VPS Nano",
    cpu: 3,
    ram_mb: 13312,
    disk_gb: 100,
    bolts: 1000,
    invites: 5,
    description: "5 Invites | 1k BOLTs • 100GB Storage • 13 GB RAM DDR4 • 3 Cores",
  },
  {
    id: 2,
    name: "VPS Micro",
    cpu: 4,
    ram_mb: 21504,
    disk_gb: 160,
    bolts: 1600,
    invites: 8,
    description: "8 Invites | 1.6k BOLTs • 160GB Storage • 21 GB RAM DDR4 • 4 Cores",
  },
  {
    id: 3,
    name: "VPS Mini",
    cpu: 6,
    ram_mb: 25600,
    disk_gb: 200,
    bolts: 2000,
    invites: 10,
    description: "10 Invites | 2k BOLTs • 200GB Storage • 25 GB RAM DDR4 • 6 Cores",
  },
  {
    id: 4,
    name: "VPS Small",
    cpu: 6,
    ram_mb: 30720,
    disk_gb: 240,
    bolts: 2400,
    invites: 12,
    description: "12 Invites | 2.4k BOLTs • 240GB Storage • 30 GB RAM DDR4 • 6 Cores",
  },
  {
    id: 5,
    name: "VPS Medium",
    cpu: 8,
    ram_mb: 32768,
    disk_gb: 300,
    bolts: 3000,
    invites: 15,
    description: "15 Invites | 3k BOLTs • 300GB Storage • 32 GB RAM DDR4 • 8 Cores",
    popular: true,
  },
  {
    id: 6,
    name: "VPS Large",
    cpu: 8,
    ram_mb: 40960,
    disk_gb: 320,
    bolts: 3200,
    invites: 16,
    description: "16 Invites | 3.2k BOLTs • 320GB Storage • 40 GB RAM DDR4 • 8 Cores",
  },
  {
    id: 7,
    name: "VPS XL",
    cpu: 10,
    ram_mb: 51200,
    disk_gb: 400,
    bolts: 4000,
    invites: 20,
    description: "20 Invites | 4k BOLTs • 400GB Storage • 50 GB RAM DDR4 • 10 Cores",
  },
  {
    id: 8,
    name: "VPS XXL",
    cpu: 10,
    ram_mb: 65536,
    disk_gb: 500,
    bolts: 5000,
    invites: 25,
    description: "25 Invites | 5k BOLTs • 500GB Storage • 64 GB RAM DDR4 • 10 Cores",
  },
  {
    id: 9,
    name: "VPS Jumbo",
    cpu: 12,
    ram_mb: 81920,
    disk_gb: 650,
    bolts: 6000,
    invites: 30,
    description: "30 Invites | 6k BOLTs • 650GB Storage • 80 GB RAM DDR4 • 12 Cores",
  },
  {
    id: 10,
    name: "VPS Enterprise",
    cpu: 16,
    ram_mb: 98304,
    disk_gb: 800,
    bolts: 8000,
    invites: 40,
    description: "40 Invites | 8k BOLTs • 800GB Storage • 96 GB RAM DDR4 • 16 Cores",
  },
] as const;

export const BOLTS_RULES = {
  accountCap: 8000,
  boltsPerInvite: 200,
  maxActiveFreeInstances: 2,
  billingCycleDays: 30,
  activityCheckHours: 72,
  graceWindowMinutes: 30,
  reactivationLinksRequired: 3,
  suspensionDeletionDays: 15,
  transferable: false,
} as const;

export interface BoltsEarnMethod {
  id: string;
  title: string;
  category: "invites" | "boosts" | "messages" | "events" | "staff";
  reward: string;
  requirement: string;
  notes: string;
}

export const BOLTS_EARN_METHODS: readonly BoltsEarnMethod[] = [
  {
    id: "invites",
    title: "Valid Discord Invites",
    category: "invites",
    reward: "200 BOLTs / invite (1,000 – 8,000 BOLTs)",
    requirement: "5 to 40 valid Discord members (account age > 3 months)",
    notes: "Unlocks every tier from VPS Nano (5 invites) to VPS Enterprise (40 invites). Invite counter resets upon claim.",
  },
  {
    id: "boost-1",
    title: "1× Discord Server Boost",
    category: "boosts",
    reward: "3,000 BOLTs / month",
    requirement: "Active server boost on discord.gg/freevps",
    notes: "Enough for an instant VPS Medium (8 vCPU / 32 GB DDR4 / 300 GB NVMe) every 30 days.",
  },
  {
    id: "boost-2",
    title: "2× Discord Server Boosts",
    category: "boosts",
    reward: "5,000 BOLTs / month",
    requirement: "Two active boosts on discord.gg/freevps",
    notes: "Deploys up to VPS XXL (10 vCPU / 64 GB DDR4 / 500 GB NVMe) with zero invite grinding.",
  },
  {
    id: "chat",
    title: "Discord Chat Milestones",
    category: "messages",
    reward: "3,000 BOLTs per milestone",
    requirement: "200 messages or 300 messages (when chat quests are active)",
    notes: "Admin-toggleable community quests verified automatically through your linked Discord ID.",
  },
  {
    id: "events",
    title: "2× Events, Happy Hour & /redeem",
    category: "events",
    reward: "2× BOLTs multiplier & instant drops",
    requirement: "Participate in scheduled Discord drops and promo codes",
    notes: "Watch announcements for double-BOLTs claim windows, Happy Hour VPS releases, and /redeem codes.",
  },
  {
    id: "staff",
    title: "Community Support Resolution Rewards",
    category: "staff",
    reward: "22 – 30 BOLTs / ticket (up to 300/day)",
    requirement: "Vetted community helpers resolving AI-audited Discord support tickets",
    notes: "Quality-audited by Eon so accurate technical help directly funds your compute.",
  },
] as const;

export const PAID_VPS_CONFIG = {
  headline: "Dedicated Public IPv4 KVM Servers",
  subheadline:
    "Unmetered Ryzen 9 5950X compute with a dedicated public IPv4 address, zero 72-hour activity checks, and zero ad-unlock gates.",
  quoteChannel: VERTEX_LINKS.discord,
  quoteNotice:
    "Paid dedicated-IPv4 plans are provisioned per-inquiry via Discord sales tickets with crypto-first settlement (BTC, ETH, SOL, USDT, LTC).",
  paymentCoins: ["USDT", "SOL", "BTC", "LTC", "ETH"] as const,
  highlights: [
    "Dedicated public IPv4 address with full port control (no NAT restrictions)",
    "Completely exempt from 72-hour Shrinkme.io + Turnstile activity renewals",
    "AMD Ryzen 9 5950X vCPUs, DDR4 RAM, and NVMe Gen4 RAID storage",
    "Priority Proxmox KVM host placement with 30-day billing cycles",
    "Direct root SSH, custom ISOs, automated snapshots, and instant reinstalls",
    "Crypto-native settlement via BTC, ETH, SOL, USDT, and LTC",
  ],
} as const;

export const FALLBACK_PAID_PLANS: readonly PaidPlan[] = [
  {
    id: 101,
    name: "Dedicated KVM Starter",
    cpu: 4,
    ram_mb: 16384,
    disk_gb: 150,
    price_usd: 14,
    description: "Dedicated IPv4 • 4 Ryzen 9 5950X vCPUs • 16 GB DDR4 • 150 GB NVMe • No 72h checks",
  },
  {
    id: 102,
    name: "Dedicated KVM Pro",
    cpu: 8,
    ram_mb: 32768,
    disk_gb: 300,
    price_usd: 26,
    description: "Dedicated IPv4 • 8 Ryzen 9 5950X vCPUs • 32 GB DDR4 • 300 GB NVMe • No 72h checks",
  },
  {
    id: 103,
    name: "Dedicated KVM Cluster",
    cpu: 12,
    ram_mb: 65536,
    disk_gb: 500,
    price_usd: 48,
    description: "Dedicated IPv4 • 12 Ryzen 9 5950X vCPUs • 64 GB DDR4 • 500 GB NVMe • No 72h checks",
  },
  {
    id: 104,
    name: "Dedicated KVM Ultra",
    cpu: 16,
    ram_mb: 98304,
    disk_gb: 800,
    price_usd: 74,
    description: "Dedicated IPv4 • 16 Ryzen 9 5950X vCPUs • 96 GB DDR4 • 800 GB NVMe • No 72h checks",
  },
] as const;

export interface OneClickApp {
  id: string;
  name: string;
  badge: string;
  summary: string;
  howItWorks: string;
  bullets: readonly string[];
  guideHref?: string;
  ctaLabel: string;
  ctaHref: string;
}

export const ONE_CLICK_APPS: readonly OneClickApp[] = [
  {
    id: "pterodactyl",
    name: "Pterodactyl Panel + Wings",
    badge: "Zero-IPv4 · 1-Click",
    summary:
      "Full game-server control panel and Wings daemon provisioned via QEMU Guest Agent — exposed securely through your Cloudflare Tunnel without needing a public IPv4.",
    howItWorks:
      "Paste your Cloudflare Tunnel token and domain in the Vertex Deploy Modal. Vertex injects Nginx, PHP, MariaDB, Redis, Panel, Wings, and cloudflared automatically, then delivers admin credentials to your dashboard and Discord DM.",
    bullets: [
      "No SSH setup or manual SSL certificates required",
      "Routes panel.yourdomain.com to localhost:80 and node1.yourdomain.com to localhost:8080",
      "Real-time installation log stream with step-by-step status tracker",
      "Ready for Minecraft, Rust, FiveM, Discord bots, and custom Eggs",
    ],
    guideHref: "/guides#pterodactyl",
    ctaLabel: "Read Pterodactyl Guide",
    ctaHref: "/guides#pterodactyl",
  },
  {
    id: "incus-bot",
    name: "Incus VPS Discord Bot + VMGuard",
    badge: "Nested Hosting",
    summary:
      "Turn any high-RAM Vertex KVM server into your own automated Incus container host managed directly from Discord, hardened with VMGuard.",
    howItWorks:
      "Deploys Incus LXD/LXC networking, the Vertex Incus Discord Bot bundle, and VMGuard background enforcement inside your VM with a single click.",
    bullets: [
      "Provision isolated Linux containers for your community via Discord slash commands",
      "VMGuard real-time anti-abuse & cryptominer process protection",
      "Automated NAT forwarding, resource quotas, and lifecycle controls",
      "Ideal for 32 GB – 96 GB RAM tiers running dozens of micro-containers",
    ],
    ctaLabel: "Deploy in Panel",
    ctaHref: VERTEX_LINKS.panel,
  },
  {
    id: "zero-ipv4-ssh",
    name: "Zero-IPv4 SSH & Browser Access",
    badge: "Always Included",
    summary:
      "Reach every free or NAT KVM server instantly over sish (ssh.vertexnodes.top), tmate, sshx, or built-in Proxmox noVNC — zero port forwarding needed.",
    howItWorks:
      "Every provisioned VM boots with QEMU Guest Agent integration and outbound tunnel readiness so you can open a root shell in seconds from any terminal or browser.",
    bullets: [
      "Direct SSH tunnel endpoint via ssh.vertexnodes.top",
      "Instant collaborative sessions with tmate and sshx",
      "Native Proxmox noVNC graphical console inside Vertex Panel",
      "Works seamlessly behind CGNAT, school/office firewalls, and zero-IPv4 nodes",
    ],
    ctaLabel: "Launch Console",
    ctaHref: VERTEX_LINKS.panel,
  },
  {
    id: "eon-ai",
    name: "Eon AI Support & CLI Integration",
    badge: "AI Ecosystem",
    summary:
      "24/7 Discord AI support grounded in Vertex's live knowledge base, paired with OAuth device verification for Eon CLI & coding workspaces.",
    howItWorks:
      "Eon troubleshoots Cloudflare Tunnels, BOLTs renewals, and Linux server configs instantaneously in Discord, and authorizes CLI sessions cleanly via dash.vertexnodes.top/device.",
    bullets: [
      "Instant answers on plans, 72h renewals, Pterodactyl routes, and SSH access",
      "Automated staff ticket auditing for community support quality",
      "First-class OAuth device-code authorization flow for Eon CLI",
      "Seamless handoff to human support staff whenever needed",
    ],
    ctaLabel: "Join Discord Support",
    ctaHref: VERTEX_LINKS.discord,
  },
] as const;

export const RESELLER_PROGRAM = {
  headline: "Launch a Crypto-Native VPS Brand in Minutes",
  subheadline:
    "Sell Vertex KVM infrastructure under your own brand with automated Proxmox provisioning, NOWPayments & Maxelpay crypto checkout, and a zero-login client mini-panel.",
  models: [
    {
      id: "zero-cost",
      name: "Zero-Cost Partner",
      upfront: "$0 upfront",
      margin: "Up to 30% markup",
      payoutSplit: "Keep 100% of your markup",
      summary:
        "Start selling immediately with zero capital risk. Draw directly from Vertex's shared wholesale inventory, set your custom markup up to 30%, and withdraw profits in crypto.",
      features: [
        "$0 upfront deposit or monthly platform fee",
        "Automated instant Proxmox VM provisioning on payment confirmation",
        "Set custom retail pricing up to 30% above wholesale base",
        "Access hosted /store/{slug}, /pay/{uuid} links, and Shadow DOM embed widget",
      ],
    },
    {
      id: "own-inventory",
      name: "Own-Inventory Partner",
      upfront: "Prepaid wholesale capacity",
      margin: "Unlimited pricing freedom",
      payoutSplit: "Keep 100% of every sale",
      summary:
        "For high-volume hosts and agencies bringing prepaid or dedicated wholesale node capacity. Set any retail price with zero markup ceiling and retain 100% of revenue.",
      features: [
        "No 30% markup cap — total control over retail margins",
        "Keep 100% of end-customer checkout revenue",
        "Deploy the standalone Next.js storefront + white-label vertex-mini-panel",
        "Dedicated capacity guarantees and priority infrastructure support",
      ],
    },
  ],
  referralCommissionPct: 10,
  paymentGateways: ["NOWPayments (Primary)", "Maxelpay (Fallback)"] as const,
  supportedCoins: [
    { symbol: "USDT", name: "Tether (TRC20 / ERC20)", minWithdraw: "10 USDT" },
    { symbol: "SOL", name: "Solana", minWithdraw: "0.05 SOL" },
    { symbol: "BTC", name: "Bitcoin", minWithdraw: "0.0002 BTC" },
    { symbol: "LTC", name: "Litecoin", minWithdraw: "0.15 LTC" },
    { symbol: "ETH", name: "Ethereum", minWithdraw: "0.003 ETH" },
  ] as const,
  minWithdrawUsd: 10,
  surfaces: [
    {
      name: "Instant Payment Links (/pay/{uuid})",
      description: "Generate single-use or reusable crypto checkout links for Discord tickets and DMs.",
    },
    {
      name: "Hosted Storefront (/store/{slug})",
      description: "Zero-setup hosted storefront powered by your brand colors, tagline, and plan catalog.",
    },
    {
      name: "Embeddable Widget (embed.js)",
      description: "Drop a Shadow-DOM isolated storefront into any existing website with one script tag.",
    },
    {
      name: "Zero-Login Client Mini-Panel",
      description: "Token-authenticated power controls, live telemetry, and browser noVNC console for buyers.",
    },
  ] as const,
} as const;

export const FALLBACK_NODES: readonly CatalogNode[] = [
  {
    id: 1,
    name: "Node DE-1 · Frankfurt",
    location_code: "DE",
    location_name: "Frankfurt, Germany",
    memory_utilization_pct: 64,
    disk_utilization_pct: 52,
    in_stock: true,
    status: "operational",
  },
  {
    id: 2,
    name: "Node US-1 · New York",
    location_code: "US",
    location_name: "New York, USA",
    memory_utilization_pct: 58,
    disk_utilization_pct: 47,
    in_stock: true,
    status: "operational",
  },
  {
    id: 3,
    name: "Node SG-1 · Singapore",
    location_code: "SG",
    location_name: "Singapore",
    memory_utilization_pct: 71,
    disk_utilization_pct: 61,
    in_stock: true,
    status: "operational",
  },
] as const;

export const FALLBACK_TEMPLATES: readonly CatalogTemplate[] = [
  { uuid: "ubuntu-24-04", name: "Ubuntu 24.04 LTS (Noble Numbat)" },
  { uuid: "ubuntu-22-04", name: "Ubuntu 22.04 LTS (Jammy Jellyfish)" },
  { uuid: "debian-12", name: "Debian 12 (Bookworm)" },
  { uuid: "almalinux-9", name: "AlmaLinux 9" },
  { uuid: "alpine-3-19", name: "Alpine Linux 3.19" },
  { uuid: "arch-linux", name: "Arch Linux" },
] as const;

export const FALLBACK_CATALOG: VertexCatalogResponse = {
  platform_plans: [...FREE_BOLTS_PLANS],
  paid_plans: [...FALLBACK_PAID_PLANS],
  nodes: [...FALLBACK_NODES],
  templates: [...FALLBACK_TEMPLATES],
  meta: {
    status: "operational",
    maintenance: false,
    app_installation_enabled: true,
    earn_awards_settings: {
      invites_enabled: true,
      boosts_enabled: true,
      messages_enabled: true,
    },
    generated_at: "2026-01-01T00:00:00.000Z",
    discord_members: null,
    discord_online: null,
  },
};

export interface GuideStep {
  id: string;
  stepNumber: number;
  title: string;
  summary: string;
  details: readonly string[];
  copyChips?: readonly { label: string; value: string }[];
  images: readonly {
    src: string;
    alt: string;
    caption: string;
  }[];
}

/**
 * Verified copied filenames in /public/images/guides/pterodactyl/:
 * - cf-sidebar-tunnels.png
 * - cf-create-tunnel.png
 * - cf-tunnel-token.png
 * - deploy-modal-ptero.jpg
 * - deploy-modal-admin.png
 * - deploy-status-installing.jpg
 * - deploy-status-ready.jpg
 * - discord-dm-ready.png
 * - cf-tunnel-routes.png
 */
export const PTERODACTYL_GUIDE_IMAGES = [
  "/images/guides/pterodactyl/cf-sidebar-tunnels.png",
  "/images/guides/pterodactyl/cf-create-tunnel.png",
  "/images/guides/pterodactyl/cf-tunnel-token.png",
  "/images/guides/pterodactyl/deploy-modal-ptero.jpg",
  "/images/guides/pterodactyl/deploy-modal-admin.png",
  "/images/guides/pterodactyl/deploy-status-installing.jpg",
  "/images/guides/pterodactyl/deploy-status-ready.jpg",
  "/images/guides/pterodactyl/discord-dm-ready.png",
  "/images/guides/pterodactyl/cf-tunnel-routes.png",
] as const;

export const PTERODACTYL_GUIDE_STEPS: readonly GuideStep[] = [
  {
    id: "create-tunnel",
    stepNumber: 1,
    title: "Create a Cloudflare Zero Trust Tunnel",
    summary:
      "Expose Pterodactyl Panel & Wings over HTTPS without needing a public IPv4 address.",
    details: [
      "Open Cloudflare Zero Trust, navigate to Networks and then Tunnels, and click Create a tunnel.",
      "Choose Cloudflared as the connector type, name your tunnel (e.g. vertex-ptero), and copy the tunnel token (the long eyJ... string after --token).",
    ],
    images: [
      {
        src: "/images/guides/pterodactyl/cf-sidebar-tunnels.png",
        alt: "Cloudflare Zero Trust sidebar showing Networks and Tunnels",
        caption: "Navigate to Networks and then Tunnels in your Cloudflare Zero Trust dashboard.",
      },
      {
        src: "/images/guides/pterodactyl/cf-create-tunnel.png",
        alt: "Cloudflare Create a tunnel screen selecting Cloudflared",
        caption: "Create a Cloudflared tunnel to connect your zero-IPv4 Vertex VM.",
      },
      {
        src: "/images/guides/pterodactyl/cf-tunnel-token.png",
        alt: "Cloudflare tunnel token highlighted in connector setup",
        caption: "Copy the eyJ... tunnel token — you will paste it directly into Vertex.",
      },
    ],
  },
  {
    id: "configure-deploy",
    stepNumber: 2,
    title: "Configure the 1-Click Deploy Modal",
    summary:
      "Select Pterodactyl Panel + Wings inside Vertex Panel and enter your tunnel token, domains, and admin email.",
    details: [
      "From dash.vertexnodes.top, click Deploy VPS, pick your plan and node, and toggle the Pterodactyl 1-Click Installer.",
      "Enter your panel hostname (panel.yourdomain.com), node hostname (node1.yourdomain.com), Cloudflare Tunnel token, and initial admin credentials.",
    ],
    copyChips: [
      { label: "Panel hostname example", value: "panel.yourdomain.com" },
      { label: "Node hostname example", value: "node1.yourdomain.com" },
    ],
    images: [
      {
        src: "/images/guides/pterodactyl/deploy-modal-ptero.jpg",
        alt: "Vertex Panel deploy modal with Pterodactyl 1-click option enabled",
        caption: "Enable Pterodactyl Panel + Wings and paste your Cloudflare Tunnel token.",
      },
      {
        src: "/images/guides/pterodactyl/deploy-modal-admin.png",
        alt: "Admin account configuration fields inside the deploy modal",
        caption: "Set your initial Pterodactyl admin email, username, and password.",
      },
    ],
  },
  {
    id: "live-install",
    stepNumber: 3,
    title: "Watch Live Installation & Collect Credentials",
    summary:
      "QEMU Guest Agent installs Nginx, MariaDB, Redis, Panel, Wings, and cloudflared automatically — no SSH needed.",
    details: [
      "Track real-time progress on the Vertex deployment status page while the automated bootstrap finishes.",
      "Once complete, your admin login and node configuration details appear on-screen and are also sent via Discord DM if your account is linked.",
    ],
    images: [
      {
        src: "/images/guides/pterodactyl/deploy-status-installing.jpg",
        alt: "Live Pterodactyl installation progress screen in Vertex Panel",
        caption: "Vertex streams installation milestones directly from the QEMU Guest Agent.",
      },
      {
        src: "/images/guides/pterodactyl/deploy-status-ready.jpg",
        alt: "Pterodactyl deployment ready state with credentials summary",
        caption: "Deployment complete — panel and Wings services are online.",
      },
      {
        src: "/images/guides/pterodactyl/discord-dm-ready.png",
        alt: "Discord DM notification confirming Pterodactyl deployment is ready",
        caption: "Optional Discord DM confirms your deployment URL and credentials.",
      },
    ],
  },
  {
    id: "cloudflare-routes",
    stepNumber: 4,
    title: "Add Public Hostname Routes (HTTP)",
    summary:
      "Point your Cloudflare Tunnel public hostnames to localhost:80 (Panel) and localhost:8080 (Wings).",
    details: [
      "Return to your Cloudflare Tunnel Public Hostname tab and add two HTTP routes.",
      "Map panel.yourdomain.com to http://localhost:80 and node1.yourdomain.com to http://localhost:8080. Cloudflare terminates TLS automatically.",
    ],
    copyChips: [
      { label: "Panel service URL", value: "http://localhost:80" },
      { label: "Wings service URL", value: "http://localhost:8080" },
    ],
    images: [
      {
        src: "/images/guides/pterodactyl/cf-tunnel-routes.png",
        alt: "Cloudflare Tunnel Public Hostname routes for Panel (localhost:80) and Wings (localhost:8080)",
        caption: "Configure both HTTP routes so Panel and Wings resolve cleanly over HTTPS.",
      },
    ],
  },
] as const;

export interface FaqItem {
  id: string;
  category: "free-bolts" | "lifecycle" | "paid" | "apps-network" | "resellers";
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES = [
  { id: "all", label: "All Questions" },
  { id: "free-bolts", label: "Free VPS & BOLTs" },
  { id: "lifecycle", label: "72h Activity & Renewals" },
  { id: "paid", label: "Paid Dedicated IPv4" },
  { id: "apps-network", label: "1-Click Apps & Zero-IPv4" },
  { id: "resellers", label: "Resellers & Crypto" },
] as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "what-is-vertex",
    category: "free-bolts",
    question: "How does Vertex offer 13 GB to 96 GB RAM VPS servers for free?",
    answer:
      "Vertex runs on bare-metal AMD Ryzen 9 5950X Proxmox KVM nodes funded by community growth, sponsored 72-hour activity renewals, paid dedicated-IPv4 infrastructure, and our B2B reseller network. You earn BOLTs via Discord invites (200 BOLTs each), server boosts (3,000–5,000 BOLTs), chat milestones, and events to deploy and renew free VPS plans.",
  },
  {
    id: "bolts-cap",
    category: "free-bolts",
    question: "Is there a BOLTs balance cap or instance limit on free accounts?",
    answer:
      "Yes. Free accounts have a non-transferable balance cap of 8,000 BOLTs (enough for VPS Enterprise at 16 vCPU / 96 GB DDR4 / 800 GB NVMe) and may run up to 2 active VPS instances at a time.",
  },
  {
    id: "invite-requirements",
    category: "free-bolts",
    question: "What counts as a valid Discord invite for earning BOLTs?",
    answer:
      "Invited Discord accounts must be older than 3 months and remain in the server. Each valid invite earns 200 BOLTs across 10 tiers (5 invites = 1,000 BOLTs for VPS Nano up to 40 invites = 8,000 BOLTs for VPS Enterprise). Your invite counter resets to zero whenever you claim a milestone.",
  },
  {
    id: "activity-72h",
    category: "lifecycle",
    question: "How does the 72-hour activity check work on free servers?",
    answer:
      "Free servers require a quick activity renewal every 72 hours using 1 Shrinkme.io + Cloudflare Turnstile verification link from your dashboard. If the timer expires, a 30-minute grace window starts before the VM suspends. Suspended VMs can be recovered by completing 3 verification links within the recovery window before permanent deletion (up to 15 days).",
  },
  {
    id: "monthly-renewal",
    category: "lifecycle",
    question: "Do free VPS instances also require monthly BOLTs renewal?",
    answer:
      "Yes. Free servers operate on a 30-day cycle renewed with BOLTs (the same BOLTs amount as the plan tier) alongside the 72-hour activity check so inactive VMs automatically free up hardware for active builders.",
  },
  {
    id: "paid-differences",
    category: "paid",
    question: "What is different about Paid Dedicated-IPv4 plans?",
    answer:
      "Paid plans include a dedicated public IPv4 address with unrestricted ports, priority node placement, and complete exemption from 72-hour activity checks and ad-unlock links. Paid quotes are tailored via Discord sales tickets and settled via crypto (BTC, ETH, SOL, USDT, LTC).",
  },
  {
    id: "zero-ipv4-ssh",
    category: "apps-network",
    question: "How do I SSH into a Zero-IPv4 free server?",
    answer:
      "Every Vertex VM supports outbound zero-IPv4 access right out of the box: connect via sish at ssh.vertexnodes.top, start an instant session with tmate or sshx, or open the built-in Proxmox noVNC console directly inside dash.vertexnodes.top.",
  },
  {
    id: "ptero-tunnel",
    category: "apps-network",
    question: "Can I run Pterodactyl Panel and Wings without a public IPv4?",
    answer:
      "Yes. Our 1-click Pterodactyl installer uses QEMU Guest Agent to configure Nginx, MariaDB, Redis, Panel, Wings, and cloudflared inside your VM. Simply paste a free Cloudflare Zero Trust Tunnel token and map panel.yourdomain.com to http://localhost:80 and node1.yourdomain.com to http://localhost:8080.",
  },
  {
    id: "reseller-models",
    category: "resellers",
    question: "How do the Zero-Cost and Own-Inventory reseller models compare?",
    answer:
      "Zero-Cost resellers pay $0 upfront, sell Vertex wholesale inventory with up to a 30% markup, and keep 100% of their markup. Own-Inventory resellers bring prepaid/wholesale capacity with unlimited pricing freedom and keep 100% of sales revenue. Both earn a 10% referral commission on profits from other resellers they onboard.",
  },
  {
    id: "reseller-payouts",
    category: "resellers",
    question: "Which cryptocurrencies and minimum withdrawal thresholds are supported for resellers?",
    answer:
      "Checkout runs through NOWPayments (primary) and Maxelpay (fallback) accepting USDT, SOL, BTC, LTC, and ETH. Reseller withdrawals start at roughly $10 USD: 10 USDT, 0.05 SOL, 0.0002 BTC, 0.15 LTC, or 0.003 ETH.",
  },
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isNullableString(value: unknown): value is string | null {
  return value === null || typeof value === "string";
}

function isPlatformPlan(value: unknown): value is PlatformPlan {
  if (!isRecord(value)) return false;
  return (
    isFiniteNumber(value.id) &&
    isNonEmptyString(value.name) &&
    isFiniteNumber(value.cpu) &&
    value.cpu > 0 &&
    isFiniteNumber(value.ram_mb) &&
    value.ram_mb > 0 &&
    isFiniteNumber(value.disk_gb) &&
    value.disk_gb > 0 &&
    isFiniteNumber(value.bolts) &&
    value.bolts >= 0 &&
    isFiniteNumber(value.invites) &&
    value.invites >= 0 &&
    isNullableString(value.description) &&
    (value.popular === undefined || typeof value.popular === "boolean")
  );
}

function isPaidPlan(value: unknown): value is PaidPlan {
  if (!isRecord(value)) return false;
  return (
    isFiniteNumber(value.id) &&
    isNonEmptyString(value.name) &&
    isFiniteNumber(value.cpu) &&
    value.cpu > 0 &&
    isFiniteNumber(value.ram_mb) &&
    value.ram_mb > 0 &&
    isFiniteNumber(value.disk_gb) &&
    value.disk_gb > 0 &&
    isFiniteNumber(value.price_usd) &&
    value.price_usd >= 0 &&
    isNullableString(value.description)
  );
}

function isCatalogNode(value: unknown): value is CatalogNode {
  if (!isRecord(value)) return false;
  return (
    isFiniteNumber(value.id) &&
    isNonEmptyString(value.name) &&
    isNullableString(value.location_code) &&
    isNullableString(value.location_name) &&
    isFiniteNumber(value.memory_utilization_pct) &&
    value.memory_utilization_pct >= 0 &&
    isFiniteNumber(value.disk_utilization_pct) &&
    value.disk_utilization_pct >= 0 &&
    typeof value.in_stock === "boolean" &&
    (value.status === "operational" ||
      value.status === "full" ||
      value.status === "maintenance")
  );
}

function isCatalogTemplate(value: unknown): value is CatalogTemplate {
  if (!isRecord(value)) return false;
  return isNonEmptyString(value.uuid) && isNonEmptyString(value.name);
}

function isOptionalCount(value: unknown): value is number | null | undefined {
  return (
    value === undefined ||
    value === null ||
    (isFiniteNumber(value) && value >= 0)
  );
}

function sanitizeOptionalCount(value: unknown): number | null {
  if (isFiniteNumber(value) && value >= 0) {
    return Math.floor(value);
  }
  return null;
}

function isCatalogMeta(value: unknown): value is CatalogMeta {
  if (!isRecord(value)) return false;
  return (
    (value.status === "operational" || value.status === "maintenance") &&
    typeof value.maintenance === "boolean" &&
    typeof value.app_installation_enabled === "boolean" &&
    isRecord(value.earn_awards_settings) &&
    typeof value.generated_at === "string" &&
    isOptionalCount(value.discord_members) &&
    isOptionalCount(value.discord_online)
  );
}

export interface SanitizedCatalogResult {
  data: VertexCatalogResponse;
  /** True only when every catalog array was non-empty and passed item validation without fallback substitution. */
  isCompleteLive: boolean;
}

/**
 * Validates and sanitizes an external /api/public/catalog or proxy JSON payload,
 * substituting fallback arrays only when needed and reporting whether any fallback was used.
 */
export function sanitizeCatalogPayload(
  payload: unknown,
): SanitizedCatalogResult | null {
  if (!isRecord(payload)) return null;
  if (
    !Array.isArray(payload.platform_plans) ||
    !Array.isArray(payload.paid_plans) ||
    !Array.isArray(payload.nodes) ||
    !Array.isArray(payload.templates) ||
    !isCatalogMeta(payload.meta)
  ) {
    return null;
  }

  const platformPlans = payload.platform_plans.filter(isPlatformPlan);
  const paidPlans = payload.paid_plans.filter(isPaidPlan);
  const nodes = payload.nodes.filter(isCatalogNode);
  const templates = payload.templates.filter(isCatalogTemplate);

  const hasValidNonEmptyArrays =
    platformPlans.length > 0 &&
    paidPlans.length > 0 &&
    nodes.length > 0 &&
    templates.length > 0;

  const hadDroppedInvalidItems =
    platformPlans.length !== payload.platform_plans.length ||
    paidPlans.length !== payload.paid_plans.length ||
    nodes.length !== payload.nodes.length ||
    templates.length !== payload.templates.length;

  const meta: CatalogMeta = {
    ...payload.meta,
    discord_members: sanitizeOptionalCount(payload.meta.discord_members),
    discord_online: sanitizeOptionalCount(payload.meta.discord_online),
  };

  return {
    data: {
      platform_plans:
        platformPlans.length > 0
          ? platformPlans
          : [...FALLBACK_CATALOG.platform_plans],
      paid_plans:
        paidPlans.length > 0 ? paidPlans : [...FALLBACK_CATALOG.paid_plans],
      nodes: nodes.length > 0 ? nodes : [...FALLBACK_CATALOG.nodes],
      templates:
        templates.length > 0 ? templates : [...FALLBACK_CATALOG.templates],
      meta,
    },
    isCompleteLive: hasValidNonEmptyArrays && !hadDroppedInvalidItems,
  };
}
