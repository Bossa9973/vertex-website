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
  usePrefersReducedMotion,
  type BrandSlug,
} from "./VertexWebGLPrimitives";
import { VERTEX_V2_CONFIG, resolveNodeIsoCode } from "./vertex-v2-config";
import {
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
  const wrapClass =
    "w-8 h-8 rounded-[2px] bg-[#060607] border border-[rgba(255,255,255,0.08)] flex items-center justify-center shrink-0 mt-0.5 text-[#E4E4E7]";

  if (title.includes("Pterodactyl")) {
    return (
      <span className={wrapClass}>
        <BrandIcon slug="pterodactyl" alt="Pterodactyl" monochrome className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("Incus")) {
    return (
      <span className={wrapClass}>
        <ShieldCheck className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("Zero-IPv4")) {
    return (
      <span className={wrapClass}>
        <Terminal className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("Eon")) {
    return (
      <span className={wrapClass}>
        <Bot className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("BOLTs Tiers")) {
    return (
      <span className={wrapClass}>
        <Zap className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("Dedicated IPv4")) {
    return (
      <span className={wrapClass}>
        <Globe className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("Calculator")) {
    return (
      <span className={wrapClass}>
        <Calculator className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("Status")) {
    return (
      <span className={wrapClass}>
        <Activity className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("FAQ")) {
    return (
      <span className={wrapClass}>
        <HelpCircle className="w-4 h-4" />
      </span>
    );
  }
  if (title.includes("Terms")) {
    return (
      <span className={wrapClass}>
        <ShieldCheck className="w-4 h-4" />
      </span>
    );
  }
  return (
    <span className={wrapClass}>
      <BookOpen className="w-4 h-4" />
    </span>
  );
}

export function VertexV2Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data, source } = useVertexCatalog();
  const prefersReducedMotion = usePrefersReducedMotion();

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

  const nodes =
    data.nodes.length > 0 ? data.nodes : VERTEX_V2_CONFIG.fallbackNodes;
  const operationalNodes = nodes.filter(
    (n) => n.status === "operational",
  ).length;
  const totalNodes = nodes.length;
  const isMaintenance =
    Boolean(data.meta.maintenance) || data.meta.status === "maintenance";
  const nodeCodesSummary = nodes.map((n) => resolveNodeIsoCode(n)).join(", ");

  const announcements = VERTEX_V2_CONFIG.announcements;

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % announcements.length);
    }, 8000);
    return () => window.clearInterval(id);
  }, [announcements.length, prefersReducedMotion]);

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
  const currentAnnouncement = announcements[announcementIdx] ?? announcements[0];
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
        <VertexPanelBackdrop />

        {/* Sticky Full-Width Header + Monochrome 28px Ticker */}
        <header
          className="vx-header"
          onMouseLeave={() => setOpenDropdown(null)}
        >
          <Link href={currentAnnouncement.href} className="vx-announcement">
            <span className="vx-status-dot" aria-hidden="true" />
            <span className="sm:hidden">{announcements[0].mobileText}</span>
            <span className="hidden sm:inline">{currentAnnouncement.text}</span>
            <ArrowRight className="w-3 h-3 shrink-0 text-[#71717A]" />
          </Link>

          <div className="vx-navbar-wrap">
            <nav className="vx-navbar" aria-label="Vertex navigation">
              {/* Brand */}
              <Link
                href="/vertex"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-2.5 shrink-0 text-[#F4F4F5] no-underline hover:opacity-85 transition-opacity"
                aria-label="Vertex Nodes Home"
              >
                <VertexMark className="h-5 w-5 text-[#F4F4F5]" />
                <span className="text-[16px] font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                  Vertex
                </span>
                <span className="vx-mono text-[10px] tracking-[0.12em] uppercase text-[#71717A] hidden sm:inline">
                  KVM
                </span>
              </Link>

              {/* Desktop Flat Navigation Strip */}
              <div className="hidden xl:flex items-center relative">
                <div className="vx-nav-strip">
                  <div onMouseEnter={() => openMenuByHover("compute")}>
                    <button
                      type="button"
                      className="vx-nav-item"
                      aria-expanded={openDropdown === "compute"}
                      onClick={() => handleMenuClick("compute")}
                    >
                      Compute
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#71717A] transition-transform duration-150 ${openDropdown === "compute" ? "rotate-180" : ""}`}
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
                        className={`w-3.5 h-3.5 text-[#71717A] transition-transform duration-150 ${openDropdown === "apps" ? "rotate-180" : ""}`}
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
                        className={`w-3.5 h-3.5 text-[#71717A] transition-transform duration-150 ${openDropdown === "resources" ? "rotate-180" : ""}`}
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

                {/* Compute Dropdown */}
                {openDropdown === "compute" && (
                  <div className="vx-dropdown-panel grid grid-cols-[2fr_1fr] gap-4 min-w-[650px]">
                    <div className="grid grid-cols-2 gap-1 pr-4 border-r border-[rgba(255,255,255,0.08)]">
                      {VX_NAV_COMPUTE_LEFT.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="vx-dropdown-link"
                        >
                          <NavItemGlyph title={item.title} />
                          <div>
                            <div className="text-[13.5px] font-medium text-[#F4F4F5] mb-0.5">
                              {item.title}
                            </div>
                            <p className="text-[12px] leading-snug text-[#A1A1AA]">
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
                        className="rounded-[4px] border border-[rgba(255,255,255,0.08)] bg-[#060607] p-3.5 hover:border-[rgba(255,255,255,0.2)] transition-colors no-underline block"
                      >
                        <div className="flex items-center justify-between text-[13.5px] font-medium text-[#F4F4F5] mb-1.5">
                          <span className="inline-flex items-center gap-2">
                            <Server className="w-4 h-4 text-[#E4E4E7]" />
                            {VX_NAV_COMPUTE_RIGHT.title}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#71717A]" />
                        </div>
                        <p className="text-[12px] leading-relaxed text-[#A1A1AA]">
                          {VX_NAV_COMPUTE_RIGHT.description}
                        </p>
                      </a>
                      <div className="mt-3 px-1 flex items-center gap-2 vx-mono text-[11px] text-[#71717A]">
                        <BrandIcon slug="amd" alt="AMD" className="w-3.5 h-3.5" />
                        <span>RYZEN 9 5950X · PROXMOX KVM</span>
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
                          <div className="text-[13.5px] font-medium text-[#F4F4F5] mb-0.5">
                            {item.title}
                          </div>
                          <p className="text-[12px] leading-snug text-[#A1A1AA]">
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
                          <div className="text-[13.5px] font-medium text-[#F4F4F5] mb-0.5">
                            {item.title}
                          </div>
                          <p className="text-[12px] leading-snug text-[#A1A1AA]">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Desktop Right Actions (Sharp 4px Controls) */}
              <div className="hidden xl:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search Vertex"
                  className="inline-flex items-center gap-2 h-8 px-2.5 rounded-[4px] border border-[rgba(255,255,255,0.12)] bg-[#0B0B0D] text-[#A1A1AA] hover:text-[#F4F4F5] hover:border-[rgba(255,255,255,0.22)] transition-colors cursor-pointer text-[12px]"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span className="vx-mono text-[10.5px] text-[#71717A]">⌘K</span>
                </button>

                <a
                  href={VERTEX_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[4px] border border-[rgba(255,255,255,0.12)] bg-[#0B0B0D] text-[12.5px] font-medium text-[#E4E4E7] hover:text-[#F4F4F5] hover:border-[rgba(255,255,255,0.22)] transition-colors no-underline"
                >
                  Discord
                </a>

                <a
                  href={VERTEX_LINKS.panel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary h-8 px-3.5 text-[12.5px] py-0"
                >
                  Open Panel
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Mobile Hamburger */}
              <button
                type="button"
                className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-[rgba(255,255,255,0.12)] bg-[#0B0B0D] text-[#F4F4F5] cursor-pointer"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </nav>
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="xl:hidden bg-[#060607] border-b border-[rgba(255,255,255,0.08)] px-5 pt-4 pb-8 max-h-[calc(100vh-88px)] overflow-y-auto">
              <div className="divide-y divide-[rgba(255,255,255,0.08)]">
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
                      className="w-full flex items-center justify-between py-2 text-[15px] font-medium text-[#F4F4F5] bg-transparent border-0 cursor-pointer"
                    >
                      {group.label}
                      <ChevronDown
                        className={`w-4 h-4 text-[#71717A] transition-transform ${mobileAccordion === group.key ? "rotate-180" : ""}`}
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
                              className="flex items-center gap-2 text-[14px] text-[#A1A1AA] hover:text-[#F4F4F5] no-underline py-1"
                            >
                              {item.title}
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#71717A]" />
                            </a>
                          ) : (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block text-[14px] text-[#A1A1AA] hover:text-[#F4F4F5] no-underline py-1"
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
                    className="block py-1 text-[15px] font-medium text-[#F4F4F5] no-underline"
                  >
                    Plans
                  </Link>
                </div>
                <div className="py-3.5">
                  <Link
                    href="/vertex/resellers"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1 text-[15px] font-medium text-[#F4F4F5] no-underline"
                  >
                    Resellers
                  </Link>
                </div>
                <div className="py-3.5">
                  <a
                    href={VERTEX_LINKS.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 py-1 text-[15px] font-medium text-[#F4F4F5] no-underline"
                  >
                    Discord Community
                  </a>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={VERTEX_LINKS.panel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center"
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
                  className="btn-secondary w-full justify-center"
                >
                  Order Dedicated IPv4
                </button>
              </div>
            </div>
          )}
        </header>

        {/* Main Content Locked to 1200px Structural Spine */}
        <main className="relative z-10 vx-spine">{children}</main>

        {/* Global Footer Locked to 1200px Structural Spine */}
        <footer className="vx-footer relative z-10">
          <div className="vx-spine px-5 md:px-8 pt-14 pb-8">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-10 pb-12">
              <div className="col-span-2 md:col-span-1 space-y-4">
                <Link
                  href="/vertex"
                  className="inline-flex items-center gap-2 text-[#F4F4F5] no-underline"
                >
                  <VertexMark className="h-5 w-5 text-[#F4F4F5]" />
                  <span className="text-[17px] font-semibold tracking-[-0.02em]">
                    Vertex
                  </span>
                </Link>
                <p className="text-[13px] text-[#A1A1AA] leading-relaxed max-w-[230px]">
                  Bare-metal AMD Ryzen 9 5950X KVM hosting across {nodeCodesSummary}.
                </p>
                <div className="vx-mono text-[11px] uppercase tracking-[0.1em] text-[#71717A]">
                  PROXMOX VE · KVM · DDR4 ECC
                </div>
              </div>

              <div>
                <h3 className="vx-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A] font-medium mb-4">
                  Compute
                </h3>
                <ul className="space-y-2.5 list-none p-0 m-0">
                  <li>
                    <Link href="/vertex/plans" className="vx-footer-link">
                      Free BOLTs VPS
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

              <div>
                <h3 className="vx-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A] font-medium mb-4">
                  1-Click Apps
                </h3>
                <ul className="space-y-2.5 list-none p-0 m-0">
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

              <div>
                <h3 className="vx-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A] font-medium mb-4">
                  Resources
                </h3>
                <ul className="space-y-2.5 list-none p-0 m-0">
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

              <div>
                <h3 className="vx-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A] font-medium mb-4">
                  Community
                </h3>
                <ul className="space-y-2.5 list-none p-0 m-0">
                  <li>
                    <a
                      href={VERTEX_LINKS.discord}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="vx-footer-link"
                    >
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

            {/* Zero-IPv4 SSH Relay & Telemetry Status Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-6 border-t border-[rgba(255,255,255,0.08)]">
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/vertex/status"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[2px] border border-[rgba(255,255,255,0.12)] bg-[#0B0B0D] vx-mono text-[11.5px] text-[#E4E4E7] no-underline hover:border-[rgba(255,255,255,0.24)] transition-colors"
                >
                  {source === "live" && !isMaintenance && (
                    <span className="vx-status-dot" aria-hidden="true" />
                  )}
                  <span>
                    {isMaintenance
                      ? "MAINTENANCE"
                      : source === "live"
                        ? `${operationalNodes}/${totalNodes} NODES ONLINE`
                        : "FALLBACK SNAPSHOT"}
                  </span>
                </Link>
                <span className="text-[13px] text-[#A1A1AA]">
                  24/7 engineering support via{" "}
                  <a
                    href={VERTEX_LINKS.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E4E4E7] hover:text-white underline underline-offset-4"
                  >
                    Discord
                  </a>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="vx-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A] inline-flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  SSH RELAY
                </span>
                <CopyConfirmPill value={sshCmd} />
              </div>
            </div>

            <div className="pt-6 border-t border-[rgba(255,255,255,0.08)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12.5px] text-[#A1A1AA]">
              <span>© 2026 Vertex Nodes.</span>
              <div className="flex items-center gap-6">
                <Link
                  href="/vertex/terms"
                  className="hover:text-[#F4F4F5] text-[#A1A1AA] no-underline transition-colors"
                >
                  Terms of Service
                </Link>
                <Link
                  href="/vertex/privacy"
                  className="hover:text-[#F4F4F5] text-[#A1A1AA] no-underline transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/vertex/status"
                  className="hover:text-[#F4F4F5] text-[#A1A1AA] no-underline transition-colors"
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
            role="dialog"
            aria-modal="true"
            aria-label="Search Vertex"
            className="fixed inset-0 z-[100] bg-black/85 flex items-start justify-center pt-[12vh] px-4"
            onClick={() => setSearchOpen(false)}
          >
            <div
              className="w-full max-w-[580px] rounded-[4px] bg-[#0B0B0D] border border-[rgba(255,255,255,0.16)] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 px-4 py-3 border-b border-[rgba(255,255,255,0.08)]">
                <Search className="w-4 h-4 text-[#71717A] shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search plans, Pterodactyl, VMGuard, BOLTs, resellers..."
                  className="w-full bg-transparent text-[#F4F4F5] text-[14px] outline-none placeholder:text-[#71717A]"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="vx-mono text-[11px] text-[#A1A1AA] hover:text-[#F4F4F5] px-2 py-1 rounded-[2px] border border-[rgba(255,255,255,0.12)] bg-[#111114] cursor-pointer"
                >
                  ESC
                </button>
              </div>
              <div className="max-h-[360px] overflow-y-auto p-1.5 space-y-0.5">
                {filteredSearch.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between px-3 py-2.5 rounded-[2px] hover:bg-[#111114] text-[#F4F4F5] no-underline transition-colors"
                  >
                    <span className="text-[13.5px] font-medium">{item.title}</span>
                    <span className="vx-mono text-[10.5px] uppercase tracking-[0.08em] text-[#A1A1AA] bg-[#060607] border border-[rgba(255,255,255,0.08)] px-2 py-0.5 rounded-[2px]">
                      {item.category}
                    </span>
                  </Link>
                ))}
                {filteredSearch.length === 0 && (
                  <div className="py-8 text-center text-[13px] text-[#71717A]">
                    No matching routes for &ldquo;{searchQuery}&rdquo;.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Paid IPv4 / Reseller Crypto Ticket Modal */}
        {salesOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Vertex Crypto Sales Inquiry"
            className="fixed inset-0 z-[100] bg-black/85 flex items-center justify-center p-4"
            onClick={() => setSalesOpen(false)}
          >
            <div
              className="w-full max-w-[540px] rounded-[4px] bg-[#0B0B0D] border border-[rgba(255,255,255,0.16)] p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <span className="eyebrow-tag">
                    {salesTopic === "reseller"
                      ? "RESELLER ONBOARDING"
                      : "DEDICATED IPV4 · CRYPTO"}
                  </span>
                  <h3 className="text-[20px] font-semibold text-[#F4F4F5] tracking-[-0.02em]">
                    {salesTopic === "reseller"
                      ? "Apply for the Vertex Reseller Program"
                      : "Order Paid Dedicated IPv4 KVM"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSalesOpen(false)}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-[4px] border border-[rgba(255,255,255,0.12)] bg-[#111114] text-[#A1A1AA] hover:text-[#F4F4F5] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[14px] text-[#A1A1AA] leading-relaxed mb-5">
                {salesTopic === "reseller"
                  ? "Choose Zero Cost ($0 upfront, up to 30% markup) or Own Inventory (100% revenue, unlimited pricing) via our Discord partner team. Instant NOWPayments & Maxelpay settlement."
                  : PAID_VPS_CONFIG.quoteNotice}
              </p>

              <div className="rounded-[2px] border border-[rgba(255,255,255,0.08)] bg-[#060607] p-4 mb-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="vx-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                    CRYPTO SETTLEMENT RAIL
                  </span>
                  <span className="vx-mono text-[11px] text-[#E4E4E7]">
                    NOWPayments · Maxelpay
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-[1px] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.08)]">
                  {CRYPTO_CURRENCIES.map((coin) => {
                    const active = selectedCoin === coin.id;
                    return (
                      <button
                        key={coin.id}
                        type="button"
                        onClick={() => setSelectedCoin(coin.id)}
                        className={`flex flex-col items-center gap-1.5 py-2.5 px-1.5 transition-colors cursor-pointer border-0 ${
                          active
                            ? "bg-[#111114] text-[#F4F4F5]"
                            : "bg-[#0B0B0D] text-[#A1A1AA] hover:text-[#F4F4F5]"
                        }`}
                      >
                        <BrandIcon slug={coin.slug} alt={coin.name} monochrome className="w-5 h-5" />
                        <span className="vx-mono text-[11px] font-medium">
                          {coin.symbol}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 pt-3 border-t border-[rgba(255,255,255,0.08)] grid grid-cols-2 gap-2 text-[12px] text-[#E4E4E7]">
                  <div>Dedicated Public IPv4</div>
                  <div>Zero 72h activity checks</div>
                  <div>Ryzen 9 5950X · NVMe</div>
                  <div>Linux &amp; Windows ISOs</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={VERTEX_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-[13.5px]"
                >
                  Open Discord Ticket
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={VERTEX_LINKS.panel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-[13.5px]"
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
