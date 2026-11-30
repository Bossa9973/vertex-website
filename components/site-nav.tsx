"use client";

import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn } from "@/lib/utils";
import { SITE_NAV_LINKS, VERTEX_LINKS } from "@/lib/vertex-data";
import { VertexLogo } from "./vertex-logo";

export function SiteNav() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;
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
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-black">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        {/* Left: Vertex Brand Mark */}
        <Link
          href="/"
          aria-label="Vertex Nodes home"
          className="inline-flex shrink-0 items-center rounded-xl py-1 text-white transition-opacity hover:opacity-85"
        >
          <VertexLogo />
        </Link>

        {/* Center: Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden h-full items-center gap-1 lg:flex"
        >
          {SITE_NAV_LINKS.map((link) => {
            const active =
              pathname === link.href ||
              Boolean(pathname?.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-full items-center border-b-2 px-3 text-sm font-medium transition-colors",
                  active
                    ? "border-blue-500 text-white"
                    : "border-transparent text-neutral-400 hover:text-white",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Live Node Status + Sign in + Open Panel */}
        <div className="flex shrink-0 items-center gap-3.5">
          <Link
            href="/status"
            aria-label={`${operationalNodes} of ${totalNodes} nodes online`}
            className="hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-black px-3 py-1.5 text-xs text-neutral-300 transition-colors hover:border-white/20 hover:text-white sm:inline-flex"
          >
            <span className="font-mono tabular-nums text-white">
              {operationalNodes}/{totalNodes}
            </span>
            <span
              className={
                isMaintenance ? "text-amber-400" : "text-emerald-400"
              }
            >
              {isMaintenance ? "maintenance" : "online"}
            </span>
          </Link>

          <a
            href={VERTEX_LINKS.panelLogin}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-sm font-medium text-neutral-300 transition-colors hover:text-white sm:inline-flex"
          >
            Sign in
          </a>

          <a
            href={VERTEX_LINKS.panel}
            target="_blank"
            rel="noopener noreferrer"
            className="panel-cta hidden h-9 items-center justify-center rounded-xl px-4 text-sm font-medium transition-all hover:brightness-110 active:scale-[0.98] sm:inline-flex"
          >
            Open Panel
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-site-drawer"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/[0.08] bg-black text-neutral-200 transition-colors hover:border-white/20 hover:text-white lg:hidden"
          >
            {open ? (
              <XMarkIcon className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Bars3Icon className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {open && (
        <div
          id="mobile-site-drawer"
          className="border-t border-white/[0.08] bg-black pt-3 pb-6 lg:hidden"
        >
          <nav
            aria-label="Mobile Navigation"
            className="container-page flex flex-col gap-1"
          >
            {SITE_NAV_LINKS.map((link) => {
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
                    "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "border-l-2 border-blue-500 bg-neutral-950 text-white"
                      : "text-neutral-400 hover:bg-neutral-950 hover:text-white",
                  )}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}

            <Link
              href="/status"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-between rounded-xl border border-white/[0.08] bg-black px-3.5 py-2.5 text-sm transition-colors hover:border-white/20"
            >
              <span className="font-medium text-neutral-300">Live Node Status</span>
              <span className="flex items-center gap-2 font-mono text-xs tabular-nums">
                <span className="text-white">
                  {operationalNodes}/{totalNodes}
                </span>
                <span
                  className={
                    isMaintenance ? "text-amber-400" : "text-emerald-400"
                  }
                >
                  {isMaintenance ? "maintenance" : "online"}
                </span>
              </span>
            </Link>

            <div className="mt-3 grid grid-cols-1 gap-2 border-t border-white/[0.08] pt-4 sm:grid-cols-2">
              <a
                href={VERTEX_LINKS.panelLogin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="panel-btn-secondary inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-medium transition-colors hover:border-white/20"
              >
                Sign in
              </a>
              <a
                href={VERTEX_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="panel-cta inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-medium transition-all hover:brightness-110"
              >
                Open Panel
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
