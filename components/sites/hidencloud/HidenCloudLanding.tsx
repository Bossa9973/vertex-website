/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  HC_BRANDS,
  HC_FAQS,
  HC_GAMES,
  HC_LANGUAGES,
  HC_ORIGIN,
  HC_PLANS,
  HC_POPULAR_LINKS,
  HC_SERVICE_TABS,
  type HcPlan,
} from "./hidencloud-data";

type BillingPeriod = "weekly" | "monthly" | "quarterly" | "semiannual" | "annually";

const PERIODS: readonly {
  id: BillingPeriod;
  label: string;
  abbr: string;
  discount: number;
  discountBadge?: string;
  months: number;
}[] = [
  { id: "weekly", label: "Weekly", abbr: "WEEK", discount: 0, months: 1 / 4.345 },
  { id: "monthly", label: "Monthly", abbr: "MO", discount: 0, months: 1 },
  { id: "quarterly", label: "Quarterly", abbr: "QUA", discount: 0.05, discountBadge: "-5%", months: 3 },
  { id: "semiannual", label: "Semi-Annual", abbr: "S.YEAR", discount: 0.1, discountBadge: "-10%", months: 6 },
  { id: "annually", label: "Annual", abbr: "YEAR", discount: 0.15, discountBadge: "-15%", months: 12 },
];

function formatPrice(plan: HcPlan, period: BillingPeriod) {
  const cfg = PERIODS.find((p) => p.id === period) ?? PERIODS[1];
  let amount = plan.monthly;
  if (period === "weekly") {
    amount = plan.weekly;
  } else if (period !== "monthly") {
    amount = plan.monthly * cfg.months * (1 - cfg.discount);
  }
  const euros = Math.floor(amount);
  const cents = String(Math.round((amount - euros) * 100)).padStart(2, "0");
  return { euros, cents, abbr: cfg.abbr };
}

const GENERAL_INFO_ITEMS = [
  { label: "Network: 10Gbps", icon: "globe" },
  { label: "Unlimited Bandwidth", icon: "infinity" },
  { label: "Inc. Subdomain", icon: "plus" },
  { label: "Unlimited Players", icon: "users" },
  { label: "DDoS Protection", icon: "shield" },
  { label: "Online 24/7", icon: "clock" },
  { label: "AI Assistant", icon: "bot" },
] as const;

function GeneralIcon({ kind }: { kind: (typeof GENERAL_INFO_ITEMS)[number]["icon"] }) {
  switch (kind) {
    case "globe":
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case "infinity":
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8Z" />
        </svg>
      );
    case "plus":
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
    case "users":
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "shield":
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "clock":
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "bot":
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="8" width="16" height="11" rx="3" />
          <path d="M12 4v4M9 13h.01M15 13h.01M9 16h6" />
        </svg>
      );
  }
}

export function HidenCloudLanding() {
  const [langOpen, setLangOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [period, setPeriod] = useState<BillingPeriod>("monthly");
  const [showMoreSpecs, setShowMoreSpecs] = useState(false);
  const [mobilePlanIdx, setMobilePlanIdx] = useState(1);
  const [activeGameSlug, setActiveGameSlug] = useState(HC_GAMES[0]?.slug ?? "minecraft-java");
  const [gameSearch, setGameSearch] = useState("");
  const [mobileGameOverlayOpen, setMobileGameOverlayOpen] = useState(false);
  const [trailerPlaying, setTrailerPlaying] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  const langRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangOpen(false);
        setMobileMenuOpen(false);
        setMobileGameOverlayOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    const locked = mobileMenuOpen || mobileGameOverlayOpen;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen, mobileGameOverlayOpen]);

  const activeGame = useMemo(
    () => HC_GAMES.find((g) => g.slug === activeGameSlug) ?? HC_GAMES[0],
    [activeGameSlug],
  );

  const filteredGames = useMemo(() => {
    const q = gameSearch.trim().toLowerCase();
    return HC_GAMES.filter((g) => {
      if (g.slug === activeGame?.slug) return false;
      if (!q) return true;
      return g.title.toLowerCase().includes(q) || g.label.toLowerCase().includes(q);
    });
  }, [gameSearch, activeGame?.slug]);

  const activePeriodIdx = PERIODS.findIndex((p) => p.id === period);

  const handlePlayTrailer = () => {
    setTrailerPlaying(true);
    window.setTimeout(() => {
      videoRef.current?.play().catch(() => {});
    }, 50);
  };

  const renderPlanCard = (plan: HcPlan, mode: "desktop" | "mobile") => {
    const price = formatPrice(plan, period);
    const isFeatured = Boolean(plan.featured);
    const isLeft = plan.id === "lite";
    const isRight = plan.id === "performance";

    const articleClass =
      mode === "mobile"
        ? `hc-plan-card text-sm hc-rounded-custom hc-border-glass ${
            isFeatured ? "hc-bg-glass-2 hc-plan-card-featured" : "hc-bg-glass"
          } flex flex-col mt-8`
        : `flex-1 flex flex-col hc-shadow-3xl hc-border-glass ${
            isFeatured
              ? "hc-bg-glass-2 hc-rounded-custom hc-plan-card-featured z-10"
              : `hc-bg-glass hc-rounded-custom hc-plan-card my-10 ${
                  isLeft ? "rounded-tr-none rounded-br-none" : ""
                } ${isRight ? "rounded-tl-none rounded-bl-none border-l-0" : ""}`
          }`;

    const bodyClass =
      mode === "mobile"
        ? "hc-bg-glass hc-border-t-glass hc-rounded-custom p-7 flex-1 flex flex-col"
        : `hc-bg-glass flex-1 hc-border-t-glass hc-rounded-custom p-10 flex flex-col ${
            isLeft ? "rounded-tr-none rounded-br-none" : ""
          } ${isRight ? "rounded-tl-none rounded-bl-none" : ""}`;

    return (
      <article key={plan.id} className={articleClass}>
        <div className="flex flex-col gap-6 items-center -translate-y-7 px-5">
          <div className="w-20 h-20 flex items-center justify-center rounded-full hc-bg-glass-dark hc-border-glass">
            <img src={plan.icon} width={38} height={38} alt={`${plan.name} icon`} />
          </div>
          <span className="hc-text-primary px-7 uppercase py-1 hc-border-primary rounded-full inline-block text-sm font-semibold tracking-wide">
            {plan.name}
          </span>
          <h2 className="text-6xl font-extrabold relative inline-flex items-baseline leading-none text-white">
            <span>€{price.euros}</span>
            <span className="text-sm font-bold">.{price.cents}</span>
            <span className="absolute -top-1 left-full ml-1 text-lg font-normal text-white/90 whitespace-nowrap">
              /{price.abbr}
            </span>
          </h2>
          <h3 className="text-xl text-white/95 font-medium text-center">{plan.subtitle}</h3>
        </div>

        <div className={bodyClass}>
          <ul className="flex flex-col gap-5 text-sm">
            {plan.baseSpecs.map((spec, idx) => (
              <li key={`${plan.id}-b-${idx}`} className="flex items-center gap-4">
                <div className="hc-border-glass w-10 h-10 shrink-0 flex items-center justify-center rounded-sm">
                  <img src={spec.icon} width={21} height={21} alt={spec.label} />
                </div>
                <span className="flex-1 text-white/85">
                  {spec.label}: <b className="text-white font-bold">{spec.value}</b>
                </span>
              </li>
            ))}
          </ul>

          {showMoreSpecs && (
            <ul className="flex flex-col mt-5 gap-5 text-sm">
              {plan.moreSpecs.map((spec, idx) => (
                <li key={`${plan.id}-m-${idx}`} className="flex items-center gap-4">
                  <div className="hc-border-glass w-10 h-10 shrink-0 flex items-center justify-center rounded-sm">
                    <img src={spec.icon} width={21} height={21} alt={spec.label} />
                  </div>
                  <span className="flex-1 text-white/85">
                    {spec.label}: <b className="text-white font-bold">{spec.value}</b>
                  </span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto pt-6 flex flex-col gap-4">
            <a
              href="https://dash.hidencloud.com/store"
              target="_blank"
              rel="noopener noreferrer"
              className={
                isFeatured
                  ? "hc-btn-primary-2 w-full px-10 py-4 text-center uppercase text-sm tracking-wide"
                  : "hc-btn-primary w-full px-10 py-4 text-center uppercase text-sm tracking-wide"
              }
            >
              Set up
            </a>

            {isFeatured && mode === "desktop" && (
              <button
                type="button"
                onClick={() => setShowMoreSpecs((v) => !v)}
                className="flex items-center justify-center gap-2 text-sm text-white/85 hover:text-white cursor-pointer pt-2 transition-colors"
              >
                <span>{showMoreSpecs ? "Show less comparisons" : "Show more comparisons"}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className={`transition-transform duration-300 ${showMoreSpecs ? "rotate-180" : ""}`}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="hc-root">
      <div className="hc-container relative">
        {/* ── 1. Navbar ─────────────────────────────────────────────────── */}
        <nav
          className="flex justify-between items-center mx-auto md:py-7 pt-6 pb-4 relative z-40"
          aria-label="Main navigation"
        >
          <div className="flex flex-1 gap-14 items-center">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="hc-mobile-only items-center justify-center w-12 h-12 hc-rounded-custom hc-bg-glass hc-border-glass cursor-pointer"
                aria-label="Open menu"
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              </button>

              <Link href="/hidencloud" className="flex items-center gap-4" aria-label="HidenCloud homepage">
                <img src="/sites/hidencloud/images/logo.webp" className="w-[70px] hidden md:block" alt="HidenCloud Logo" />
                <img src="/sites/hidencloud/images/logo.webp" className="w-[44px] block md:hidden" alt="HidenCloud Logo" />
                <span className="text-xl font-bold uppercase tracking-wide hidden md:inline-block text-white">
                  HidenCloud
                </span>
              </Link>
            </div>

            <ul className="hc-desktop-only flex items-center gap-9 text-[15px]" role="menubar">
              <li>
                <Link href="/hidencloud" className="text-white font-medium">
                  Services
                </Link>
              </li>
              <li>
                <a
                  href="https://docs.hidencloud.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/55 hover:text-white transition-colors duration-300"
                >
                  Docs
                </a>
              </li>
              <li>
                <a
                  href={`${HC_ORIGIN}/contact-us`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/55 hover:text-white transition-colors duration-300"
                >
                  Support
                </a>
              </li>
              <li>
                <a
                  href="https://status.hidencloud.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/55 hover:text-white transition-colors duration-300"
                >
                  Status
                </a>
              </li>
              <li>
                <a
                  href={`${HC_ORIGIN}/cloudy-ai`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/55 hover:text-white transition-colors duration-300"
                >
                  Cloudy AI
                </a>
              </li>
              <li>
                <a
                  href={`${HC_ORIGIN}/partners`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/55 hover:text-white transition-colors duration-300"
                >
                  Partners
                </a>
              </li>
            </ul>
          </div>

          <div className="flex items-center gap-4">
            <div ref={langRef} className="relative z-50">
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={langOpen}
                className="flex items-center gap-2.5 px-4 py-2.5 hc-rounded-custom hc-bg-glass hc-border-glass cursor-pointer text-sm font-medium text-white"
              >
                <img src="/sites/hidencloud/flags/us.svg" width={20} height={15} alt="EN flag" className="rounded-[2px]" />
                <span className="hidden sm:inline">EN</span>
                <svg
                  width="15"
                  height="15"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  className={`transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {langOpen && (
                <ul
                  role="listbox"
                  className="absolute right-0 mt-2 w-40 rounded-2xl bg-[#0d0d1a] hc-border-glass shadow-2xl overflow-hidden py-1"
                >
                  {HC_LANGUAGES.map((lang) => (
                    <li key={lang.code}>
                      {lang.code === "EN" ? (
                        <button
                          type="button"
                          onClick={() => setLangOpen(false)}
                          className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-white bg-white/10 cursor-pointer"
                        >
                          <img src={lang.flag} width={18} height={13} alt={`${lang.name} flag`} />
                          <span>{lang.name}</span>
                        </button>
                      ) : (
                        <a
                          href={lang.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                        >
                          <img src={lang.flag} width={18} height={13} alt={`${lang.name} flag`} />
                          <span>{lang.name}</span>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <a
              href="https://dash.hidencloud.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hc-btn-primary px-6 py-3 text-sm"
            >
              My Account
            </a>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
            className="fixed inset-0 z-[9999] bg-[#07070c]/95 backdrop-blur-xl flex flex-col p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <img src="/sites/hidencloud/images/logo.webp" width={42} height={36} alt="HidenCloud" />
                <span className="text-lg font-bold uppercase">HidenCloud</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 rounded-full hc-bg-glass hc-border-glass flex items-center justify-center text-white text-2xl cursor-pointer"
              >
                ×
              </button>
            </div>
            <div className="mt-6 flex flex-col gap-1">
              <p className="text-xs uppercase tracking-widest text-white/45 mb-2">Services</p>
              {HC_SERVICE_TABS.map((tab) => (
                <a
                  key={tab.label}
                  href={tab.href}
                  target={tab.href.startsWith("http") ? "_blank" : undefined}
                  rel={tab.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 text-center text-base text-white border-b border-white/10 hover:bg-white/10 transition"
                >
                  {tab.label}
                </a>
              ))}
              <a href="https://docs.hidencloud.com/" target="_blank" rel="noopener noreferrer" className="block py-3 text-center text-white/80 border-b border-white/10">Docs</a>
              <a href={`${HC_ORIGIN}/contact-us`} target="_blank" rel="noopener noreferrer" className="block py-3 text-center text-white/80 border-b border-white/10">Support</a>
              <a href="https://status.hidencloud.com/" target="_blank" rel="noopener noreferrer" className="block py-3 text-center text-white/80 border-b border-white/10">Status</a>
              <a href={`${HC_ORIGIN}/cloudy-ai`} target="_blank" rel="noopener noreferrer" className="block py-3 text-center text-white/80 border-b border-white/10">Cloudy AI</a>
              <a href={`${HC_ORIGIN}/partners`} target="_blank" rel="noopener noreferrer" className="block py-3 text-center text-white/80 border-b border-white/10">Partners</a>
            </div>
          </div>
        )}

        {/* ── 2. Hero Bento Cutout (Desktop) ────────────────────────────── */}
        <div id="services-header" className="relative hc-desktop-only mt-1">
          <div className="hc-wrapper">
            <div className="hc-shape-background hc-shape-bg1" style={{ transform: "translateY(-17px) scaleY(1.3)" }} />
            <div className="hc-shape-stroke" style={{ zIndex: 1, transform: "translateY(-17px) scaleY(1.3)" }}>
              <svg viewBox="0 0 1262.91 683.5" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="m748.47,429.49h409c24.76,0,44.84,16.67,44.84,37.23v137.12c0,20.56-20.07,37.23-44.84,37.23h-409c-24.76,0-44.84-16.67-44.84-37.23v-137.12c0-20.56,20.07-37.23,44.84-37.23Z"
                  fill="none"
                  stroke="var(--hc-border-glass)"
                  strokeWidth="1"
                />
              </svg>
            </div>
            <div className="hc-shape-background hc-shape-bg2 hc-shape-blur" />
            <div className="hc-shape-stroke" style={{ zIndex: 3 }}>
              <svg viewBox="0 0 1262.91 683.5" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M115.8,579.5H45.3c-24.8,0-44.8-18.8-44.8-42c0,0,0-495,0-495c0-23.2,20.1-42,44.8-42h305.3c16.4,0,31.5,8.4,39.4,21.9l19.4,33.3c7.9,13.5,23,21.9,39.4,21.9h769c24.8,0,44.8,18.8,44.8,42v330.5c0,23.2-20.1,42-44.8,42H686.1c-24.8,0-44.8,18.8-44.8,42v3.3c0,23.2-20.1,42-44.8,42H466.9H115.8z"
                  fill="none"
                  stroke="var(--hc-border-glass)"
                  strokeWidth="1"
                />
              </svg>
            </div>

            <div className="hc-shape-content">
              {/* Top Service Tabs Row */}
              <div className="absolute top-[1.5%] left-[34%] right-[1.5%] z-20 flex items-center">
                <ul className="flex flex-wrap gap-2 text-[13px]" role="menubar">
                  {HC_SERVICE_TABS.map((tab) => {
                    const active = "active" in tab && tab.active;
                    return (
                      <li key={tab.label}>
                        <a
                          href={tab.href}
                          target={tab.href.startsWith("http") ? "_blank" : undefined}
                          rel={tab.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className={`hc-nav-item ${active ? "active" : ""}`}
                        >
                          {"prefixPrimary" in tab ? (
                            <>
                              <span className="hc-text-primary font-semibold">{tab.prefixPrimary}</span>
                              {tab.suffix}
                            </>
                          ) : "highlightGreen" in tab ? (
                            <span className="text-green-300 font-medium">{tab.label}</span>
                          ) : (
                            tab.label
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Left Hero Copy */}
              <div className="absolute top-[6%] left-[5.5%] w-[46%] z-10 flex flex-col">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/75 mb-7">
                  GAME SERVER
                </p>
                <h1 className="text-[48px] leading-[1.15] font-bold tracking-tight text-white">
                  Powerful <br />
                  <span className="hc-text-primary">Game</span> server hosting <br />
                  For all.
                </h1>
                <p className="mt-5 text-[15px] leading-relaxed text-white/60 max-w-md">
                  Play without limits. Deploy powerful game servers in seconds with unbeatable stability and low latency. Now with Cloudy AI, your intelligent assistant.
                </p>
                <div className="mt-7">
                  <a href="#hc-plans" className="hc-btn-primary px-7 py-3.5 text-sm">
                    Check our offers
                  </a>
                </div>
              </div>

              {/* Right Hero Artwork */}
              <div className="absolute top-[11%] right-[4%] w-[45%] h-[58%] flex items-center justify-center pointer-events-none z-10">
                <img
                  src="/sites/hidencloud/banners/game-server.png"
                  alt="Game Server Hosting Banner"
                  className="max-h-full w-auto object-contain drop-shadow-2xl"
                />
              </div>

              {/* Bottom-Right Cutout Mini Card */}
              <div className="absolute left-[56.5%] top-[69.5%] w-[36%] h-[24%] z-20 flex items-center justify-between px-6">
                <div>
                  <h2 className="text-[20px] font-bold leading-snug text-white">
                    Accelerate your <br />
                    game server <br />
                    developement.
                  </h2>
                  <p className="text-xs text-white/55 mt-2">Our servers are here for you 24/7</p>
                </div>
                <a
                  href="#hc-plans"
                  aria-label="Scroll to offers"
                  className="w-11 h-11 rounded-full hc-border-glass hc-bg-glass-dark flex items-center justify-center text-white hover:scale-105 transition-transform shrink-0"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>
              </div>

              {/* Bottom-Left Brands Marquee */}
              <div className="absolute left-[3%] bottom-[2%] w-[48%] overflow-hidden py-3 opacity-55">
                <div className="hc-brands-track">
                  {[...HC_BRANDS, ...HC_BRANDS].map((b, i) => (
                    <img
                      key={`${b.name}-${i}`}
                      src={b.src}
                      alt={b.name}
                      className="h-8 w-auto object-contain grayscale brightness-200 opacity-80"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── 2b. Hero Card (Mobile) ────────────────────────────────────── */}
        <div className="hc-mobile-block mt-3">
          <div className="flex gap-2 overflow-x-auto pb-3 mb-3">
            {HC_SERVICE_TABS.slice(0, 6).map((tab) => (
              <a
                key={tab.label}
                href={tab.href}
                target={tab.href.startsWith("http") ? "_blank" : undefined}
                rel={tab.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`hc-nav-item text-xs ${"active" in tab && tab.active ? "active" : ""}`}
              >
                {tab.label}
              </a>
            ))}
          </div>

          <div className="hc-bg-glass hc-border-glass hc-rounded-custom p-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/65 mb-3">GAME SERVER</p>
            <h1 className="text-3xl font-bold leading-tight text-white">
              Powerful <span className="hc-text-primary">Game</span> server hosting For all.
            </h1>
            <p className="mt-3 text-sm text-white/60 leading-relaxed">
              Play without limits. Deploy powerful game servers in seconds with unbeatable stability and low latency. Now with Cloudy AI, your intelligent assistant.
            </p>
            <img
              src="/sites/hidencloud/banners/game-server.png"
              alt="Game Server Hosting"
              className="mx-auto my-5 max-h-48 w-auto object-contain"
            />
            <a href="#hc-plans" className="hc-btn-primary w-full py-3.5 text-sm">
              Check our offers
            </a>
          </div>
        </div>

        {/* ── 3. Trust Indicators + Price Banner ───────────────────────── */}
        <section className="md:mt-10 mt-6" aria-label="Trust indicators">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
            {[
              { icon: "✓", value: "99.9%", label: "Uptime Guaranteed" },
              { icon: "⚡", value: "24/7", label: "Expert Support" },
              { icon: "🛡", value: "DDoS", label: "Protection Included" },
              { icon: "🚀", value: "<60s", label: "Instant Setup" },
              { icon: "🤖", value: "Cloudy", label: "AI Assistant Included" },
            ].map((item) => (
              <div
                key={item.label}
                className="hc-bg-glass hc-border-glass hc-rounded-custom p-4 text-center transition-all duration-300 hover:border-[#9aa4ff]/60"
              >
                <span className="hc-text-primary text-2xl mb-1 block">{item.icon}</span>
                <span className="text-xl font-bold text-white block">{item.value}</span>
                <span className="text-xs text-white/60">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-gradient-to-r from-[#7163db]/20 to-transparent border border-[#9aa4ff]/30 hc-rounded-custom p-4 md:p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-center md:text-left">
                <span className="text-white/60 text-sm">Starting from</span>
                <div className="flex items-baseline justify-center md:justify-start gap-1">
                  <span className="text-4xl md:text-5xl font-bold text-white">€1.99</span>
                  <span className="text-white/60">/MO</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <span className="text-white/60 text-sm hidden md:inline">Use code</span>
                <span className="bg-[#7163db]/30 hc-text-primary font-mono font-bold px-4 py-2 rounded-lg text-lg">
                  CLOUDY10
                </span>
                <span className="text-white/60 text-sm">for 10% off</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. Flexible Pricing ──────────────────────────────────────── */}
        <section id="hc-plans" className="relative pt-20 md:pt-28" aria-label="Plans">
          <h2 className="hc-heading-grad text-center mb-10 md:mb-14 text-2xl md:text-4xl font-bold leading-tight">
            Flexible pricing
            <br />
            For teams of all sizes
          </h2>

          {/* Mobile Period Selector */}
          <div className="md:hidden mb-8 flex items-center justify-between gap-2">
            <button
              type="button"
              aria-label="Previous billing period"
              onClick={() => setPeriod(PERIODS[Math.max(0, activePeriodIdx - 1)].id)}
              className="hc-bg-glass hc-border-glass hc-rounded-custom px-4 py-2 text-white cursor-pointer"
            >
              ←
            </button>
            <div className="hc-plan-btn active hc-bg-primary hc-rounded-custom px-6 py-2.5 text-sm font-bold text-white">
              {PERIODS[activePeriodIdx]?.label} {PERIODS[activePeriodIdx]?.discountBadge ?? ""}
            </div>
            <button
              type="button"
              aria-label="Next billing period"
              onClick={() => setPeriod(PERIODS[Math.min(PERIODS.length - 1, activePeriodIdx + 1)].id)}
              className="hc-bg-glass hc-border-glass hc-rounded-custom px-4 py-2 text-white cursor-pointer"
            >
              →
            </button>
          </div>

          {/* Desktop Period Switcher */}
          <div className="hidden md:flex justify-center gap-2.5 mb-20">
            {PERIODS.map((p) => {
              const active = period === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPeriod(p.id)}
                  className={`hc-plan-btn hc-rounded-custom px-5 py-3 text-sm font-bold cursor-pointer transition-all ${
                    active
                      ? "active hc-bg-primary text-white"
                      : "hc-bg-glass hc-border-glass text-white/90 hover:border-[#9aa4ff]/50"
                  }`}
                >
                  {p.label}
                  {p.discountBadge && (
                    <span className="hc-text-primary ml-1.5">{p.discountBadge}</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Desktop 3-Column Connected Row */}
          <div className="hidden md:flex items-stretch mb-12">
            {HC_PLANS.map((plan) => renderPlanCard(plan, "desktop"))}
          </div>

          {/* Mobile Single-Card Carousel */}
          <div className="md:hidden mb-10">
            {renderPlanCard(HC_PLANS[mobilePlanIdx] ?? HC_PLANS[1], "mobile")}
            <div className="flex justify-center gap-4 mt-5">
              <button
                type="button"
                aria-label="Previous Plan"
                onClick={() => setMobilePlanIdx((i) => (i === 0 ? HC_PLANS.length - 1 : i - 1))}
                className="hc-bg-glass hc-border-glass hc-rounded-custom px-5 py-2.5 text-white cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next Plan"
                onClick={() => setMobilePlanIdx((i) => (i + 1) % HC_PLANS.length)}
                className="hc-bg-glass hc-border-glass hc-rounded-custom px-5 py-2.5 text-white cursor-pointer"
              >
                →
              </button>
            </div>
          </div>

          <p className="text-center text-white/50 text-sm">Prices do not include VAT</p>
        </section>

        {/* ── 5. 40+ Famous Games Selector ─────────────────────────────── */}
        <section className="pt-20 md:pt-28" aria-labelledby="game-selector-title">
          <h2 id="game-selector-title" className="text-center mb-10 md:mb-14 text-2xl md:text-4xl font-bold leading-tight">
            Supports more
            <br />
            Than <span className="hc-text-primary">40+</span> famous games
          </h2>

          {/* Desktop Split View */}
          <div className="hidden md:flex gap-10 h-[520px]">
            <nav
              className="bg-black flex flex-col hc-border-glass hc-rounded-custom w-[42%] min-w-[440px] h-full overflow-hidden"
              aria-label="Game list navigation"
            >
              <div className="p-4 border-b border-white/15">
                <div className="relative">
                  <input
                    type="text"
                    value={gameSearch}
                    onChange={(e) => setGameSearch(e.target.value)}
                    placeholder="Type your game name"
                    aria-label="Search supported games"
                    className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-4 py-3 pr-10 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#9aa4ff]"
                  />
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/55 pointer-events-none"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                  </svg>
                </div>
              </div>

              {activeGame && (
                <div className="hc-bg-primary flex items-center justify-between px-5 py-3 text-sm font-semibold text-white">
                  <div className="flex items-center gap-4 px-2 py-1">
                    <img src={activeGame.image} alt={`${activeGame.title} logo`} className="w-7 h-7 object-contain" />
                    <span>{activeGame.title}</span>
                  </div>
                  {activeGame.label && (
                    <span className="bg-white px-3.5 py-1.5 rounded-xl">
                      <span className="hc-text-primary font-bold text-xs">{activeGame.label}</span>
                    </span>
                  )}
                </div>
              )}

              <ul className="flex-1 overflow-y-auto hc-scroll divide-y divide-white/[0.06]">
                {filteredGames.map((game) => (
                  <li key={game.slug}>
                    <button
                      type="button"
                      onClick={() => setActiveGameSlug(game.slug)}
                      className="flex w-full items-center justify-between px-5 py-3 hover:bg-white/10 transition-colors cursor-pointer text-left text-sm"
                    >
                      <div className="flex items-center gap-4 px-2 py-1">
                        <img src={game.image} alt={`${game.title} logo`} className="w-7 h-7 object-contain" />
                        <span className="text-white/90">{game.title}</span>
                      </div>
                      {game.label && (
                        <span className="px-3 py-1 hc-text-primary font-bold text-xs">{game.label}</span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="p-3.5 text-center text-xs text-white/60 border-t border-white/10">
                Can&apos;t find your game?{" "}
                <a
                  href={`${HC_ORIGIN}/contact-us`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-semibold underline hover:text-[#9aa4ff]"
                >
                  Contact US
                </a>
              </div>
            </nav>

            <div className="flex-1 h-full hc-bg-glass hc-border-glass hc-rounded-custom p-10 flex flex-col justify-start">
              {activeGame && (
                <>
                  <div className="flex items-center gap-4 mb-6">
                    <img src={activeGame.image} alt={`${activeGame.title} logo`} className="w-10 h-10 object-contain" />
                    <h3 className="text-2xl font-bold text-white">{activeGame.title}</h3>
                  </div>
                  <div
                    className="hc-bold-white text-white/65 text-base leading-relaxed space-y-2"
                    dangerouslySetInnerHTML={{ __html: activeGame.contentHtml }}
                  />
                </>
              )}
            </div>
          </div>

          {/* Mobile Game Picker */}
          <div className="md:hidden">
            {activeGame && (
              <>
                <button
                  type="button"
                  onClick={() => setMobileGameOverlayOpen(true)}
                  className="w-full flex items-center justify-between px-5 py-4 hc-bg-primary hc-rounded-custom text-white font-semibold cursor-pointer mb-4"
                >
                  <span className="flex items-center gap-3">
                    <img src={activeGame.image} alt={activeGame.title} className="w-7 h-7 object-contain" />
                    <span>{activeGame.title}</span>
                  </span>
                  <span className="text-xs uppercase tracking-wider bg-black/25 px-3 py-1 rounded-lg">Change</span>
                </button>

                <div className="hc-bg-glass hc-border-glass hc-rounded-custom p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <img src={activeGame.image} alt={activeGame.title} className="w-8 h-8 object-contain" />
                    <h3 className="text-xl font-bold text-white">{activeGame.title}</h3>
                  </div>
                  <div
                    className="hc-bold-white text-white/65 text-sm leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: activeGame.contentHtml }}
                  />
                </div>
              </>
            )}

            {mobileGameOverlayOpen && (
              <div className="fixed inset-0 z-[9999] bg-black/95 flex flex-col p-5">
                <div className="flex items-center justify-between pb-4 border-b border-white/15">
                  <span className="font-bold text-lg">Choose a Game</span>
                  <button
                    type="button"
                    onClick={() => setMobileGameOverlayOpen(false)}
                    className="text-3xl leading-none text-white cursor-pointer"
                    aria-label="Close games picker"
                  >
                    ×
                  </button>
                </div>
                <div className="mt-4 overflow-y-auto flex-1 space-y-2 pb-10">
                  {HC_GAMES.map((game) => (
                    <button
                      key={game.slug}
                      type="button"
                      onClick={() => {
                        setActiveGameSlug(game.slug);
                        setMobileGameOverlayOpen(false);
                      }}
                      className={`hc-game-mobile-btn w-full flex items-center justify-between px-4 py-3 rounded-xl text-left cursor-pointer ${
                        game.slug === activeGame?.slug
                          ? "active hc-bg-primary text-white"
                          : "hc-bg-glass text-white/85"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <img src={game.image} alt={game.title} className="w-6 h-6 object-contain" />
                        <span>{game.title}</span>
                      </span>
                      {game.label && <span className="hc-text-primary text-xs font-bold">{game.label}</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ── 6. Extra Features ────────────────────────────────────────── */}
        <section className="md:mt-24 mt-14" aria-label="Extra Features">
          <h2 className="text-center md:text-4xl text-2xl font-bold mb-4 text-white">Extra Features</h2>
          <p className="md:text-lg text-sm text-white/50 text-center md:mb-14 mb-8">
            Discover additional options available for your service.
          </p>
          <div className="flex flex-col md:flex-row gap-7 md:gap-10 mb-10 items-stretch justify-center">
            <div className="flex-1 max-w-md md:ms-auto">
              <div className="hc-bg-glass hc-border-glass hc-rounded-custom p-10 flex flex-col items-center text-center hc-shadow-3xl h-full">
                <h3 className="text-lg font-bold mb-3 text-white">IP Addresses</h3>
                <p className="text-white/55 text-base">
                  1 IPv4 and 1 IPv6 included.
                  <br />
                  Additional IPs available for purchase.
                </p>
              </div>
            </div>
            <div className="flex-1 max-w-md md:me-auto">
              <div className="hc-bg-glass hc-border-glass hc-rounded-custom p-10 flex flex-col items-center justify-center text-center hc-shadow-3xl h-full">
                <h3 className="text-lg font-bold mb-3 text-white">Dedicated Port</h3>
                <p className="text-white/55 text-base">Buy a dedicated IP for your hosting.</p>
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <a
              href="https://docs.hidencloud.com/game-server-paid-plan/extras"
              target="_blank"
              rel="noopener noreferrer"
              className="hc-btn-primary px-10 py-4 uppercase text-sm tracking-wide"
            >
              Extra features
            </a>
          </div>
        </section>

        {/* ── 7. Supports All Popular Games & Softwares ────────────────── */}
        <section className="md:mt-28 mt-14" aria-label="General Informations">
          <h2 className="text-center md:text-4xl text-2xl font-bold mb-14 tracking-wide">
            Supports all <span className="hc-text-primary">popular</span>
            <br />
            Games &amp; Softwares
          </h2>
          <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-7 md:gap-10 max-w-5xl mx-auto">
            {GENERAL_INFO_ITEMS.map((item) => (
              <div key={item.label} className="flex items-center gap-5">
                <span className="inline-flex items-center justify-center w-14 h-14 shrink-0 hc-bg-glass-dark hc-border-glass rounded-full text-white">
                  <GeneralIcon kind={item.icon} />
                </span>
                <span className="font-bold text-white/90 text-lg uppercase tracking-wide">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── 8. Trailer / Brand Statement ─────────────────────────────── */}
        <section className="relative md:mt-32 mt-16 md:mb-32 mb-16" aria-label="HidenCloud Trailer">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14">
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="w-full max-w-[560px] aspect-video relative hc-rounded-custom hc-border-glass hc-shadow-3xl overflow-hidden bg-[#111]">
                {!trailerPlaying ? (
                  <button
                    type="button"
                    onClick={handlePlayTrailer}
                    aria-label="Play HidenCloud trailer video"
                    className="group relative w-full h-full flex items-center justify-center cursor-pointer"
                  >
                    <img
                      src="/sites/hidencloud/images/logo.webp"
                      alt="HidenCloud Trailer Thumbnail"
                      className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-80"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                      <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                        <circle cx="40" cy="40" r="40" fill="rgba(0,0,0,0.45)" />
                        <polygon points="32,24 60,40 32,56" fill="#ffffff" />
                      </svg>
                    </span>
                  </button>
                ) : (
                  <video
                    ref={videoRef}
                    controls
                    playsInline
                    poster="/sites/hidencloud/images/logo.webp"
                    className="w-full h-full object-cover"
                  >
                    <source src="/sites/hidencloud/videos/trailer.mp4" type="video/mp4" />
                  </video>
                )}
              </div>
            </div>

            <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
              <h2 className="hc-heading-grad md:text-4xl text-2xl font-bold mb-6 leading-tight">
                HidenCloud - Where power meets security
              </h2>
              <p className="md:text-lg text-sm text-white/55 mb-9 max-w-xl leading-relaxed">
                Join HidenCloud today for robust, secure, and scalable hosting solutions. Perfect for maximizing your online business presence effortlessly and reliably.
              </p>
              <a
                href="https://dash.hidencloud.com/dashboard"
                target="_blank"
                rel="noopener noreferrer"
                className="hc-btn-primary px-10 py-4 uppercase text-base font-bold"
              >
                Sign Up
              </a>
            </div>
          </div>
        </section>

        {/* ── 9. Frequently Asked Questions ────────────────────────────── */}
        <section className="relative md:mt-28 mt-16 md:mb-28 mb-16" aria-label="Frequently Asked Questions">
          <h2 className="hc-heading-grad text-center md:text-4xl text-2xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-center text-white/50 text-sm md:text-base mb-12">
            Find answers to common questions about game server hosting
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            {HC_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.question}
                  className="hc-bg-glass hc-border-glass hc-rounded-custom overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-white cursor-pointer"
                  >
                    <span className="text-[15px] leading-snug">{item.question}</span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className={`shrink-0 text-white/70 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-white/65 border-t border-white/10 pt-4">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ── 10. Closing Panel Showcase ───────────────────────────────── */}
        <section className="md:px-16 pt-8" aria-labelledby="hc-footer-main-title">
          <h2
            id="hc-footer-main-title"
            className="text-center mb-5 md:mb-8 md:text-4xl text-2xl font-bold leading-tight text-white"
          >
            Reliable. Versatile. Scalable.
            <br />
            Host it all. <span className="hc-text-primary">With Us</span>.
          </h2>
          <p className="md:text-lg text-sm text-white/55 text-center md:mb-14 mb-8">
            Deploy and manage game servers effortlessly with
            <br />
            our powerful, easy-to-use panel.
          </p>
          <figure className="relative hc-border-glass border-b-0 hc-rounded-custom rounded-bl-none rounded-br-none overflow-hidden">
            <img
              src="/sites/hidencloud/images/panel.png"
              className="relative z-[4] w-full block"
              alt="Screenshot of HidenCloud server management panel"
            />
            <div
              className="absolute inset-0 z-[5] pointer-events-none"
              style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 20%, #07070c 100%)" }}
            />
          </figure>
        </section>
      </div>

      {/* ── 11. Site Footer ────────────────────────────────────────────── */}
      <footer className="relative hc-bg-glass hc-border-t-glass py-14" aria-label="Site Footer">
        <div className="hc-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <Link href="/hidencloud" className="flex items-center gap-4 mb-3">
                <img src="/sites/hidencloud/images/logo.webp" width={55} height={45} alt="HidenCloud Logo" loading="lazy" />
                <span className="text-xl font-bold uppercase text-white">HidenCloud</span>
              </Link>
              <p className="text-white/50 text-sm italic mb-4">Where the Power Meets Security</p>
              <ul className="mt-5 flex flex-col gap-3 text-sm">
                <li>
                  <a href="tel:+34930414115" className="flex items-center gap-4 text-white/85 hover:text-white">
                    <span className="flex w-11 h-11 hc-bg-glass-dark hc-border-glass hc-rounded-custom items-center justify-center shrink-0">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    +34 930 41 41 15
                  </a>
                </li>
                <li>
                  <a href="mailto:info@hidencloud.com" className="flex items-center gap-4 text-white/85 hover:text-white">
                    <span className="flex w-11 h-11 hc-bg-glass-dark hc-border-glass hc-rounded-custom items-center justify-center shrink-0">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3 7 9 6 9-6" />
                      </svg>
                    </span>
                    info@hidencloud.com
                  </a>
                </li>
                <li className="mt-2 md:pr-12">
                  <div className="grid grid-cols-2 gap-3">
                    <a href="https://youtube.com/@hiden_cloud" target="_blank" rel="noopener noreferrer" className="bg-red-900/20 hover:bg-red-500/20 transition inline-flex items-center gap-2.5 px-4 hc-rounded-custom py-2 text-xs font-medium">
                      <img className="h-4 w-4 object-contain" src="/sites/hidencloud/socials/youtube.png" alt="Youtube" loading="lazy" />
                      Youtube
                    </a>
                    <a href="https://instagram.com/hiden_cloud" target="_blank" rel="noopener noreferrer" className="bg-purple-900/20 hover:bg-purple-500/20 transition inline-flex items-center gap-2.5 px-4 hc-rounded-custom py-2 text-xs font-medium">
                      <img className="h-4 w-4 object-contain" src="/sites/hidencloud/socials/instagram.png" alt="Instagram" loading="lazy" />
                      Instagram
                    </a>
                    <a href="https://twitter.com/hiden_cloud" target="_blank" rel="noopener noreferrer" className="bg-blue-900/20 hover:bg-blue-500/20 transition inline-flex items-center gap-2.5 px-4 hc-rounded-custom py-2 text-xs font-medium">
                      <img className="h-4 w-4 object-contain rounded-sm" src="/sites/hidencloud/socials/x.jpg" alt="Twitter" loading="lazy" />
                      Twitter
                    </a>
                    <a href="https://tiktok.com/@hiden_cloud" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-white/20 transition inline-flex items-center gap-2.5 px-4 hc-rounded-custom py-2 text-xs font-medium">
                      <img className="h-4 w-4 object-contain" src="/sites/hidencloud/socials/tiktok.png" alt="TikTok" loading="lazy" />
                      TikTok
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <nav className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-10 mt-2" aria-label="Footer navigation">
              <div>
                <h3 className="font-bold text-base mb-4 text-white">Our Services</h3>
                <ul className="flex flex-col gap-2.5 text-sm">
                  {HC_SERVICE_TABS.slice(0, 7).map((tab) => (
                    <li key={tab.label}>
                      <a
                        href={tab.href}
                        target={tab.href.startsWith("http") ? "_blank" : undefined}
                        rel={tab.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-white/55 hover:text-white transition-colors"
                      >
                        {tab.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-base mb-4 text-white">Company</h3>
                <ul className="flex flex-col gap-2.5 text-sm">
                  <li><a href={`${HC_ORIGIN}/about`} target="_blank" rel="noopener noreferrer" className="text-white/55 hover:text-white transition-colors">About Us</a></li>
                  <li><a href={`${HC_ORIGIN}/news`} target="_blank" rel="noopener noreferrer" className="text-white/55 hover:text-white transition-colors">News</a></li>
                  <li><a href={`${HC_ORIGIN}/partners`} target="_blank" rel="noopener noreferrer" className="text-white/55 hover:text-white transition-colors">Partnership</a></li>
                  <li><a href={`${HC_ORIGIN}/enterprise`} target="_blank" rel="noopener noreferrer" className="text-white/55 hover:text-white transition-colors">HidenEnterprises</a></li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-base mb-4 text-white">Support</h3>
                <ul className="flex flex-col gap-2.5 text-sm">
                  <li><a href={`${HC_ORIGIN}/contact-us`} target="_blank" rel="noopener noreferrer" className="text-white/55 hover:text-white transition-colors">Contact Us</a></li>
                  <li><a href={`${HC_ORIGIN}/contact-us`} target="_blank" rel="noopener noreferrer" className="text-white/55 hover:text-white transition-colors">Support Center</a></li>
                  <li><a href="https://status.hidencloud.com/" target="_blank" rel="noopener noreferrer" className="text-white/55 hover:text-white transition-colors">System Status</a></li>
                  <li><a href="https://docs.hidencloud.com/" target="_blank" rel="noopener noreferrer" className="text-white/55 hover:text-white transition-colors">Documentation</a></li>
                  <li><a href="#hc-plans" className="text-white/55 hover:text-white transition-colors">FAQs</a></li>
                </ul>
              </div>
            </nav>
          </div>

          <nav className="mt-10 pt-8 border-t border-white/10" aria-label="Popular hosting">
            <h3 className="font-bold text-sm mb-3 text-white">Popular hosting</h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
              {HC_POPULAR_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/50 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col md:flex-row text-sm justify-between mt-10 pt-6 border-t border-white/10 items-center gap-4 text-white/60">
            <p>© 2026 HidenCloud™. All rights reserved.</p>
            <nav aria-label="Legal">
              <ul className="flex flex-wrap gap-6 items-center">
                <li><a href={`${HC_ORIGIN}/terms-of-service`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Terms Of Service</a></li>
                <li><a href={`${HC_ORIGIN}/privacy-policy`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href={`${HC_ORIGIN}/cookies-policy`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Cookies Policy</a></li>
                <li><a href={`${HC_ORIGIN}/security`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
