"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { RunpodLottie } from "./RunpodLottie";
import {
  CASE_STUDIES,
  ENTERPRISE_PILLARS,
  HOMEPAGE_FAQS,
  LIFECYCLE_TABS,
  NAV_COMPANY,
  NAV_PRODUCT_LEFT,
  NAV_PRODUCT_RIGHT,
  NAV_RESOURCES,
  NAV_USE_CASES,
  PLATFORM_BENEFITS,
  RUNPOD_ANNOUNCEMENTS,
  RUNPOD_ORIGIN,
  SEARCH_DIRECTORY,
  SERVERLESS_FEATURES,
  TIMELINE_STEPS,
  WHATS_NEW_POSTS,
  type CaseStudyItem,
} from "./runpod-data";

type DropdownKey = "product" | "use-cases" | "resources" | "company" | null;

function ArrowRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M13.75 6.75L19.25 12L13.75 17.25M19 12H4.75"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowLeft({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10.25 6.75L4.75 12L10.25 17.25M5 12H19.25"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ExternalArrow() {
  return (
    <svg
      className="w-3.5 h-3.5 opacity-60"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 11L11 5M11 5H6.5M11 5V9.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RunpodCubeMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M35.8728 7.75982C38.4318 6.28695 41.5682 6.28695 44.1272 7.75982L66.3132 20.5164C67.7078 21.281 68.6523 22.0539 69.2545 22.9404C69.8517 23.8197 70.1356 24.8455 70.1429 26.1595C70.147 26.9143 69.6823 27.6123 68.9736 28.0202L50.7951 38.4278C46.8596 40.6927 44.4347 44.8765 44.4347 49.4049V61.158C44.4347 62.9483 45.8915 64.3964 47.6846 64.3964C49.4777 64.3964 50.9345 62.9483 50.9345 61.158V49.4049C50.9345 47.1915 52.1197 45.1451 54.0455 44.0366L66.2399 37.0728C67.9376 36.0958 70.0549 37.3178 70.0549 39.263V52.483C70.0549 55.1471 68.6278 57.6097 66.3096 58.9426L44.1272 71.6972C43.0503 72.3163 42.1064 72.8122 41.0733 72.9769C40.0593 73.1386 38.92 72.9856 37.4585 72.2164C36.7575 71.8474 36.3522 71.0708 36.3522 70.226V49.9132L18.14 39.46C16.22 38.35 15.04 36.3 15.04 34.09V28.75L35.8728 7.75982Z"
        fill="none"
      />
      {/* Crisp Runpod Hex Cube */}
      <path
        d="M40 9L67 24.5V55.5L40 71L13 55.5V24.5L40 9Z"
        stroke="white"
        strokeWidth="5.2"
        strokeLinejoin="round"
      />
      <path
        d="M40 9V38.5M40 38.5L65 25M40 38.5L15 25"
        stroke="white"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 38.5V69.5"
        stroke="white"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <circle cx="40" cy="38.5" r="4.5" fill="white" />
    </svg>
  );
}

function BenefitIcon({ id }: { id: "uptime" | "orchestration" | "logs" }) {
  if (id === "uptime") {
    return (
      <svg className="w-6 h-6 text-[#bbb6fd]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2.5L4.5 5.8V11.4C4.5 16.4 7.7 20.6 12 22C16.3 20.6 19.5 16.4 19.5 11.4V5.8L12 2.5Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 12.2L11 14.2L15.2 9.8"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (id === "orchestration") {
    return (
      <svg className="w-6 h-6 text-[#bbb6fd]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="3.5" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M8.5 9.5H13.5C14.6 9.5 15.5 10.4 15.5 11.5C15.5 12.6 14.6 13.5 13.5 13.5H10.5C9.4 13.5 8.5 14.4 8.5 15.5H15.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg className="w-6 h-6 text-[#bbb6fd]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M18 8A6 6 0 0 0 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.73 21A2 2 0 0 1 10.27 21"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RunpodLanding() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [pastHero, setPastHero] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>(null);
  const [announcementIndex, setAnnouncementIndex] = useState(0);

  // Section 2 Auto-Tabs (6s cycle)
  const [activeTab, setActiveTab] = useState(0);
  const [tabCycleKey, setTabCycleKey] = useState(0);

  // Section 3 Timeline Carousel + sequential lavender progress fill
  const [timelineOffset, setTimelineOffset] = useState(0);
  const [timelineProgress, setTimelineProgress] = useState(1); // 0..4 continuous slot progress

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SLOT_DUR = 3500; // 10500ms / 3 visible slides = 3500ms per slot (matches source)
    const TOTAL_DUR = TIMELINE_STEPS.length * SLOT_DUR;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      if (prefersReduced) {
        setTimelineProgress(TIMELINE_STEPS.length);
        return;
      }
      const elapsed = now - start;
      const clamped = Math.min(elapsed, TOTAL_DUR);
      setTimelineProgress(clamped / SLOT_DUR);
      if (elapsed < TOTAL_DUR) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Section 5 Case Study Carousel
  const [caseIndex, setCaseIndex] = useState(0);

  // Section 8 FAQ Accordion
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Modals (Search, Demo/Contact, Video)
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [activeVideo, setActiveVideo] = useState<CaseStudyItem | null>(null);

  // Footer Newsletter
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  // Responsive hero Lottie mounting (avoids Lottie SVG getBBox NaN on display:none)
  const [isDesktopViewport, setIsDesktopViewport] = useState<boolean | null>(
    null,
  );
  const hoverOpenedRef = useRef<{ key: DropdownKey; at: number }>({
    key: null,
    at: 0,
  });

  // Header blur past hero + viewport media query
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const syncViewport = () => setIsDesktopViewport(mq.matches);
    syncViewport();
    mq.addEventListener("change", syncViewport);

    const onScroll = () => {
      const hero = heroRef.current;
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      setPastHero(rect.bottom <= 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      mq.removeEventListener("change", syncViewport);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Subtle announcement banner rotation
  useEffect(() => {
    const id = window.setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % RUNPOD_ANNOUNCEMENTS.length);
    }, 8000);
    return () => window.clearInterval(id);
  }, []);

  // Auto-tabs 6000ms loop matching source config
  useEffect(() => {
    const id = window.setTimeout(() => {
      setActiveTab((prev) => (prev + 1) % LIFECYCLE_TABS.length);
      setTabCycleKey((k) => k + 1);
    }, 6000);
    return () => window.clearTimeout(id);
  }, [activeTab, tabCycleKey]);

  // Escape closes modals / dropdowns / mobile nav
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setSearchOpen(false);
        setDemoModalOpen(false);
        setActiveVideo(null);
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

  const currentAnnouncement = RUNPOD_ANNOUNCEMENTS[announcementIndex];

  const handleSelectTab = (idx: number) => {
    setActiveTab(idx);
    setTabCycleKey((k) => k + 1);
  };

  const prevCase = () =>
    setCaseIndex((i) => (i - 1 + CASE_STUDIES.length) % CASE_STUDIES.length);
  const nextCase = () =>
    setCaseIndex((i) => (i + 1) % CASE_STUDIES.length);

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

  const visibleCases = [
    CASE_STUDIES[caseIndex],
    CASE_STUDIES[(caseIndex + 1) % CASE_STUDIES.length],
    CASE_STUDIES[(caseIndex + 2) % CASE_STUDIES.length],
  ];

  const filteredSearch = SEARCH_DIRECTORY.filter(
    (item) =>
      !searchQuery.trim() ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="rp-root">
      {/* ── Sticky Header & Announcement Bar ─────────────────────────────── */}
      <header
        className={`rp-header ${pastHero ? "is-past-hero" : ""} ${mobileMenuOpen ? "is-menu-open" : ""}`}
        onMouseLeave={() => setOpenDropdown(null)}
      >
        {/* Top Announcement Banner */}
        <a
          href={currentAnnouncement.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rp-announcement"
        >
          <span className="truncate">{currentAnnouncement.text}</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-85" />
        </a>

        {/* Main Navbar */}
        <nav className="rp-navbar" aria-label="Main navigation">
          {/* Brand Logo */}
          <Link
            href="/runpod"
            className="inline-flex items-center shrink-0 focus-visible:outline-none"
            aria-label="Runpod Home"
          >
            <img
              src="/sites/runpod/logos/runpod-logo-white.svg"
              alt="Runpod"
              className="h-7 w-auto"
            />
          </Link>

          {/* Desktop Center Pill */}
          <div className="hidden xl:flex items-center relative">
            <div className="rp-nav-pill">
              {/* Product */}
              <div
                className="relative"
                onMouseEnter={() => openMenuByHover("product")}
              >
                <button
                  type="button"
                  className="rp-nav-item"
                  aria-expanded={openDropdown === "product"}
                  onClick={() => handleMenuClick("product")}
                >
                  Product <ChevronDown open={openDropdown === "product"} />
                </button>
              </div>

              {/* Use Cases */}
              <div
                className="relative"
                onMouseEnter={() => openMenuByHover("use-cases")}
              >
                <button
                  type="button"
                  className="rp-nav-item"
                  aria-expanded={openDropdown === "use-cases"}
                  onClick={() => handleMenuClick("use-cases")}
                >
                  Use Cases <ChevronDown open={openDropdown === "use-cases"} />
                </button>
              </div>

              {/* Resources */}
              <div
                className="relative"
                onMouseEnter={() => openMenuByHover("resources")}
              >
                <button
                  type="button"
                  className="rp-nav-item"
                  aria-expanded={openDropdown === "resources"}
                  onClick={() => handleMenuClick("resources")}
                >
                  Resources <ChevronDown open={openDropdown === "resources"} />
                </button>
              </div>

              {/* Company */}
              <div
                className="relative"
                onMouseEnter={() => openMenuByHover("company")}
              >
                <button
                  type="button"
                  className="rp-nav-item"
                  aria-expanded={openDropdown === "company"}
                  onClick={() => handleMenuClick("company")}
                >
                  Company <ChevronDown open={openDropdown === "company"} />
                </button>
              </div>

              <a
                href={`${RUNPOD_ORIGIN}/pricing`}
                target="_blank"
                rel="noopener noreferrer"
                className="rp-nav-item"
                onMouseEnter={() => setOpenDropdown(null)}
              >
                Pricing
              </a>
              <a
                href={`${RUNPOD_ORIGIN}/enterprise`}
                target="_blank"
                rel="noopener noreferrer"
                className="rp-nav-item"
                onMouseEnter={() => setOpenDropdown(null)}
              >
                Enterprise
              </a>
            </div>

            {/* Active Dropdown Panel */}
            {openDropdown === "product" && (
              <div className="rp-dropdown-panel grid grid-cols-[2fr_1fr] gap-4 min-w-[620px]">
                <div className="grid grid-cols-2 gap-1 pr-4 border-r border-white/10">
                  {NAV_PRODUCT_LEFT.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rp-dropdown-link"
                    >
                      <div className="text-[14.5px] font-medium text-white mb-1">
                        {item.title}
                      </div>
                      <p className="text-[13px] leading-snug text-[#ccc6df]/65">
                        {item.description}
                      </p>
                    </a>
                  ))}
                </div>
                <div className="flex flex-col justify-start">
                  <a
                    href={NAV_PRODUCT_RIGHT.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-dropdown-link h-full"
                  >
                    <div className="text-[14.5px] font-medium text-white leading-snug mb-1.5">
                      Deployments
                      <br />
                      Models
                    </div>
                    <p className="text-[13px] leading-snug text-[#ccc6df]/65">
                      {NAV_PRODUCT_RIGHT.description}
                    </p>
                  </a>
                </div>
              </div>
            )}

            {openDropdown === "use-cases" && (
              <div className="rp-dropdown-panel grid grid-cols-2 gap-2">
                {NAV_USE_CASES.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-dropdown-link"
                  >
                    <div className="text-[14.5px] font-medium text-white mb-1">
                      {item.title}
                    </div>
                    <p className="text-[13px] leading-snug text-[#ccc6df]/65">
                      {item.description}
                    </p>
                  </a>
                ))}
              </div>
            )}

            {openDropdown === "resources" && (
              <div className="rp-dropdown-panel grid grid-cols-2 gap-2">
                {NAV_RESOURCES.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-dropdown-link"
                  >
                    <div className="text-[14.5px] font-medium text-white mb-1">
                      {item.title}
                    </div>
                    <p className="text-[13px] leading-snug text-[#ccc6df]/65">
                      {item.description}
                    </p>
                  </a>
                ))}
              </div>
            )}

            {openDropdown === "company" && (
              <div className="rp-dropdown-panel grid grid-cols-2 gap-2 min-w-[460px]">
                {NAV_COMPANY.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-dropdown-link"
                  >
                    <div className="text-[14.5px] font-medium text-white mb-1">
                      {item.title}
                    </div>
                    <p className="text-[13px] leading-snug text-[#ccc6df]/65">
                      {item.description}
                    </p>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Desktop Right Controls */}
          <div className="hidden xl:flex items-center gap-5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Runpod"
              className="w-10 h-10 rounded-[10px] border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] flex items-center justify-center text-white/85 transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
                <path d="M20 20L16.2 16.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => {
                setDemoSubmitted(false);
                setDemoModalOpen(true);
              }}
              className="text-[14.5px] text-white/90 hover:text-white transition-colors bg-transparent border-none cursor-pointer"
            >
              Contact Sales
            </button>
            <a
              href="https://docs.runpod.io/overview"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14.5px] text-white/90 hover:text-white transition-colors no-underline"
            >
              Docs
            </a>
            <a
              href="https://console.runpod.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14.5px] text-white/90 hover:text-white transition-colors no-underline"
            >
              Sign in
            </a>
            <a
              href="https://console.runpod.io/deploy"
              target="_blank"
              rel="noopener noreferrer"
              className="rp-btn-primary rp-btn-primary-sm"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="xl:hidden w-10 h-10 flex items-center justify-center text-white bg-transparent border-none cursor-pointer"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            ) : (
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </nav>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden fixed inset-x-0 top-[120px] bottom-0 bg-[#070515]/95 backdrop-blur-xl border-t border-white/10 overflow-y-auto px-5 py-6 z-50">
            <div className="flex flex-col gap-2">
              {(
                [
                  ["product", "Product", [...NAV_PRODUCT_LEFT, NAV_PRODUCT_RIGHT]],
                  ["use-cases", "Use Cases", NAV_USE_CASES],
                  ["resources", "Resources", NAV_RESOURCES],
                  ["company", "Company", NAV_COMPANY],
                ] as const
              ).map(([key, label, items]) => (
                <div key={key} className="border-b border-white/[0.08] pb-2">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion((cur) => (cur === key ? null : key))
                    }
                    className="w-full flex items-center justify-between py-3 text-[17px] font-medium text-white bg-transparent border-none cursor-pointer"
                  >
                    {label}
                    <ChevronDown open={mobileAccordion === key} />
                  </button>
                  {mobileAccordion === key && (
                    <div className="flex flex-col gap-1 pb-2 pl-2">
                      {items.map((item) => (
                        <a
                          key={item.title}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2 text-[15px] text-[#ccc6df]/80 hover:text-white no-underline"
                        >
                          {item.title}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <a
                href={`${RUNPOD_ORIGIN}/pricing`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 text-[17px] font-medium text-white border-b border-white/[0.08] no-underline"
              >
                Pricing
              </a>
              <a
                href={`${RUNPOD_ORIGIN}/enterprise`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 text-[17px] font-medium text-white border-b border-white/[0.08] no-underline"
              >
                Enterprise
              </a>
              <a
                href="https://docs.runpod.io/overview"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 text-[17px] font-medium text-white border-b border-white/[0.08] no-underline"
              >
                Docs
              </a>
              <div className="pt-4 flex flex-col gap-3">
                <a
                  href="https://console.runpod.io/deploy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rp-btn-primary w-full text-center"
                >
                  Get Started
                </a>
                <a
                  href="https://console.runpod.io/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rp-btn-secondary w-full text-center"
                >
                  Sign in
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="main">
        {/* ── SECTION 0: Hero with Live Isometric Lottie ───────────────────── */}
        <section ref={heroRef} className="rp-hero">
          <img
            src="/sites/runpod/images/homepage-header-background-x2-p-1080.webp"
            alt=""
            className="rp-hero-bg"
          />
          <div className="rp-hero-vignette" />

          {/* Desktop Isometric Lottie (only mounted on >=1024px) */}
          {isDesktopViewport === true && (
            <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute right-[-3%] top-[5%] w-[78%] max-w-[1160px] h-[94%]">
                <RunpodLottie
                  src="/sites/runpod/lottie/runpod-home-lottie-v4.json"
                  className="w-full h-full"
                  ariaLabel="Interactive Runpod AI Developer Cloud infrastructure diagram showing Pods, Serverless, Clusters, One Control Plane, and global scaling"
                />
              </div>
            </div>
          )}

          <div className="rp-container relative z-10 w-full">
            {/* Mobile Isometric Lottie (only mounted on <1024px) */}
            {isDesktopViewport === false && (
              <div className="lg:hidden w-full -mx-2 mb-6">
                <RunpodLottie
                  src="/sites/runpod/lottie/runpod-home-lottie-mobile.json"
                  className="w-full aspect-[1.05/1]"
                  ariaLabel="Runpod AI Developer Cloud infrastructure diagram"
                />
              </div>
            )}

            <div className="max-w-[540px]">
              <a
                href="https://www.g2.com/products/runpod/reviews"
                target="_blank"
                rel="noopener noreferrer"
                className="rp-g2-badge mb-5"
              >
                <img
                  src="/sites/runpod/images/g2-logo-official-white-on-black-high-resolution.webp"
                  alt="G2"
                  width={18}
                  height={18}
                  className="w-[18px] h-[18px] rounded-full object-cover"
                />
                <span className="underline underline-offset-2">4.6</span>
              </a>

              <h1 className="rp-heading-gradient rp-h1 mb-4">
                The AI Developer Cloud
              </h1>

              <p className="text-[17px] md:text-[18px] text-white/90 font-normal leading-relaxed mb-8">
                Experiment, train, fine-tune, deploy, and scale on one platform
              </p>

              <a
                href="https://console.runpod.io/deploy"
                target="_blank"
                rel="noopener noreferrer"
                className="rp-btn-primary"
              >
                Get started for free
              </a>
            </div>
          </div>
        </section>

        {/* ── SECTION 1: 1M+ Developers + What's New + Fall 2026 Report ────── */}
        <section className="py-12 md:py-16">
          <div className="rp-container flex flex-col gap-16 md:gap-20">
            {/* 1M+ Developers Banner Card */}
            <div className="rp-feature-banner-card">
              <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
                <div className="max-w-[560px]">
                  <h2 className="rp-heading-gradient rp-h2 mb-5">
                    1M+ developers on Runpod, and the cloud we&apos;re building
                    next.
                  </h2>
                  <p className="text-[13px] font-medium text-white mb-7">
                    Updated November 2, 2026
                  </p>
                  <a
                    href={`${RUNPOD_ORIGIN}/blog/one-million-developers`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-btn-primary"
                  >
                    Read what&apos;s next
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
                <div className="flex justify-center lg:justify-end">
                  <img
                    src="/sites/runpod/images/1m-developer-blog-graphic-updated.svg"
                    alt="1 million developers on Runpod"
                    className="w-full max-w-[440px] h-auto"
                  />
                </div>
              </div>
            </div>

            {/* What's New */}
            <div>
              <div className="flex justify-center mb-8">
                <span className="rp-section-tag">WHAT’S NEW</span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {WHATS_NEW_POSTS.map((post) => (
                  <a
                    key={post.title}
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-whats-new-card group"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex items-start gap-3.5 min-w-0">
                          <img
                            src={post.thumb}
                            alt=""
                            className="w-10 h-10 rounded-full object-cover shrink-0 border border-white/10"
                          />
                          <h3 className="text-[18px] md:text-[20px] font-medium text-white leading-snug">
                            {post.title}
                          </h3>
                        </div>
                        <span className="text-[13px] text-[#ccc6df]/65 underline underline-offset-4 whitespace-nowrap shrink-0 pt-1">
                          {post.date}
                        </span>
                      </div>
                      <p className="text-[15px] leading-relaxed text-[#ccc6df]/72 pl-[54px]">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="pl-[54px] pt-2 inline-flex items-center gap-2 text-[14.5px] font-medium text-[#bbb6fd] group-hover:text-white transition-colors">
                      Read blog
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Fall 2026 State of AI Compute Card */}
            <div className="rp-feature-banner-card">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                <div className="flex justify-center">
                  <img
                    src="/sites/runpod/images/fall-2026-state-of-ai-compute-cover-v2-p-500.webp"
                    alt="Cover of the Fall 2026 State of AI Compute report"
                    className="w-full max-w-[368px] h-auto rounded-lg shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
                  />
                </div>
                <div className="max-w-[520px]">
                  <h2 className="rp-heading-gradient rp-h2 mb-5">
                    Fall 2026 State of AI Compute
                  </h2>
                  <p className="text-[18px] md:text-[20px] leading-relaxed text-[#ccc6df]/72 mb-8">
                    Insights from the latest data around AI deployment,
                    infrastructure demand, and model scaling trends.
                  </p>
                  <a
                    href={`${RUNPOD_ORIGIN}/reports/fall-2026-state-of-ai-compute#get-the-report`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-btn-primary"
                  >
                    Read the report
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: One platform. Full lifecycle. (Auto-Tabs) ─────────── */}
        <section className="py-20 md:py-28">
          <div className="rp-container">
            <div className="text-center max-w-[640px] mx-auto mb-16">
              <div className="mb-5">
                <span className="rp-section-tag">SOLUTION</span>
              </div>
              <h2 className="rp-heading-gradient rp-h2 mb-5">
                One platform. Full lifecycle.
              </h2>
              <p className="text-[18px] md:text-[20px] leading-relaxed text-[#ccc6df]/72">
                Go from experiment to production without replatforming. Pods,
                Serverless, and Clusters, all in one account.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-14 items-center">
              {/* Left Vertical Auto-Tabs */}
              <div className="flex flex-col gap-3" role="tablist" aria-label="Platform lifecycle steps">
                {LIFECYCLE_TABS.map((tab, idx) => {
                  const isActive = activeTab === idx;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectTab(idx)}
                      className={`rp-tab-item ${isActive ? "opacity-100" : "opacity-45 hover:opacity-75"}`}
                    >
                      <span className="rp-tab-track" aria-hidden="true">
                        {isActive && (
                          <span
                            key={`${idx}-${tabCycleKey}`}
                            className="rp-tab-fill block"
                          />
                        )}
                      </span>
                      <h3 className="text-[22px] md:text-[24px] font-medium text-white mb-2.5">
                        {tab.title}
                      </h3>
                      <p className="text-[15.5px] leading-relaxed text-[#ccc6df]/75 max-w-[440px]">
                        {tab.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Right Active Visual Pane */}
              <div
                className="relative rounded-[24px] overflow-hidden border border-white/[0.07] bg-[#070516] aspect-[4/3] flex items-center justify-center p-4 md:p-8"
                role="tabpanel"
              >
                {LIFECYCLE_TABS[activeTab].mediaType === "lottie" ? (
                  <RunpodLottie
                    src={LIFECYCLE_TABS[activeTab].lottieSrc}
                    className="w-full h-full max-w-[540px]"
                    ariaLabel={LIFECYCLE_TABS[activeTab].imageAlt}
                  />
                ) : (
                  <img
                    src={LIFECYCLE_TABS[activeTab].imageSrc}
                    alt={LIFECYCLE_TABS[activeTab].imageAlt}
                    className="w-full h-full object-contain rounded-xl"
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 3: Go from experiment to production in one flow ──────── */}
        <section className="overflow-hidden py-16 md:py-24">
          <div className="rp-container">
            {/* Boxed Steps + Timeline with 45px architectural corner crosshairs */}
            <div className="rp-corners">
              <div className="rp-steps-box">
                <div className="rp-steps-glow" aria-hidden="true" />

                {/* Header */}
                <div className="relative z-10 max-w-[580px]">
                  <h2 className="rp-heading-gradient rp-h2 mb-4">
                    Go from experiment to production in one flow.
                  </h2>
                  <p className="text-[18px] text-[#ccc6df]/72 mb-8">
                    One account. No migrations between stages.
                  </p>
                  <a
                    href="https://console.runpod.io/deploy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-btn-primary"
                  >
                    Get Started
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>

                {/* Exact .spacer.xxhuge (7rem desktop, 4rem mobile) */}
                <div className="h-16 md:h-[7rem]" />

                {/* 4-Step Connected Timeline Slider (overflow: visible so Scale peeks to outer box border) */}
                <div className="rp-timeline-track">
                  <div
                    className="flex transition-transform duration-500 ease-out"
                    style={{
                      transform: `translateX(-${timelineOffset * (isDesktopViewport === false ? 100 : 30)}%)`,
                    }}
                  >
                    {TIMELINE_STEPS.map((step, i) => {
                      const slot = Math.max(0, Math.min(1, timelineProgress - i));
                      const dotPct = Math.min(100, (slot / 0.15) * 100);
                      const pathPct =
                        slot <= 0.15
                          ? 0
                          : Math.min(100, ((slot - 0.15) / 0.85) * 100);
                      const isLast = i === TIMELINE_STEPS.length - 1;

                      return (
                        <div key={step.title} className="rp-timeline-slide">
                          {/* Top Illustration (exact height: 6rem, max-width: 80%) */}
                          <img
                            src={step.image}
                            alt={step.alt}
                            className="h-[6rem] max-h-[6rem] w-auto max-w-[80%] object-contain object-left"
                          />

                          {/* Exact .spacer.huge (5rem desktop, 3rem mobile) */}
                          <div className="h-12 md:h-[5rem]" />

                          {/* Edge-to-edge Connected Dot + Path (zero gap between slides) */}
                          <div className="w-full">
                            <div className="rp-timeline-progress">
                              <div className="rp-timeline-dot">
                                <div
                                  className="rp-timeline-bar"
                                  style={{ width: `${dotPct}%` }}
                                />
                              </div>
                              {!isLast && (
                                <div className="rp-timeline-path">
                                  <div
                                    className="rp-timeline-bar"
                                    style={{ width: `${pathPct}%` }}
                                  />
                                </div>
                              )}
                            </div>

                            {/* Exact .spacer.l (2rem) */}
                            <div className="h-8" />

                            <div className="rp-timeline-content">
                              <h3 className="text-[22px] md:text-[24px] font-medium text-white">
                                {step.title}
                              </h3>
                              <p className="text-[16px] leading-relaxed text-[#ccc6df]/72">
                                {step.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Exact .spacer.xxl (3rem) */}
                <div className="h-12" />

                {/* Timeline Arrows */}
                <div className="relative z-10 flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Previous slide"
                    disabled={timelineOffset === 0}
                    onClick={() => setTimelineOffset((v) => Math.max(0, v - 1))}
                    className="rp-circle-arrow"
                  >
                    <ArrowLeft />
                  </button>
                  <button
                    type="button"
                    aria-label="Next slide"
                    disabled={
                      timelineOffset >=
                      (isDesktopViewport === false
                        ? TIMELINE_STEPS.length - 1
                        : 1)
                    }
                    onClick={() =>
                      setTimelineOffset((v) =>
                        Math.min(
                          isDesktopViewport === false
                            ? TIMELINE_STEPS.length - 1
                            : 1,
                          v + 1,
                        ),
                      )
                    }
                    className="rp-circle-arrow"
                  >
                    <ArrowRight />
                  </button>
                </div>
              </div>
            </div>

            {/* Exact .spacer.l (2rem) separating Timeline Box from Benefits Table */}
            <div className="h-8" />

            {/* 3-Column Platform Benefits Table */}
            <div className="rp-benefits-grid">
              {PLATFORM_BENEFITS.map((benefit, idx) => (
                <div
                  key={benefit.id}
                  className={`rp-corners ${
                    idx === 0
                      ? "rp-corners-hide-tr rp-corners-hide-br"
                      : idx === 1
                        ? "rp-corners-hide-tl rp-corners-hide-tr rp-corners-hide-bl rp-corners-hide-br"
                        : "rp-corners-hide-tl rp-corners-hide-bl"
                  }`}
                >
                  <div className="rp-benefit-cell">
                    <div className="rp-icon-bolt-box">
                      <span className="rp-icon-bolt top-2 left-2" />
                      <span className="rp-icon-bolt top-2 right-2" />
                      <span className="rp-icon-bolt bottom-2 right-2" />
                      <span className="rp-icon-bolt bottom-2 left-2" />
                      <BenefitIcon id={benefit.id} />
                    </div>
                    <h3 className="text-[22px] md:text-[24px] font-medium text-white mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-[16px] leading-relaxed text-[#ccc6df]/72">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 4: Production inference without the warm-up tax ──────── */}
        <section className="py-20 md:py-28">
          <div className="rp-container">
            <div className="text-center max-w-[740px] mx-auto mb-20">
              <div className="mb-5">
                <span className="rp-section-tag">FEATURES</span>
              </div>
              <h2 className="rp-heading-gradient rp-h2 mb-5">
                Production inference without the warm-up tax.
              </h2>
              <p className="text-[18px] md:text-[20px] leading-relaxed text-[#ccc6df]/72 mb-9">
                Most serverless GPU options make you choose: pay for idle
                capacity, or eat cold-start latency. Runpod Serverless does
                neither. Scatter Lab handles 1,000+ inference requests per
                second on Runpod, at nearly half the cost of major cloud
                providers.
              </p>
              <a
                href="https://console.runpod.io/deploy"
                target="_blank"
                rel="noopener noreferrer"
                className="rp-btn-primary"
              >
                Try serverless
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            {/* 4 Alternating Feature Split Rows */}
            <div>
              {SERVERLESS_FEATURES.map((feat) => {
                const visual = (
                  <div className="relative flex items-center justify-center min-h-[320px] md:min-h-[390px]">
                    <img
                      src="/sites/runpod/images/glow-medium-p-500.avif"
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-contain opacity-65 pointer-events-none select-none"
                    />
                    <img
                      src={feat.image}
                      alt={feat.alt}
                      className="relative z-10 w-full max-w-[540px] h-auto object-contain"
                    />
                  </div>
                );

                const copy = (
                  <div className="max-w-[440px]">
                    <h3 className="text-[28px] md:text-[32px] font-medium text-white leading-tight mb-3.5">
                      {feat.title}
                    </h3>
                    <p className="text-[17px] md:text-[18px] leading-relaxed text-[#ccc6df]/72 mb-7">
                      {feat.description}
                    </p>
                    <a
                      href={feat.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rp-btn-secondary"
                    >
                      {feat.cta}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                );

                return (
                  <div key={feat.title} className="rp-split-row">
                    {feat.imageSide === "left" ? (
                      <>
                        <div className="rp-split-half rp-split-half-left">
                          {visual}
                        </div>
                        <div className="rp-split-half">{copy}</div>
                      </>
                    ) : (
                      <>
                        <div className="rp-split-half rp-split-half-left order-2 md:order-1">
                          {copy}
                        </div>
                        <div className="rp-split-half order-1 md:order-2">
                          {visual}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── SECTION 5: Case Studies ("In production. At scale.") ─────────── */}
        <section className="py-20 md:py-24 overflow-hidden">
          <div className="rp-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <div className="mb-4">
                  <span className="rp-section-tag">CASE STUDIES</span>
                </div>
                <h2 className="rp-heading-gradient rp-h2">
                  In production. At scale.
                </h2>
              </div>
              <p className="text-[18px] md:text-[20px] text-[#ccc6df]/72 md:max-w-[260px] md:text-right">
                See what our customers are building.
              </p>
            </div>

            {/* Carousel Track (fixed-width desktop slides peeking cleanly right, matching Splide) */}
            <div className="flex gap-14 lg:gap-20 items-stretch">
              {visibleCases.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className={`grid grid-cols-1 md:grid-cols-[360px_minmax(320px,420px)] gap-10 items-center shrink-0 w-full md:w-[820px] ${
                    idx > 0 ? "hidden md:grid" : ""
                  }`}
                >
                  <div className="rounded-[24px] overflow-hidden border border-white/[0.08] bg-white/[0.02] aspect-[4/5] max-h-[480px] w-full">
                    <img
                      src={item.cover}
                      alt={item.coverAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-between gap-8 py-2">
                    <blockquote className="text-[19px] md:text-[21px] leading-[1.55] text-white/95 font-normal">
                      {item.quote}
                    </blockquote>

                    <div>
                      {/* Runpod \ Partner Lockup */}
                      <div className="flex items-center gap-4 mb-7">
                        <img
                          src="/sites/runpod/logos/runpod-logo-white.svg"
                          alt="Runpod"
                          className="h-5 w-auto"
                        />
                        <span
                          className="text-white/25 text-lg select-none"
                          aria-hidden="true"
                        >
                          \
                        </span>
                        <img
                          src={item.logo}
                          alt={item.partner}
                          className="h-6 max-w-[120px] w-auto object-contain"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rp-btn-secondary whitespace-nowrap"
                        >
                          Read case study
                          <ArrowRight className="w-4 h-4" />
                        </a>
                        {item.videoUrl && (
                          <button
                            type="button"
                            onClick={() => setActiveVideo(item)}
                            className="rp-btn-secondary whitespace-nowrap"
                          >
                            <svg
                              className="w-4 h-4"
                              viewBox="0 0 16 16"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <path d="M4 3.2L13 8L4 12.8V3.2Z" />
                            </svg>
                            Play Video
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-between mt-10">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={prevCase}
                  aria-label="Previous case study"
                  className="rp-circle-arrow"
                >
                  <ArrowLeft />
                </button>
                <button
                  type="button"
                  onClick={nextCase}
                  aria-label="Next case study"
                  className="rp-circle-arrow"
                >
                  <ArrowRight />
                </button>
              </div>
              <span className="rp-mono text-[12px] text-white/40">
                {String(caseIndex + 1).padStart(2, "0")} /{" "}
                {String(CASE_STUDIES.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </section>

        {/* ── SECTION 6: Impact ("Evaluate GPU infrastructure...") ─────────── */}
        <section className="overflow-hidden py-14 md:py-20">
          <div className="rp-container">
            <div className="rp-corners">
              <div className="rp-impact-box text-center">
                <div className="mb-5">
                  <span className="rp-section-tag">IMPACT</span>
                </div>
                <h2 className="rp-heading-gradient rp-h2 max-w-[680px] mx-auto mb-5">
                  Evaluate GPU infrastructure by workload fit.
                </h2>
                <p className="text-[17px] md:text-[19px] leading-relaxed text-[#ccc6df]/72 max-w-[580px] mx-auto mb-9">
                  Compare GPU availability, deployment workflow, pricing model,
                  support path, and capacity planning before choosing a
                  platform.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a
                    href="https://console.runpod.io/deploy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-btn-primary"
                  >
                    Get started
                  </a>
                  <a
                    href={`${RUNPOD_ORIGIN}/pricing`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-btn-secondary"
                  >
                    See pricing
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 7: Enterprise-grade from day one ─────────────────────── */}
        <section className="overflow-hidden py-16 md:py-24">
          <div className="rp-container">
            <div className="rp-enterprise-component">
              <div className="rp-steps-glow opacity-55" aria-hidden="true" />

              <div className="relative z-10 pt-16 md:pt-20 pb-14 px-6 text-center">
                <div className="mb-5">
                  <span className="rp-section-tag">ENTERPRISE</span>
                </div>
                <h2 className="rp-heading-gradient rp-h2 mb-5">
                  Enterprise-grade from day one
                </h2>
                <p className="text-[18px] md:text-[20px] leading-relaxed text-[#ccc6df]/72 max-w-[540px] mx-auto mb-9">
                  Built for scale, secured for trust, and designed to meet your
                  most demanding needs.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={`${RUNPOD_ORIGIN}/enterprise`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-btn-primary"
                  >
                    Learn more
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setDemoSubmitted(false);
                      setDemoModalOpen(true);
                    }}
                    className="rp-btn-secondary"
                  >
                    Talk to a cloud specialist
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative z-10 px-4 sm:px-8 md:px-14 pb-12 md:pb-16">
                <div className="rp-benefits-grid">
                  {ENTERPRISE_PILLARS.map((pillar, idx) => (
                    <div
                      key={pillar.title}
                      className={`rp-corners ${
                        idx === 0
                          ? "rp-corners-hide-tr rp-corners-hide-br"
                          : idx === 1
                            ? "rp-corners-hide-tl rp-corners-hide-tr rp-corners-hide-bl rp-corners-hide-br"
                            : "rp-corners-hide-tl rp-corners-hide-bl"
                      }`}
                    >
                      <div className="rp-enterprise-cell">
                        <div className="w-[214px] h-[120px] mb-8 flex items-center justify-center">
                          <img
                            src={pillar.image}
                            alt={pillar.alt}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <h3 className="text-[20px] md:text-[21px] font-medium text-white mb-3">
                          {pillar.title}
                        </h3>
                        <p className="text-[15.5px] leading-relaxed text-[#ccc6df]/70 max-w-[260px]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 8: FAQs ("Questions? Answers.") ──────────────────────── */}
        <section className="py-20 md:py-24">
          <div className="rp-container-sm">
            <div className="text-center mb-14">
              <div className="mb-5">
                <span className="rp-section-tag">FAQS</span>
              </div>
              <h2 className="rp-heading-gradient rp-h2 mb-4">
                Questions? Answers.
              </h2>
              <p className="text-[17px] md:text-[18px] leading-relaxed text-[#ccc6df]/72 max-w-[460px] mx-auto">
                Serverless, simplified. Clear answers on running your code
                without the fuss.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {HOMEPAGE_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="rp-faq-item">
                    <button
                      type="button"
                      className="rp-faq-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{faq.question}</span>
                      <span
                        className="w-7 h-7 rounded-full border border-white/25 flex items-center justify-center shrink-0 text-white/80"
                        aria-hidden="true"
                      >
                        <svg
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                          viewBox="0 0 16 16"
                          fill="none"
                        >
                          <path
                            d="M8 3.5V12.5M3.5 8H12.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-[26px] pb-6 pt-0 text-[15.5px] leading-[1.7] text-[#ccc6df]/78">
                        <p className="mb-4">{faq.answer}</p>
                        <div className="flex flex-wrap gap-3">
                          {faq.links.map((lnk) => (
                            <a
                              key={lnk.label}
                              href={lnk.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[14px] text-[#bbb6fd] hover:text-white underline underline-offset-4"
                            >
                              {lnk.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── SECTION 9: Final CTA ("The AI Developer Cloud") ──────────────── */}
        <section className="relative py-28 md:py-36 overflow-hidden">
          <img
            src="/sites/runpod/images/background-stars.svg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-80 pointer-events-none select-none"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 45% 55% at 50% 45%, rgba(93, 41, 240, 0.22), transparent 72%)",
            }}
          />

          <div className="rp-container relative z-10 text-center flex flex-col items-center">
            {/* Signature Purple App Icon Badge */}
            <div
              className="w-[88px] h-[88px] rounded-[22px] flex items-center justify-center mb-10 shadow-[0_18px_50px_rgba(93,41,240,0.45)]"
              style={{
                background:
                  "linear-gradient(180deg, #6b38ff 0%, #5d29f0 100%)",
              }}
            >
              <RunpodCubeMark className="w-12 h-12" />
            </div>

            <h2 className="rp-heading-gradient rp-h2 mb-5">
              The AI Developer Cloud
            </h2>
            <p className="text-[18px] md:text-[20px] leading-relaxed text-[#ccc6df]/72 max-w-[440px] mb-10">
              No replatforming. No lock-in. No hyperscaler tax. Ready when you
              are.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://console.runpod.io/deploy"
                target="_blank"
                rel="noopener noreferrer"
                className="rp-btn-primary"
              >
                Get started
              </a>
              <button
                type="button"
                onClick={() => {
                  setDemoSubmitted(false);
                  setDemoModalOpen(true);
                }}
                className="rp-btn-secondary"
              >
                Request a demo
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer className="rp-footer">
        <div className="rp-container">
          {/* Top 5-Column Directory */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.2fr_1fr_1fr_1.6fr_1.8fr] gap-10 pb-14">
            {/* Brand + Address */}
            <div className="col-span-2 md:col-span-1">
              <Link
                href="/runpod"
                className="inline-block mb-5"
                aria-label="Runpod Home"
              >
                <RunpodCubeMark className="w-8 h-8" />
              </Link>
              <p className="text-[13.5px] leading-relaxed text-[#ccc6df]/65">
                329 Bryant St #4D
                <br />
                San Francisco, CA 94107
              </p>
            </div>

            {/* Product */}
            <div>
              <h3 className="text-[14.5px] font-medium text-white mb-4">
                Product
              </h3>
              <ul className="list-none p-0 m-0 flex flex-col">
                <li>
                  <a
                    href={`${RUNPOD_ORIGIN}/product/cloud-gpus`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-footer-link"
                  >
                    Cloud GPUs
                  </a>
                </li>
                <li>
                  <a
                    href={`${RUNPOD_ORIGIN}/product/serverless`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-footer-link"
                  >
                    Serverless
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase bg-[#5d29f0] text-white">
                      POPULAR
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`${RUNPOD_ORIGIN}/product/clusters`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-footer-link"
                  >
                    Clusters
                  </a>
                </li>
                <li>
                  <a
                    href={`${RUNPOD_ORIGIN}/product/runpod-hub`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-footer-link"
                  >
                    Hub
                  </a>
                </li>
              </ul>
            </div>

            {/* Use Cases */}
            <div>
              <h3 className="text-[14.5px] font-medium text-white mb-4">
                Use Cases
              </h3>
              <ul className="list-none p-0 m-0 flex flex-col">
                <li>
                  <a
                    href={`${RUNPOD_ORIGIN}/use-cases/inference`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-footer-link"
                  >
                    Inference
                  </a>
                </li>
                <li>
                  <a
                    href={`${RUNPOD_ORIGIN}/use-cases/fine-tuning`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-footer-link"
                  >
                    Fine-Tuning
                  </a>
                </li>
                <li>
                  <a
                    href={`${RUNPOD_ORIGIN}/use-cases/agents`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-footer-link"
                  >
                    Agents
                  </a>
                </li>
                <li>
                  <a
                    href={`${RUNPOD_ORIGIN}/use-cases/compute-heavy-tasks`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-footer-link"
                  >
                    Compute-Heavy Tasks
                  </a>
                </li>
              </ul>
            </div>

            {/* Resources (2 sub-columns) */}
            <div>
              <h3 className="text-[14.5px] font-medium text-white mb-4">
                Resources
              </h3>
              <div className="grid grid-cols-2 gap-x-6">
                <ul className="list-none p-0 m-0 flex flex-col">
                  <li>
                    <a href={`${RUNPOD_ORIGIN}/blog`} target="_blank" rel="noopener noreferrer" className="rp-footer-link">
                      Blog
                    </a>
                  </li>
                  <li>
                    <a href="https://docs.runpod.io/release-notes" target="_blank" rel="noopener noreferrer" className="rp-footer-link">
                      Product updates <ExternalArrow />
                    </a>
                  </li>
                  <li>
                    <a href={`${RUNPOD_ORIGIN}/press`} target="_blank" rel="noopener noreferrer" className="rp-footer-link">
                      Press
                    </a>
                  </li>
                  <li>
                    <a href={`${RUNPOD_ORIGIN}/gpu-compare`} target="_blank" rel="noopener noreferrer" className="rp-footer-link">
                      GPU Benchmarks
                    </a>
                  </li>
                  <li>
                    <a href={`${RUNPOD_ORIGIN}/models`} target="_blank" rel="noopener noreferrer" className="rp-footer-link">
                      Model Hub
                    </a>
                  </li>
                  <li>
                    <a href={`${RUNPOD_ORIGIN}/referral-and-affiliate-program`} target="_blank" rel="noopener noreferrer" className="rp-footer-link">
                      Referral Program
                    </a>
                  </li>
                </ul>
                <ul className="list-none p-0 m-0 flex flex-col">
                  <li>
                    <a href={`${RUNPOD_ORIGIN}/brandkit`} target="_blank" rel="noopener noreferrer" className="rp-footer-link">
                      Brandkit
                    </a>
                  </li>
                  <li>
                    <a href={`${RUNPOD_ORIGIN}/articles`} target="_blank" rel="noopener noreferrer" className="rp-footer-link">
                      Articles
                    </a>
                  </li>
                  <li>
                    <a href={`${RUNPOD_ORIGIN}/pricing`} target="_blank" rel="noopener noreferrer" className="rp-footer-link">
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a href={`${RUNPOD_ORIGIN}/case-studies`} target="_blank" rel="noopener noreferrer" className="rp-footer-link">
                      Case Studies
                    </a>
                  </li>
                  <li>
                    <a href={`${RUNPOD_ORIGIN}/startup-program`} target="_blank" rel="noopener noreferrer" className="rp-footer-link">
                      Startup Program
                    </a>
                  </li>
                  <li>
                    <a href="https://docs.runpod.io/overview" target="_blank" rel="noopener noreferrer" className="rp-footer-link">
                      Docs <ExternalArrow />
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Company (2 sub-columns) */}
            <div>
              <h3 className="text-[14.5px] font-medium text-white mb-4">
                Company
              </h3>
              <div className="grid grid-cols-[1.4fr_0.8fr] gap-x-6">
                <ul className="list-none p-0 m-0 flex flex-col">
                  <li>
                    <a href={`${RUNPOD_ORIGIN}/about`} target="_blank" rel="noopener noreferrer" className="rp-footer-link">
                      About
                    </a>
                  </li>
                  <li>
                    <a href={`${RUNPOD_ORIGIN}/partners`} target="_blank" rel="noopener noreferrer" className="rp-footer-link">
                      Partners
                    </a>
                  </li>
                  <li>
                    <a href={`${RUNPOD_ORIGIN}/contact`} target="_blank" rel="noopener noreferrer" className="rp-footer-link">
                      Contact
                    </a>
                  </li>
                  <li>
                    <a href="tel:+18884786012" className="rp-footer-link">
                      Call +1 (888) 478-6012
                    </a>
                  </li>
                  <li>
                    <a href="sms:+18884786012" className="rp-footer-link">
                      Text us
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://api.whatsapp.com/send/?phone=18884786012"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rp-footer-link"
                    >
                      Message or call on WhatsApp
                    </a>
                  </li>
                </ul>
                <ul className="list-none p-0 m-0 flex flex-col">
                  <li>
                    <a href={`${RUNPOD_ORIGIN}/careers`} target="_blank" rel="noopener noreferrer" className="rp-footer-link">
                      Careers <ExternalArrow />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Newsletter Row */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-end gap-5 pb-14">
            <label
              htmlFor="rp-newsletter-email"
              className="text-[15.5px] text-white/85 pt-2.5 shrink-0"
            >
              Subscribe for updates
            </label>
            <div className="w-full max-w-[540px]">
              <form
                className="flex flex-col sm:flex-row gap-3 mb-2.5"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.trim()) {
                    setNewsletterDone(true);
                    setNewsletterEmail("");
                  }
                }}
              >
                <input
                  id="rp-newsletter-email"
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Email"
                  className="flex-1 h-12 rounded-[10px] border border-white/15 bg-white/[0.03] px-4 text-[15px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#bbb6fd]"
                />
                <button
                  type="submit"
                  className="rp-btn-primary rp-btn-primary-sm h-12 px-7 shrink-0"
                >
                  {newsletterDone ? "Subscribed" : "Subscribe"}
                </button>
              </form>
              <p className="text-[11.5px] leading-relaxed text-[#ccc6df]/60">
                Runpod stores and processes your email to send you the content
                you requested. You can unsubscribe at any time. See the{" "}
                <a
                  href={`${RUNPOD_ORIGIN}/legal/privacy-policy`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-[#ccc6df]/80 hover:text-white"
                >
                  Runpod privacy policy
                </a>{" "}
                for details.
              </p>
            </div>
          </div>

          {/* Status & Social Row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 pb-8 border-b border-white/[0.08]">
            <a
              href="https://uptime.runpod.io"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] text-[13.5px] text-white/90 hover:border-white/20 no-underline transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-[#7c53ff]" />
              All systems operational
            </a>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href="https://agents.runpod.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-[#ccc6df]/75 hover:text-white no-underline transition-colors"
              >
                Using an AI agent? Point it to{" "}
                <span className="text-white/95">agents.runpod.io</span>
              </a>
              <div className="flex items-center gap-4 text-white/80">
                <a
                  href="https://github.com/runpod"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Runpod's GitHub"
                  className="hover:text-white transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.58 2 12.24c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.72 0 0 .84-.27 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z" />
                  </svg>
                </a>
                <a
                  href="https://discord.com/invite/cUpRmau42V"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Join The Runpod Discord"
                  className="hover:text-white transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.32 4.37A19.8 19.8 0 0 0 15.4 2.84a13.7 13.7 0 0 0-.62 1.28 18.3 18.3 0 0 0-5.56 0 13.7 13.7 0 0 0-.62-1.28 19.7 19.7 0 0 0-4.92 1.53C.56 9.04-.29 13.6.13 18.1a19.9 19.9 0 0 0 6.02 3.06c.49-.66.92-1.37 1.29-2.11-.71-.27-1.38-.6-2.02-.98.17-.12.33-.26.49-.39a13.9 13.9 0 0 0 12.18 0c.16.13.32.27.49.39-.64.38-1.32.71-2.03.98.37.74.8 1.45 1.29 2.11a19.8 19.8 0 0 0 6.03-3.06c.5-5.21-.85-9.73-3.55-13.73ZM8.02 15.33c-1.18 0-2.15-1.08-2.15-2.42s.95-2.42 2.15-2.42c1.2 0 2.17 1.09 2.15 2.42 0 1.34-.95 2.42-2.15 2.42Zm7.96 0c-1.18 0-2.15-1.08-2.15-2.42s.95-2.42 2.15-2.42c1.2 0 2.17 1.09 2.15 2.42 0 1.34-.95 2.42-2.15 2.42Z" />
                  </svg>
                </a>
                <a
                  href="https://x.com/runpod"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Runpod's X"
                  className="hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/company/runpod-io/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Runpod's LinkedIn"
                  className="hover:text-white transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17V10.67H6.22V17H8.34M7.28 9.81A1.24 1.24 0 0 0 8.54 8.56 1.24 1.24 0 0 0 7.28 7.31 1.25 1.25 0 1 0 7.28 9.81M17.78 17V13.5C17.78 11.63 16.78 10.5 15.27 10.5A2.25 2.25 0 0 0 13.24 11.62V10.67H11.13V17H13.24V13.64C13.24 12.75 13.73 12.22 14.48 12.22C15.2 12.22 15.66 12.71 15.66 13.64V17H17.78Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#ccc6df]/55">
            <span>© 2026 Runpod Inc.</span>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={`${RUNPOD_ORIGIN}/legal/terms-of-service`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ccc6df]/65 hover:text-white no-underline"
              >
                Terms of Service
              </a>
              <a
                href={`${RUNPOD_ORIGIN}/legal/privacy-policy`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ccc6df]/65 hover:text-white no-underline"
              >
                Privacy Policy
              </a>
              <a
                href={`${RUNPOD_ORIGIN}/legal/cookie-policy`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ccc6df]/65 hover:text-white no-underline"
              >
                Cookie Policy
              </a>
              <a
                href={`${RUNPOD_ORIGIN}/legal/compliance`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ccc6df]/65 hover:text-white no-underline"
              >
                Compliance
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ── SEARCH MODAL ─────────────────────────────────────────────────── */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-start justify-center pt-24 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search Runpod"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-[580px] rounded-[20px] border border-white/15 bg-[#0e0b20] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <svg className="w-4 h-4 text-white/50" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
                <path d="M20 20L16.2 16.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, GPUs, docs, reports..."
                className="flex-1 bg-transparent text-white placeholder:text-white/40 text-[15px] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-[12px] text-white/50 hover:text-white px-2 py-1 rounded border border-white/10 bg-transparent cursor-pointer"
              >
                ESC
              </button>
            </div>
            <div className="max-h-[360px] overflow-y-auto p-2">
              {filteredSearch.length === 0 ? (
                <div className="py-10 text-center text-[14px] text-white/50">
                  No matching pages found.
                </div>
              ) : (
                filteredSearch.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/[0.06] text-white no-underline transition-colors"
                  >
                    <span className="text-[14.5px] font-medium">
                      {item.title}
                    </span>
                    <span className="text-[12px] text-[#bbb6fd]">
                      {item.category}
                    </span>
                  </a>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── DEMO / CONTACT SALES MODAL ───────────────────────────────────── */}
      {demoModalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Talk to a cloud specialist"
          onClick={() => setDemoModalOpen(false)}
        >
          <div
            className="w-full max-w-[480px] rounded-[24px] border border-white/15 bg-[#0e0b20] p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <h3 className="text-[22px] font-medium text-white mb-1">
                  Talk to a cloud specialist
                </h3>
                <p className="text-[14px] text-[#ccc6df]/70">
                  Tell us about your GPU workload, cluster size, or enterprise
                  requirements.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setDemoModalOpen(false)}
                className="w-8 h-8 rounded-full border border-white/10 text-white/70 hover:text-white flex items-center justify-center bg-transparent cursor-pointer"
              >
                ×
              </button>
            </div>

            {demoSubmitted ? (
              <div className="py-8 text-center">
                <p className="text-[16px] text-white font-medium mb-2">
                  Request noted
                </p>
                <p className="text-[14px] text-[#ccc6df]/70 mb-6">
                  To reach the live Runpod sales team directly, visit{" "}
                  <a
                    href={`${RUNPOD_ORIGIN}/contact`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#bbb6fd] underline"
                  >
                    runpod.io/contact
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setDemoModalOpen(false)}
                  className="rp-btn-primary rp-btn-primary-sm"
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                className="flex flex-col gap-3.5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setDemoSubmitted(true);
                }}
              >
                <input
                  type="text"
                  required
                  placeholder="Full name"
                  className="h-11 rounded-[10px] border border-white/15 bg-white/[0.03] px-3.5 text-[14.5px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#bbb6fd]"
                />
                <input
                  type="email"
                  required
                  placeholder="Work email"
                  className="h-11 rounded-[10px] border border-white/15 bg-white/[0.03] px-3.5 text-[14.5px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#bbb6fd]"
                />
                <textarea
                  rows={3}
                  placeholder="Tell us about your workload (Serverless, Pods, Clusters, Hybrid Cloud)..."
                  className="rounded-[10px] border border-white/15 bg-white/[0.03] p-3.5 text-[14.5px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#bbb6fd]"
                />
                <button
                  type="submit"
                  className="rp-btn-primary rp-btn-primary-sm w-full mt-2"
                >
                  Request a demo
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ── CASE STUDY VIDEO MODAL ───────────────────────────────────────── */}
      {activeVideo && activeVideo.videoUrl && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeVideo.partner} case study video`}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-[900px] rounded-[20px] border border-white/15 bg-[#070514] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <span className="text-[15px] font-medium text-white">
                {activeVideo.partner} × Runpod
              </span>
              <button
                type="button"
                aria-label="Close video"
                onClick={() => setActiveVideo(null)}
                className="w-8 h-8 rounded-full border border-white/15 text-white/80 hover:text-white bg-transparent cursor-pointer"
              >
                ×
              </button>
            </div>
            <video
              controls
              autoPlay
              className="w-full aspect-video bg-black"
              src={activeVideo.videoUrl}
            />
          </div>
        </div>
      )}
    </div>
  );
}
