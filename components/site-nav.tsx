"use client";

import { List, X } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn } from "@/lib/utils";
import { VERTEX_LINKS } from "@/lib/vertex-data";
import { VertexMark } from "./vertex-logo";

const NAV_LINKS = [
  { href: "/plans", label: "Plans" },
  { href: "/apps", label: "Apps" },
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

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenForPath(null);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const statusText = `${operationalNodes}/${totalNodes} Nodes`;
  const statusAriaLabel = `${operationalNodes} of ${totalNodes} nodes ${
    isMaintenance ? "in maintenance" : "online"
  }`;

  return (
    <header className="sticky top-0 z-50 h-16 w-full border-b border-white/[0.08] bg-[#06070B]/85 backdrop-blur-md">
      <div className="mx-auto grid h-full max-w-7xl grid-cols-[1fr_auto] items-center px-6 md:grid-cols-[1fr_auto_1fr]">
        {/* Left: Brand */}
        <Link
          href="/"
          aria-label="Vertex home"
          onClick={() => setOpen(false)}
          className="inline-flex w-fit shrink-0 items-center gap-2.5 text-white transition-opacity hover:opacity-85"
        >
          <VertexMark className="h-5 w-5 text-white" />
          <span className="text-[15px] font-semibold tracking-tight text-white">
            Vertex
          </span>
        </Link>

        {/* Center: Nav Links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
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
                  "text-[13.5px] font-medium transition-colors",
                  active ? "text-white" : "text-zinc-400 hover:text-white",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Status + CTA + Mobile Trigger */}
        <div className="flex items-center justify-end gap-3">
          <Link
            href="/status"
            aria-label={statusAriaLabel}
            className="hidden h-8 items-center gap-2 whitespace-nowrap rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 font-mono text-[12px] tabular-nums text-zinc-300 transition hover:border-white/15 hover:text-white sm:inline-flex"
          >
            <span
              className={cn(
                "h-1.5 w-1.5 shrink-0 rounded-full",
                isMaintenance ? "bg-amber-400" : "bg-emerald-400",
              )}
              aria-hidden="true"
            />
            <span>{statusText}</span>
          </Link>

          <a
            href={VERTEX_LINKS.panel}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 items-center whitespace-nowrap rounded-lg bg-blue-600 px-4 text-[13px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition hover:bg-blue-500"
          >
            Open Panel
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-site-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.03] text-zinc-300 transition hover:border-white/15 hover:text-white md:hidden"
          >
            {open ? (
              <X size={18} weight="regular" aria-hidden="true" />
            ) : (
              <List size={18} weight="regular" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown (< md) */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-site-menu"
            role="region"
            aria-label="Mobile navigation"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{
              duration: reduced ? 0.01 : 0.18,
              ease: EASE_OUT_EXPO,
            }}
            className="absolute inset-x-0 top-full z-40 border-b border-white/[0.08] bg-[#06070B]/95 backdrop-blur-md md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4"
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
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-md px-3 py-2.5 text-[14px] font-medium transition-colors",
                      active
                        ? "bg-white/[0.06] text-white"
                        : "text-zinc-400 hover:bg-white/[0.04] hover:text-white",
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="mt-3 flex flex-col gap-2.5 border-t border-white/[0.08] pt-4">
                <Link
                  href="/status"
                  aria-label={statusAriaLabel}
                  onClick={() => setOpen(false)}
                  className="flex h-9 items-center justify-between rounded-md border border-white/[0.08] bg-white/[0.03] px-3 font-mono text-[12px] tabular-nums text-zinc-300 transition hover:border-white/15 hover:text-white"
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={cn(
                        "h-1.5 w-1.5 shrink-0 rounded-full",
                        isMaintenance ? "bg-amber-400" : "bg-emerald-400",
                      )}
                      aria-hidden="true"
                    />
                    <span>{statusText}</span>
                  </span>
                  <span className="text-zinc-500">Status</span>
                </Link>

                <a
                  href={VERTEX_LINKS.panel}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-full items-center justify-center rounded-lg bg-blue-600 px-4 text-[13px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition hover:bg-blue-500"
                >
                  Open Panel
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
