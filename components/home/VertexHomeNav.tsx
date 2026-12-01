"use client";

import { List, X } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { VERTEX_LINKS } from "@/lib/vertex-data";
import { VertexMark } from "@/components/vertex-logo";

const NAV_LINKS = [
  { href: "/plans", label: "Plans" },
  { href: "/apps", label: "Apps" },
  { href: "/resellers", label: "Resellers" },
  { href: "/guides", label: "Guides" },
  { href: "/faq", label: "FAQ" },
] as const;

export function VertexHomeNav() {
  const headerRef = useRef<HTMLElement | null>(null);
  const [solid, setSolid] = useState(false);
  const [onLight, setOnLight] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let ticking = false;

    const evaluateTone = () => {
      ticking = false;
      const hd = headerRef.current;
      if (!hd) return;
      setSolid(window.scrollY > 12);

      const sampleY = Math.min(hd.offsetHeight / 2 || 36, window.innerHeight - 1);
      const w = window.innerWidth;
      const sampleXs = [w * 0.2, w * 0.5, w * 0.8];

      let lightVotes = 0;
      for (const x of sampleXs) {
        const stack = document.elementsFromPoint(x, sampleY);
        const target = stack.find((el) => !hd.contains(el));
        for (let node: Element | null | undefined = target; node && node.nodeType === 1; node = node.parentElement) {
          if (node instanceof HTMLElement && node.dataset.hdTone) {
            if (node.dataset.hdTone === "light") lightVotes++;
            break;
          }
          if (node.classList.contains("on-light") || node.classList.contains("on-light-alt")) {
            lightVotes++;
            break;
          }
        }
      }
      setOnLight(lightVotes >= 2);
    };

    const queue = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(evaluateTone);
      }
    };

    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue, { passive: true });
    evaluateTone();

    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "vh-hd",
        solid && "is-solid",
        onLight && !mobileOpen && "on-light",
      )}
    >
      <div className="mx-auto flex h-[84px] w-full max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-6">
        <div className="flex items-center gap-12">
          <Link
            href="/"
            aria-label="Vertex Nodes home"
            className="inline-flex shrink-0 items-center gap-3 select-none transition-opacity hover:opacity-85"
          >
            <VertexMark
              className={cn(
                "h-6 w-6 transition-colors",
                onLight && !mobileOpen ? "text-[#141414]" : "text-white",
              )}
            />
            <span
              className={cn(
                "text-lg font-bold tracking-wide uppercase transition-colors",
                onLight && !mobileOpen ? "text-[#141414]" : "text-white",
              )}
            >
              Vertex
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-[15px] font-medium transition-colors duration-200",
                  onLight
                    ? "text-[#4a4a4a] hover:text-[#141414]"
                    : "text-white/55 hover:text-white",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={VERTEX_LINKS.panel}
            target="_blank"
            rel="noopener noreferrer"
            className="vh-btn-primary px-6 py-2.5 text-sm"
          >
            Open Panel
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={cn(
              "inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition-colors lg:hidden",
              onLight && !mobileOpen
                ? "border-black/15 bg-white text-[#141414]"
                : "border-white/15 bg-white/[0.06] text-white",
            )}
          >
            {mobileOpen ? <X size={20} /> : <List size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 top-[84px] bottom-0 z-50 flex flex-col justify-between bg-[#07080d]/98 px-6 py-8 backdrop-blur-xl lg:hidden"
        >
          <nav className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-4 text-center text-lg font-medium text-white/90 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <a
            href={VERTEX_LINKS.panelRegister}
            target="_blank"
            rel="noopener noreferrer"
            className="vh-btn-primary w-full py-3.5 text-center text-sm"
          >
            Deploy Free VPS
          </a>
        </div>
      )}
    </header>
  );
}
