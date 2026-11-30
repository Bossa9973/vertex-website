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

const DESKTOP_NAV_LINKS = [
  { href: "/plans", label: "Plans" },
  { href: "/apps", label: "Apps" },
  { href: "/status", label: "Status" },
  { href: "/guides", label: "Guides" },
  { href: "/faq", label: "FAQ" },
] as const;

const MOBILE_NAV_LINKS = [
  { href: "/plans", label: "Plans" },
  { href: "/apps", label: "Apps" },
  { href: "/status", label: "Status" },
  { href: "/resellers", label: "Resellers" },
  { href: "/guides", label: "Guides" },
  { href: "/faq", label: "FAQ" },
] as const;

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export function SiteNav() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;
  const prefersReducedMotion = useReducedMotion();
  const reduced = Boolean(prefersReducedMotion);
  const { data, source, loading } = useVertexCatalog();

  const totalNodes = data.nodes.length;
  const operationalNodes = data.nodes.filter(
    (node) => node.status === "operational",
  ).length;
  const isMaintenance =
    Boolean(data.meta.maintenance) || data.meta.status === "maintenance";
  const isInitialLoading = loading && source === "fallback";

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

  const statusAriaLabel = isInitialLoading
    ? "Loading node status"
    : `${operationalNodes} of ${totalNodes} nodes ${
        isMaintenance ? "in maintenance" : "online"
      }`;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <div className="pointer-events-auto relative z-50 mx-auto flex w-full max-w-[1200px] items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#0c1018]/85 px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_18px_48px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md sm:px-4">
        <div className="flex min-w-0 items-center gap-4 lg:gap-6">
          <Link
            href="/"
            aria-label="Vertex Nodes home"
            onClick={() => setOpen(false)}
            className="inline-flex shrink-0 items-center rounded-lg px-1 py-1 text-white transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-85 active:scale-[0.98]"
          >
            <VertexLogo />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 lg:flex"
          >
            {DESKTOP_NAV_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                Boolean(pathname?.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "title-4 relative inline-flex items-center rounded-lg px-3 py-1.5 transition-[color,background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                    active
                      ? "bg-white/10 text-white"
                      : "text-slate-300/75 hover:bg-white/[0.06] hover:text-white",
                  )}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-sky-400"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/status"
            aria-label={statusAriaLabel}
            className="caption-4 hidden items-center gap-2 rounded-lg border border-white/[0.08] bg-[#06070a]/70 px-2.5 py-1.5 font-mono tabular-nums text-slate-300/80 transition-[color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/20 hover:text-white active:scale-[0.98] md:inline-flex"
          >
            {isInitialLoading ? (
              <span
                className="h-3.5 w-20 animate-pulse rounded bg-white/10"
                aria-hidden="true"
              />
            ) : (
              <>
                <span
                  className={cn(
                    "h-1.5 w-1.5 shrink-0 rounded-full",
                    isMaintenance ? "bg-slate-400" : "bg-[#10B981]",
                  )}
                  aria-hidden="true"
                />
                <span className="text-white">
                  {operationalNodes}/{totalNodes}
                </span>
                <span>{isMaintenance ? "maintenance" : "online"}</span>
              </>
            )}
          </Link>

          <a
            href={VERTEX_LINKS.register}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl bg-white px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[#06070a] transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-sky-100 active:scale-[0.98] sm:px-3.5 sm:py-2 sm:text-sm"
          >
            Create free server
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-site-drawer"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-[#121826] text-white transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/20 hover:bg-[#1a2234] active:scale-[0.98] lg:hidden"
          >
            <span className="relative h-5 w-5" aria-hidden="true">
              <List
                size={20}
                weight="regular"
                className={cn(
                  "absolute inset-0 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  open
                    ? "scale-75 rotate-90 opacity-0"
                    : "scale-100 rotate-0 opacity-100",
                )}
              />
              <X
                size={20}
                weight="regular"
                className={cn(
                  "absolute inset-0 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  open
                    ? "scale-100 rotate-0 opacity-100"
                    : "scale-75 -rotate-90 opacity-0",
                )}
              />
            </span>
          </button>
        </div>
      </div>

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
              duration: reduced ? 0.01 : 0.3,
              ease: EASE_OUT_EXPO,
            }}
            className="pointer-events-auto fixed inset-0 z-40 flex min-h-[100dvh] flex-col bg-[#06070a]/96 px-5 pt-24 pb-8 backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-2">
                {MOBILE_NAV_LINKS.map((link, index) => {
                  const active =
                    pathname === link.href ||
                    Boolean(pathname?.startsWith(`${link.href}/`));
                  const delay = reduced ? 0 : Math.min(index * 0.05, 0.25);

                  return (
                    <motion.div
                      key={link.href}
                      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                      transition={{
                        duration: reduced ? 0.01 : 0.35,
                        delay,
                        ease: EASE_OUT_EXPO,
                      }}
                    >
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "title-2 flex items-center justify-between rounded-xl border px-4 py-3 transition-[color,background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                          active
                            ? "border-sky-400/35 bg-[#121826] text-white"
                            : "border-white/10 bg-[#0c1018] text-slate-300 hover:border-white/20 hover:text-white",
                        )}
                      >
                        <span>{link.label}</span>
                        {link.href === "/status" ? (
                          isInitialLoading ? (
                            <span
                              className="h-4 w-20 animate-pulse rounded bg-white/10"
                              aria-hidden="true"
                            />
                          ) : (
                            <span className="caption-4 flex items-center gap-2 font-mono tabular-nums text-slate-300">
                              <span
                                className={cn(
                                  "h-1.5 w-1.5 shrink-0 rounded-full",
                                  isMaintenance
                                    ? "bg-slate-400"
                                    : "bg-[#10B981]",
                                )}
                                aria-hidden="true"
                              />
                              <span className="text-white">
                                {operationalNodes}/{totalNodes}
                              </span>
                              <span>
                                {isMaintenance ? "maintenance" : "online"}
                              </span>
                            </span>
                          )
                        ) : (
                          <ArrowRight
                            size={16}
                            weight="regular"
                            className="text-slate-400"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <div className="border-t border-white/10 pt-5">
                <a
                  href={VERTEX_LINKS.register}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="button-md flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-[#06070a] transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-sky-100 active:scale-[0.98]"
                >
                  <span>Create free server</span>
                  <ArrowRight size={16} weight="regular" aria-hidden="true" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
