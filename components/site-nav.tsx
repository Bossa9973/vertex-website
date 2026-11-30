"use client";

import { ArrowRight, List, X } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn } from "@/lib/utils";
import { VERTEX_LINKS } from "@/lib/vertex-data";
import { VertexLogo } from "./vertex-logo";

const NAV_LINKS = [
  { href: "/plans", label: "Plans" },
  { href: "/apps", label: "Apps" },
  { href: "/status", label: "Status" },
  { href: "/faq", label: "FAQ" },
] as const;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function SiteNav() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;
  const prefersReducedMotion = useReducedMotion();
  const reduced = Boolean(prefersReducedMotion);
  const { data } = useVertexCatalog();

  const totalNodes = data.nodes.length;
  const operationalNodes = data.nodes.filter(
    (node) => node.status === "operational",
  ).length;
  const isMaintenance =
    Boolean(data.meta.maintenance) || data.meta.status === "maintenance";

  const setOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setOpenForPath((prevPath) => {
      const currentlyOpen = prevPath === pathname;
      const shouldOpen =
        typeof next === "function" ? next(currentlyOpen) : next;
      return shouldOpen ? pathname : null;
    });
  };

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenForPath(null);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const statusAriaLabel = `${operationalNodes} of ${totalNodes} nodes ${
    isMaintenance ? "in maintenance" : "online"
  }`;

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <div className="relative z-50 mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-2xl border border-white/[0.10] border-t-blue-500/35 bg-[#0a0c12]/80 px-4 py-2 backdrop-blur-xl">
        {/* Left: Vertex Brand Mark */}
        <Link
          href="/"
          aria-label="Vertex Nodes home"
          onClick={() => setOpen(false)}
          className="inline-flex shrink-0 items-center rounded-lg py-1 text-white transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-85 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-blue-400"
        >
          <VertexLogo />
        </Link>

        {/* Center: Primary Navigation (4 links) */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-2 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href ||
              Boolean(pathname?.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "title-4 inline-flex items-center rounded-lg px-3 py-2 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-blue-400",
                  active
                    ? "bg-white/[0.08] text-white"
                    : "text-neutral-400 hover:text-white",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Node Status Pill + Primary CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/status"
            aria-label={statusAriaLabel}
            className="caption-4 hidden items-center gap-2 rounded-lg border border-white/[0.08] bg-black/60 px-3 py-2 text-neutral-300 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/20 hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-blue-400 sm:inline-flex"
          >
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                isMaintenance ? "bg-amber-400" : "bg-emerald-400",
              )}
              aria-hidden="true"
            />
            <span className="font-mono tabular-nums text-white">
              {operationalNodes}/{totalNodes}
            </span>
            <span
              className={isMaintenance ? "text-amber-400" : "text-emerald-400"}
            >
              {isMaintenance ? "maintenance" : "online"}
            </span>
          </Link>

          <a
            href={VERTEX_LINKS.panel}
            target="_blank"
            rel="noopener noreferrer"
            className="panel-cta button-sm hidden items-center justify-center rounded-lg px-3 py-2 whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-blue-400 sm:inline-flex"
          >
            Deploy a free 13 GB VPS
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-site-drawer"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/[0.08] bg-black/60 text-neutral-200 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/20 hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-blue-400 lg:hidden"
          >
            <span className="relative h-5 w-5" aria-hidden="true">
              <List
                size={20}
                weight="regular"
                className={cn(
                  "absolute inset-0 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  open
                    ? "scale-75 rotate-90 opacity-0"
                    : "scale-100 rotate-0 opacity-100",
                )}
              />
              <X
                size={20}
                weight="regular"
                className={cn(
                  "absolute inset-0 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  open
                    ? "scale-100 rotate-0 opacity-100"
                    : "scale-75 -rotate-90 opacity-0",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Full-Height Mobile Navigation Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-site-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduced ? 0.01 : 0.24,
              ease: EASE_OUT,
            }}
            className="fixed inset-0 z-40 flex min-h-[100dvh] flex-col bg-black/95 px-4 pt-24 pb-8 backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-between gap-8"
            >
              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((link, index) => {
                  const active =
                    pathname === link.href ||
                    Boolean(pathname?.startsWith(`${link.href}/`));
                  const delay = reduced ? 0 : Math.min(index * 0.06, 0.4);

                  return (
                    <motion.div
                      key={link.href}
                      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                      transition={{
                        duration: reduced ? 0.01 : 0.32,
                        delay,
                        ease: EASE_OUT,
                      }}
                    >
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "title-2 flex items-center justify-between rounded-xl border px-4 py-3 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-blue-400",
                          active
                            ? "border-white/[0.16] bg-white/[0.08] text-white"
                            : "border-white/[0.08] bg-transparent text-neutral-300 hover:border-white/[0.14] hover:bg-white/[0.04] hover:text-white",
                        )}
                      >
                        <span>{link.label}</span>
                        {link.href === "/status" ? (
                          <span className="caption-4 flex items-center gap-2 font-mono tabular-nums">
                            <span
                              className={cn(
                                "h-2 w-2 rounded-full",
                                isMaintenance
                                  ? "bg-amber-400"
                                  : "bg-emerald-400",
                              )}
                              aria-hidden="true"
                            />
                            <span className="text-white">
                              {operationalNodes}/{totalNodes}
                            </span>
                            <span
                              className={
                                isMaintenance
                                  ? "text-amber-400"
                                  : "text-emerald-400"
                              }
                            >
                              {isMaintenance ? "maintenance" : "online"}
                            </span>
                          </span>
                        ) : (
                          <ArrowRight
                            size={16}
                            weight="regular"
                            className="text-neutral-400"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                transition={{
                  duration: reduced ? 0.01 : 0.32,
                  delay: reduced ? 0 : Math.min(NAV_LINKS.length * 0.06, 0.4),
                  ease: EASE_OUT,
                }}
                className="border-t border-white/[0.08] pt-6"
              >
                <a
                  href={VERTEX_LINKS.panel}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="panel-cta button-md flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-blue-400"
                >
                  <span>Deploy a free 13 GB VPS</span>
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
