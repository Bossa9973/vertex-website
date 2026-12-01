"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Calculator,
  ChevronDown,
  Cpu,
  Globe,
  HelpCircle,
  Menu,
  Search,
  Server,
  ShieldCheck,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import { VertexMark } from "@/components/vertex-logo";
import { useVertexCatalog } from "@/lib/catalog-client";
import { PAID_VPS_CONFIG, VERTEX_LINKS } from "@/lib/vertex-data";
import {
  BrandIcon,
  CopyConfirmPill,
  VertexPanelBackdrop,
  type BrandSlug,
} from "./VertexWebGLPrimitives";
import {
  VX_ANNOUNCEMENTS,
  VX_NAV_APPS,
  VX_NAV_COMPUTE_LEFT,
  VX_NAV_COMPUTE_RIGHT,
  VX_NAV_RESOURCES,
  VX_SEARCH_DIRECTORY,
} from "./vertex-v2-data";

type DropdownKey = "compute" | "apps" | "resources" | null;
type InquiryTopic = "paid" | "reseller" | "general";

interface VertexV2ModalContextValue {
  openSalesModal: (topic?: InquiryTopic) => void;
  openSearchModal: () => void;
}

const VertexV2ModalContext = createContext<VertexV2ModalContextValue>({
  openSalesModal: () => {},
  openSearchModal: () => {},
});

export function useVertexV2Modal() {
  return useContext(VertexV2ModalContext);
}

export function VxArrowRight({ className = "w-4 h-4" }: { className?: string }) {
  return <ArrowRight className={className} aria-hidden="true" />;
}

export function VxArrowLeft({ className = "w-4 h-4" }: { className?: string }) {
  return <ArrowRight className={`${className} rotate-180`} aria-hidden="true" />;
}

const CRYPTO_CURRENCIES: {
  id: string;
  symbol: string;
  name: string;
  network: string;
  slug: BrandSlug;
}[] = [
  { id: "usdt", symbol: "USDT", name: "Tether", network: "TRC20 / ERC20", slug: "tether" },
  { id: "sol", symbol: "SOL", name: "Solana", network: "Native SPL", slug: "solana" },
  { id: "btc", symbol: "BTC", name: "Bitcoin", network: "Mainnet", slug: "bitcoin" },
  { id: "ltc", symbol: "LTC", name: "Litecoin", network: "Fast confirm", slug: "litecoin" },
  { id: "eth", symbol: "ETH", name: "Ethereum", network: "ERC20", slug: "ethereum" },
];

function NavItemGlyph({ title }: { title: string }) {
  if (title.includes("Pterodactyl")) {
    return (
      <span className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 mt-0.5">
        <BrandIcon slug="pterodactyl" alt="Pterodactyl" className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("Incus")) {
    return (
      <span className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 mt-0.5 text-emerald-400">
        <ShieldCheck className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("Zero-IPv4")) {
    return (
      <span className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 mt-0.5 text-blue-400">
        <Terminal className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("Eon")) {
    return (
      <span className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 mt-0.5 text-blue-400">
        <Bot className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("BOLTs Tiers")) {
    return (
      <span className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 mt-0.5 text-amber-400">
        <Zap className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("Dedicated IPv4")) {
    return (
      <span className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 mt-0.5 text-blue-400">
        <Globe className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("Calculator")) {
    return (
      <span className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 mt-0.5 text-neutral-200">
        <Calculator className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("Status")) {
    return (
      <span className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 mt-0.5 text-emerald-400">
        <Activity className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("FAQ")) {
    return (
      <span className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 mt-0.5 text-neutral-300">
        <HelpCircle className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("Terms")) {
    return (
      <span className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 mt-0.5 text-neutral-300">
        <ShieldCheck className="w-4 h-4" />
      </span>
    );
  }
  return (
    <span className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 mt-0.5 text-blue-400">
      <BookOpen className="w-4 h-4" />
    </span>
  );
}

export function VertexV2Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/vertex";
  const { data } = useVertexCatalog();

  const [pastHero, setPastHero] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>(null);
  const [announcementIdx, setAnnouncementIdx] = useState(0);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [salesOpen, setSalesOpen] = useState(false);
  const [salesTopic, setSalesTopic] = useState<InquiryTopic>("paid");
  const [selectedCoin, setSelectedCoin] = useState<string>("usdt");

  const hoverOpenedRef = useRef<{ key: DropdownKey; at: number }>({
    key: null,
    at: 0,
  });

  const operationalNodes = data.nodes.filter(
    (n) => n.status === "operational",
  ).length;
  const totalNodes = data.nodes.length || 3;
  const isMaintenance =
    Boolean(data.meta.maintenance) || data.meta.status === "maintenance";

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > (isHome ? 80 : 32));
    };
    const id = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % VX_ANNOUNCEMENTS.length);
    }, 8000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setSearchOpen(false);
        setSalesOpen(false);
        setMobileMenuOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openMenuByHover = (key: DropdownKey) => {
    hoverOpenedRef.current = { key, at: Date.now() };
    setOpenDropdown(key);
  };

  const handleMenuClick = (key: DropdownKey) => {
    const recentlyHovered =
      hoverOpenedRef.current.key === key &&
      Date.now() - hoverOpenedRef.current.at < 400;
    if (recentlyHovered) {
      hoverOpenedRef.current = { key: null, at: 0 };
      setOpenDropdown(key);
      return;
    }
    hoverOpenedRef.current = { key: null, at: 0 };
    setOpenDropdown((cur) => (cur === key ? null : key));
  };

  const openSalesModal = (topic: InquiryTopic = "paid") => {
    setSalesTopic(topic);
    setSalesOpen(true);
  };

  const sshCmd = `ssh ${VERTEX_LINKS.sshHost}`;
  const currentAnnouncement = VX_ANNOUNCEMENTS[announcementIdx];
  const filteredSearch = VX_SEARCH_DIRECTORY.filter(
    (item) =>
      !searchQuery.trim() ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <VertexV2ModalContext.Provider
      value={{
        openSalesModal,
        openSearchModal: () => setSearchOpen(true),
      }}
    >
      <div className="vx-root">
        {/* Site-Wide Real Panel Obsidian + Orbital Glow Backdrop */}
        <VertexPanelBackdrop />

        {/* Sticky Header & Announcement Bar */}
        <header
          className={`vx-header ${pastHero ? "is-past-hero" : ""} ${mobileMenuOpen ? "is-menu-open" : ""}`}
          onMouseLeave={() => setOpenDropdown(null)}
        >
          <Link href={currentAnnouncement.href} className="vx-announcement">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
            <span className="truncate">{currentAnnouncement.text}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0 text-neutral-400" />
          </Link>

          <div className="vx-navbar-wrap">
            <nav className="vx-navbar" aria-label="Vertex navigation">
              {/* Brand */}
              <Link
                href="/vertex"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-2.5 shrink-0 text-white no-underline hover:opacity-90 transition-opacity"
                aria-label="Vertex Nodes Home"
              >
                <VertexMark className="h-6 w-6 text-white" />
                <span className="text-[18px] font-semibold tracking-[-0.03em] text-white">
                  Vertex
                </span>
              </Link>

              {/* Desktop Center Floating Pill */}
              <div className="hidden xl:flex items-center relative">
                <div className="vx-nav-pill">
                  <div onMouseEnter={() => openMenuByHover("compute")}>
                    <button
                      type="button"
                      className="vx-nav-item"
                      aria-expanded={openDropdown === "compute"}
                      onClick={() => handleMenuClick("compute")}
                    >
                      Compute
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-neutral-400 transition-transform duration-200 ${openDropdown === "compute" ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>

                  <div onMouseEnter={() => openMenuByHover("apps")}>
                    <button
                      type="button"
                      className="vx-nav-item"
                      aria-expanded={openDropdown === "apps"}
                      onClick={() => handleMenuClick("apps")}
                    >
                      Apps
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-neutral-400 transition-transform duration-200 ${openDropdown === "apps" ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>

                  <div onMouseEnter={() => openMenuByHover("resources")}>
                    <button
                      type="button"
                      className="vx-nav-item"
                      aria-expanded={openDropdown === "resources"}
                      onClick={() => handleMenuClick("resources")}
                    >
                      Resources
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-neutral-400 transition-transform duration-200 ${openDropdown === "resources" ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>

                  <Link
                    href="/vertex/plans"
                    aria-current={pathname === "/vertex/plans" ? "page" : undefined}
                    className="vx-nav-item"
                    onMouseEnter={() => setOpenDropdown(null)}
                  >
                    Plans
                  </Link>

                  <Link
                    href="/vertex/resellers"
                    aria-current={pathname === "/vertex/resellers" ? "page" : undefined}
                    className="vx-nav-item"
                    onMouseEnter={() => setOpenDropdown(null)}
                  >
                    Resellers
                  </Link>
                </div>

                {/* Compute Mega-Dropdown */}
                {openDropdown === "compute" && (
                  <div className="vx-dropdown-panel grid grid-cols-[2fr_1fr] gap-4 min-w-[650px]">
                    <div className="grid grid-cols-2 gap-1 pr-4 border-r border-neutral-800">
                      {VX_NAV_COMPUTE_LEFT.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="vx-dropdown-link"
                        >
                          <NavItemGlyph title={item.title} />
                          <div>
                            <div className="text-[14px] font-medium text-white mb-0.5">
                              {item.title}
                            </div>
                            <p className="text-[12.5px] leading-snug text-neutral-400">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="flex flex-col justify-between p-1">
                      <a
                        href={VX_NAV_COMPUTE_RIGHT.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl border border-neutral-800 bg-neutral-950 p-3.5 hover:border-neutral-700 transition-colors no-underline block"
                      >
                        <div className="flex items-center justify-between text-[14px] font-medium text-white mb-1.5">
                          <span className="inline-flex items-center gap-2">
                            <Server className="w-4 h-4 text-blue-400" />
                            {VX_NAV_COMPUTE_RIGHT.title}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
                        </div>
                        <p className="text-[12.5px] leading-relaxed text-neutral-400">
                          {VX_NAV_COMPUTE_RIGHT.description}
                        </p>
                      </a>
                      <div className="mt-3 px-2 flex items-center gap-2 text-[11.5px] text-neutral-500">
                        <BrandIcon slug="amd" alt="AMD" className="w-4 h-4" />
                        <BrandIcon slug="proxmox" alt="Proxmox" className="w-4 h-4" />
                        <span>Ryzen 9 5950X · Proxmox KVM</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Apps Dropdown */}
                {openDropdown === "apps" && (
                  <div className="vx-dropdown-panel grid grid-cols-2 gap-1 min-w-[560px]">
                    {VX_NAV_APPS.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className="vx-dropdown-link"
                      >
                        <NavItemGlyph title={item.title} />
                        <div>
                          <div className="text-[14px] font-medium text-white mb-0.5">
                            {item.title}
                          </div>
                          <p className="text-[12.5px] leading-snug text-neutral-400">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {/* Resources Dropdown */}
                {openDropdown === "resources" && (
                  <div className="vx-dropdown-panel grid grid-cols-2 gap-1 min-w-[540px]">
                    {VX_NAV_RESOURCES.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className="vx-dropdown-link"
                      >
                        <NavItemGlyph title={item.title} />
                        <div>
                          <div className="text-[14px] font-medium text-white mb-0.5">
                            {item.title}
                          </div>
                          <p className="text-[12.5px] leading-snug text-neutral-400">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Desktop Right Actions */}
              <div className="hidden xl:flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search Vertex"
                  className="inline-flex items-center gap-2 h-9 px-3 rounded-full border border-neutral-800 bg-neutral-950/90 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors cursor-pointer text-[12.5px]"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span className="vx-mono text-[11px] text-neutral-500">⌘K</span>
                </button>

                <a
                  href={VERTEX_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-neutral-300 hover:text-white transition-colors px-2.5 py-2 no-underline"
                >
                  <BrandIcon slug="discord" alt="Discord" className="w-4 h-4" />
                  Discord
                </a>

                <a
                  href={VERTEX_LINKS.panel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vx-btn-primary vx-btn-primary-sm"
                >
                  Open Panel
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Mobile Hamburger */}
              <button
                type="button"
                className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-neutral-800 bg-neutral-950 text-white cursor-pointer"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </nav>
          </div>

          {/* Mobile Full-Height Drawer */}
          {mobileMenuOpen && (
            <div className="xl:hidden bg-black/95 backdrop-blur-2xl border-b border-neutral-800 px-5 pt-4 pb-8 max-h-[calc(100vh-110px)] overflow-y-auto">
              <div className="divide-y divide-neutral-800/80">
                {(
                  [
                    {
                      key: "compute" as const,
                      label: "Compute",
                      items: [...VX_NAV_COMPUTE_LEFT, VX_NAV_COMPUTE_RIGHT],
                    },
                    { key: "apps" as const, label: "Apps", items: VX_NAV_APPS },
                    {
                      key: "resources" as const,
                      label: "Resources",
                      items: VX_NAV_RESOURCES,
                    },
                  ] as const
                ).map((group) => (
                  <div key={group.key} className="py-3">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileAccordion((cur) =>
                          cur === group.key ? null : group.key,
                        )
                      }
                      className="w-full flex items-center justify-between py-2 text-[17px] font-medium text-white bg-transparent border-0 cursor-pointer"
                    >
                      {group.label}
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-400 transition-transform ${mobileAccordion === group.key ? "rotate-180" : ""}`}
                      />
                    </button>
                    {mobileAccordion === group.key && (
                      <div className="pt-2 pb-2 pl-2 space-y-2.5">
                        {group.items.map((item) =>
                          item.external ? (
                            <a
                              key={item.title}
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2.5 text-[14.5px] text-neutral-300 hover:text-white no-underline py-1"
                            >
                              {item.title}
                              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
                            </a>
                          ) : (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block text-[14.5px] text-neutral-300 hover:text-white no-underline py-1"
                            >
                              {item.title}
                            </Link>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                ))}

                <div className="py-3.5">
                  <Link
                    href="/vertex/plans"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1 text-[17px] font-medium text-white no-underline"
                  >
                    Plans
                  </Link>
                </div>
                <div className="py-3.5">
                  <Link
                    href="/vertex/resellers"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1 text-[17px] font-medium text-white no-underline"
                  >
                    Resellers
                  </Link>
                </div>
                <div className="py-3.5">
                  <a
                    href={VERTEX_LINKS.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 py-1 text-[17px] font-medium text-white no-underline"
                  >
                    <BrandIcon slug="discord" alt="Discord" className="w-5 h-5" />
                    Discord Community
                  </a>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={VERTEX_LINKS.panel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vx-btn-primary w-full justify-center"
                >
                  Open Panel
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openSalesModal("paid");
                  }}
                  className="vx-btn-secondary w-full justify-center"
                >
                  Order Dedicated IPv4
                </button>
              </div>
            </div>
          )}
        </header>

        {/* Main Content */}
        <main className="relative z-10">{children}</main>

        {/* Global Footer */}
        <footer className="vx-footer relative z-10">
          <div className="vx-container">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-10 pb-14">
              {/* Brand Col */}
              <div className="col-span-2 md:col-span-1 space-y-4">
                <Link
                  href="/vertex"
                  className="inline-flex items-center gap-2.5 text-white no-underline"
                >
                  <VertexMark className="h-6 w-6 text-white" />
                  <span className="text-[19px] font-semibold tracking-[-0.03em]">
                    Vertex
                  </span>
                </Link>
                <p className="text-[13px] text-neutral-400 leading-relaxed max-w-[230px]">
                  Bare-metal AMD Ryzen 9 5950X KVM hosting across Frankfurt, New York, and Singapore.
                </p>
                <div className="flex items-center gap-2.5 pt-1">
                  <BrandIcon slug="amd" alt="AMD" className="w-5 h-5 opacity-75" />
                  <BrandIcon slug="proxmox" alt="Proxmox" className="w-4 h-4 opacity-80" />
                  <BrandIcon slug="cloudflare" alt="Cloudflare" className="w-4 h-4 opacity-80" />
                  <BrandIcon slug="docker" alt="Docker" className="w-4 h-4 opacity-80" />
                </div>
              </div>

              {/* Compute */}
              <div>
                <h3 className="text-[13.5px] font-semibold text-white mb-4">
                  Compute
                </h3>
                <ul className="space-y-3 list-none p-0 m-0">
                  <li>
                    <Link href="/vertex/plans" className="vx-footer-link">
                      Free BOLTs VPS
                      <span className="px-1.5 py-0.5 text-[10px] font-semibold rounded bg-amber-500/15 text-amber-300 border border-amber-500/25">
                        Free
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/vertex/plans#compare" className="vx-footer-link">
                      Dedicated IPv4
                    </Link>
                  </li>
                  <li>
                    <Link href="/vertex/plans#calculator" className="vx-footer-link">
                      BOLTs Calculator
                    </Link>
                  </li>
                  <li>
                    <Link href="/vertex/status" className="vx-footer-link">
                      Live Node Status
                    </Link>
                  </li>
                </ul>
              </div>

              {/* 1-Click Apps */}
              <div>
                <h3 className="text-[13.5px] font-semibold text-white mb-4">
                  1-Click Apps
                </h3>
                <ul className="space-y-3 list-none p-0 m-0">
                  <li>
                    <Link href="/vertex/apps#pterodactyl" className="vx-footer-link">
                      Pterodactyl + Wings
                    </Link>
                  </li>
                  <li>
                    <Link href="/vertex/apps#incus-bot" className="vx-footer-link">
                      Incus + VMGuard
                    </Link>
                  </li>
                  <li>
                    <Link href="/vertex/apps#zero-ipv4-ssh" className="vx-footer-link">
                      Zero-IPv4 SSH
                    </Link>
                  </li>
                  <li>
                    <Link href="/vertex/apps#eon-ai" className="vx-footer-link">
                      Eon AI &amp; CLI
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Resources */}
              <div>
                <h3 className="text-[13.5px] font-semibold text-white mb-4">
                  Resources
                </h3>
                <ul className="space-y-3 list-none p-0 m-0">
                  <li>
                    <Link href="/vertex/guides" className="vx-footer-link">
                      Operational Guides
                    </Link>
                  </li>
                  <li>
                    <Link href="/vertex/faq" className="vx-footer-link">
                      FAQ Knowledge Base
                    </Link>
                  </li>
                  <li>
                    <Link href="/vertex/resellers" className="vx-footer-link">
                      Reseller Program
                    </Link>
                  </li>
                  <li>
                    <a
                      href={VERTEX_LINKS.panel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="vx-footer-link"
                    >
                      Vertex Panel <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  </li>
                </ul>
              </div>

              {/* Community */}
              <div>
                <h3 className="text-[13.5px] font-semibold text-white mb-4">
                  Community
                </h3>
                <ul className="space-y-3 list-none p-0 m-0">
                  <li>
                    <a
                      href={VERTEX_LINKS.discord}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="vx-footer-link"
                    >
                      <BrandIcon slug="discord" alt="Discord" className="w-3.5 h-3.5" />
                      discord.gg/freevps
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${VERTEX_LINKS.supportEmail}`}
                      className="vx-footer-link"
                    >
                      {VERTEX_LINKS.supportEmail}
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => openSalesModal("reseller")}
                      className="vx-footer-link bg-transparent border-0 p-0 cursor-pointer"
                    >
                      Partner Onboarding
                    </button>
                  </li>
                  <li>
                    <Link href="/" className="vx-footer-link">
                      Classic Site (/)
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Zero-IPv4 SSH Relay Bar with Watermelon CopyConfirmPill */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-7 border-t border-neutral-800/80">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/vertex/status"
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-neutral-800 bg-neutral-950 text-[12.5px] text-neutral-300 no-underline hover:border-neutral-700 transition-colors"
                >
                  <span
                    className={`w-2 h-2 rounded-full ${isMaintenance ? "bg-amber-400" : "bg-emerald-400"}`}
                  />
                  <span>
                    {isMaintenance
                      ? "Scheduled Maintenance"
                      : `${operationalNodes}/${totalNodes} Ryzen 9 nodes operational`}
                  </span>
                </Link>
                <span className="text-[12.5px] text-neutral-500">
                  Need 24/7 help? Ask Eon on{" "}
                  <a
                    href={VERTEX_LINKS.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-300 hover:text-white underline underline-offset-4"
                  >
                    Discord
                  </a>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[12.5px] text-neutral-500 inline-flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  Zero-IPv4 relay
                </span>
                <CopyConfirmPill value={sshCmd} />
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12.5px] text-neutral-500">
              <span>© 2026 Vertex Nodes. Cookieless marketing site.</span>
              <div className="flex items-center gap-6">
                <Link
                  href="/vertex/terms"
                  className="hover:text-neutral-200 text-neutral-500 no-underline transition-colors"
                >
                  Terms of Service
                </Link>
                <Link
                  href="/vertex/privacy"
                  className="hover:text-neutral-200 text-neutral-500 no-underline transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/vertex/status"
                  className="hover:text-neutral-200 text-neutral-500 no-underline transition-colors"
                >
                  Status
                </Link>
              </div>
            </div>
          </div>
        </footer>

        {/* Search Command Modal (Cmd/Ctrl + K) */}
        {searchOpen && (
          <div
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-start justify-center pt-[12vh] px-4"
            onClick={() => setSearchOpen(false)}
          >
            <div
              className="w-full max-w-[580px] rounded-2xl bg-neutral-950 border border-neutral-800 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-neutral-800">
                <Search className="w-4 h-4 text-neutral-400 shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search plans, Pterodactyl, VMGuard, BOLTs, resellers..."
                  className="w-full bg-transparent text-white text-[14.5px] outline-none placeholder:text-neutral-500"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="vx-mono text-[11px] text-neutral-400 hover:text-white px-2 py-1 rounded-md border border-neutral-800 bg-neutral-900 cursor-pointer"
                >
                  ESC
                </button>
              </div>
              <div className="max-h-[360px] overflow-y-auto p-2 space-y-1">
                {filteredSearch.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-neutral-900 text-white no-underline transition-colors"
                  >
                    <span className="text-[14px] font-medium">{item.title}</span>
                    <span className="text-[11.5px] text-neutral-400 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded-md">
                      {item.category}
                    </span>
                  </Link>
                ))}
                {filteredSearch.length === 0 && (
                  <div className="py-8 text-center text-[13.5px] text-neutral-500">
                    No matching pages for &ldquo;{searchQuery}&rdquo;.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Upgraded Paid IPv4 / Reseller Crypto Ticket Modal (Real Coin SVGs + Liquid Metal CTA) */}
        {salesOpen && (
          <div
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSalesOpen(false)}
          >
            <div
              className="w-full max-w-[540px] rounded-2xl bg-neutral-950 border border-neutral-800 p-6 md:p-7 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-neutral-800 bg-neutral-900 text-[12px] font-medium text-neutral-300 mb-3">
                    <BrandIcon slug="discord" alt="Discord" className="w-3.5 h-3.5" />
                    {salesTopic === "reseller"
                      ? "Reseller Onboarding"
                      : "Crypto Dedicated IPv4"}
                  </div>
                  <h3 className="text-[22px] font-semibold text-white tracking-[-0.02em]">
                    {salesTopic === "reseller"
                      ? "Apply for the Vertex Reseller Program"
                      : "Order Paid Dedicated IPv4 KVM"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSalesOpen(false)}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-full border border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[14px] text-neutral-400 leading-relaxed mb-5">
                {salesTopic === "reseller"
                  ? "Choose Zero Cost ($0 upfront, up to 30% markup) or Own Inventory (100% revenue, unlimited pricing) via our Discord partner team. Instant NOWPayments & Maxelpay settlement."
                  : PAID_VPS_CONFIG.quoteNotice}
              </p>

              {/* Official Full-Color Crypto Selector */}
              <div className="rounded-xl border border-neutral-800 bg-black/60 p-4 mb-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-medium text-neutral-400">
                    Select preferred crypto settlement
                  </span>
                  <span className="vx-mono text-[11px] text-emerald-400">
                    NOWPayments · Maxelpay
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {CRYPTO_CURRENCIES.map((coin) => {
                    const active = selectedCoin === coin.id;
                    return (
                      <button
                        key={coin.id}
                        type="button"
                        onClick={() => setSelectedCoin(coin.id)}
                        className={`flex flex-col items-center gap-1.5 py-2.5 px-1.5 rounded-xl border transition-colors cursor-pointer ${
                          active
                            ? "bg-neutral-900 border-blue-500/70 text-white"
                            : "bg-neutral-950 border-neutral-800/80 text-neutral-400 hover:border-neutral-700 hover:text-white"
                        }`}
                      >
                        <BrandIcon slug={coin.slug} alt={coin.name} className="w-6 h-6" />
                        <span className="vx-mono text-[11px] font-medium">
                          {coin.symbol}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 pt-3 border-t border-neutral-800/80 grid grid-cols-2 gap-2.5 text-[12px] text-neutral-300">
                  <div className="inline-flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>Dedicated Public IPv4</span>
                  </div>
                  <div className="inline-flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Zero 72h activity checks</span>
                  </div>
                  <div className="inline-flex items-center gap-2">
                    <Cpu className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                    <span>Ryzen 9 5950X · NVMe</span>
                  </div>
                  <div className="inline-flex items-center gap-2">
                    <BrandIcon slug="windows" alt="Windows" className="w-3.5 h-3.5" />
                    <span>Linux &amp; Windows ISOs</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={VERTEX_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vx-btn-primary py-2.5 px-5 text-[14px]"
                >
                  <BrandIcon
                    slug="discord"
                    alt="Discord"
                    className="w-4 h-4 brightness-0 invert"
                  />
                  Open Discord Ticket
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={VERTEX_LINKS.panel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vx-btn-secondary py-2.5 text-[14px]"
                >
                  Open Panel
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </VertexV2ModalContext.Provider>
  );
}
