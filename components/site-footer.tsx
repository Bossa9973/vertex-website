"use client";

import { Check, Copy } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { VERTEX_LINKS } from "@/lib/vertex-data";
import { VertexLogo } from "./vertex-logo";

const TOP_ROUTES = [
  { label: "Plans", href: "/plans" },
  { label: "Apps", href: "/apps" },
  { label: "Status", href: "/status" },
  { label: "Resellers", href: "/resellers" },
  { label: "Guides", href: "/guides" },
  { label: "FAQ", href: "/faq" },
] as const;

const LEGAL_LINKS = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
] as const;

export function SiteFooter() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const timerRef = useRef<number | null>(null);
  const sshCommand = `ssh ${VERTEX_LINKS.sshHost}`;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopySsh = async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(sshCommand);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }

    timerRef.current = window.setTimeout(() => {
      setCopyState("idle");
    }, 3000);
  };

  return (
    <footer className="border-t border-white/[0.09] bg-[#06070a] text-[#f8fafc]">
      <div className="container-page py-8 sm:py-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/"
              aria-label="Vertex Nodes home"
              className="inline-flex items-center rounded-lg py-1 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-85 active:scale-[0.98]"
            >
              <VertexLogo />
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopySsh}
                aria-label={`Copy SSH command ${sshCommand}`}
                className="caption-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-[#0c1018] px-3 py-1.5 font-mono text-slate-200 transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/20 hover:bg-[#121826] active:scale-[0.98]"
              >
                <span className="select-all">{sshCommand}</span>
                {copyState === "copied" ? (
                  <Check
                    size={14}
                    weight="regular"
                    className="text-emerald-400"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy
                    size={14}
                    weight="regular"
                    className="text-slate-400"
                    aria-hidden="true"
                  />
                )}
              </button>

              {copyState !== "idle" && (
                <span aria-live="polite" className="caption-4 text-slate-400">
                  {copyState === "copied"
                    ? "Copied"
                    : "Select and copy command manually"}
                </span>
              )}
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-5 sm:gap-6"
          >
            {TOP_ROUTES.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="title-4 rounded-lg py-1 text-slate-300/75 transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white active:scale-[0.98]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
          <p className="caption-5 text-slate-400">
            © 2026 Vertex Nodes. Bare-metal AMD Ryzen 9 5950X · Proxmox VE KVM.
          </p>

          <nav
            aria-label="Footer legal"
            className="flex flex-wrap items-center gap-6"
          >
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="caption-4 rounded-lg py-1 text-slate-400 transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white active:scale-[0.98]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
