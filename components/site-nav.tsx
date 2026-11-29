"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { SITE_NAV_LINKS, VERTEX_LINKS } from "@/lib/vertex-data";
import { ThemeSwitcher } from "./theme-switcher";
import { VertexLogo } from "./vertex-logo";
import styles from "./site-nav.module.css";

export function SiteNav() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;

  const setOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setOpenForPath((prevPath) => {
      const currentlyOpen = prevPath === pathname;
      const shouldOpen = typeof next === "function" ? next(currentlyOpen) : next;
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
    <header className={styles.nav} data-open={open ? "true" : undefined}>
      <div className={styles.bar}>
        <Link
          href="/"
          aria-label="Vertex Nodes home"
          className="group inline-flex shrink-0 items-center rounded-inset text-text focus-visible:outline-accent"
        >
          <VertexLogo />
        </Link>

        <nav aria-label="Primary" className={styles.desktopLinks}>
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
                  "rounded-capsule px-3.5 py-1.5 text-[14px] font-medium tracking-[-0.01em] transition-colors",
                  active
                    ? "bg-surface text-text shadow-[inset_0_0_0_1px_var(--v-line-strong)]"
                    : "text-muted hover:bg-surface/65 hover:text-text",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeSwitcher align="right" />

          <a
            href={VERTEX_LINKS.panel}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center gap-1.5 rounded-capsule bg-accent px-4 text-[13.5px] font-semibold text-accent-contrast shadow-[0_0_24px_-6px_var(--v-glow-primary)] transition-all hover:brightness-110 active:scale-[0.98] sm:inline-flex"
          >
            <span>Open Panel</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-site-drawer"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className={cn(
              styles.menuButton,
              "h-9 w-9 cursor-pointer items-center justify-center rounded-capsule border border-line bg-plate/80 text-text backdrop-blur-md transition-colors hover:border-line-strong",
            )}
          >
            {open ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {open && (
        <div
          id="mobile-site-drawer"
          className="border-b border-line bg-plate/95 px-5 pt-3 pb-6 shadow-2xl backdrop-blur-2xl"
        >
          <nav aria-label="Mobile Navigation" className="container-page flex flex-col gap-1 px-0">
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
                    "flex items-center justify-between rounded-row px-3.5 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-surface text-text shadow-[inset_0_0_0_1px_var(--v-line-strong)]"
                      : "text-muted hover:bg-surface/70 hover:text-text",
                  )}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}

            <div className="mt-3 grid grid-cols-1 gap-2 border-t border-line pt-4 sm:grid-cols-2">
              <a
                href={VERTEX_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-control bg-accent px-4 text-sm font-semibold text-accent-contrast"
              >
                <span>Open Panel</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={VERTEX_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-control border border-line bg-surface px-4 text-sm font-semibold text-text"
              >
                <span>Join Discord</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
