"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CloseIcon, ConsoleIcon, MenuIcon } from "@/components/icons";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    let scrollFrame = 0;

    const measureScroll = () => {
      scrollFrame = 0;
      const progress = progressRef.current;
      if (!progress) return;
      const pageHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = Math.min(
        1,
        Math.max(0, window.scrollY / Math.max(1, pageHeight)),
      );
      progress.style.transform = `scaleX(${ratio})`;
    };

    const queueScroll = () => {
      if (!scrollFrame) {
        scrollFrame = requestAnimationFrame(measureScroll);
      }
    };

    window.addEventListener("scroll", queueScroll, { passive: true });
    const ro = new ResizeObserver(queueScroll);
    ro.observe(document.body);
    measureScroll();

    return () => {
      window.removeEventListener("scroll", queueScroll);
      ro.disconnect();
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
    };
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <span
          ref={progressRef}
          className="reading-progress"
          aria-hidden="true"
        />
        <div className="shell navrow">
          <Link className="wordmark" href="/" aria-label="Vertex home">
            <img src="/mark.png" alt="" />
            Vertex
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#platform">Platform</a>
            <a href="#credits">Credits</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="nav-actions">
            <a className="btn dark" href="https://dash.vertexnodes.top">
              <ConsoleIcon />
              Dashboard
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="mobile-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
        <div
          className="mobile-nav-shell"
          data-open={menuOpen}
          aria-hidden={!menuOpen}
          inert={!menuOpen}
        >
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            onClick={() => setMenuOpen(false)}
          >
            <a href="#platform">Platform</a>
            <a href="#credits">Credits</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
      </header>
    </>
  );
}
