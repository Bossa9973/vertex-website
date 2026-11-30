"use client";

import { Check, CheckCircle, Copy, TerminalWindow } from "@phosphor-icons/react";
import Image from "next/image";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { cn } from "@/lib/utils";
import { VERTEX_LINKS } from "@/lib/vertex-data";

interface OutcomeBullet {
  title: string;
  detail: string;
}

const OUTCOME_BULLETS: readonly OutcomeBullet[] = [
  {
    title: "No more out of memory crashes",
    detail:
      "Start at 13 GB DDR4 ECC and scale to 96 GB so heavy Minecraft modpacks, Rust worlds, and databases stay online.",
  },
  {
    title: "Launch Pterodactyl in one click",
    detail:
      "QEMU Guest Agent installs Nginx, MariaDB, Redis, Panel, Wings, and cloudflared automatically from the deploy screen.",
  },
  {
    title: "Full root access behind NAT",
    detail:
      "Open a root shell immediately over outbound SSH, tmate, sshx, or built in Proxmox noVNC without port forwarding.",
  },
  {
    title: "Upgrade when you need public ports",
    detail:
      "Move to dedicated IPv4 tiers from $14 a month in crypto with unrestricted ports and zero 72 hour activity checks.",
  },
];

interface ShowcaseTab {
  id: "installing" | "ready";
  label: string;
  src: string;
  alt: string;
  caption: string;
}

const SHOWCASE_TABS: readonly ShowcaseTab[] = [
  {
    id: "installing",
    label: "Live installer",
    src: "/images/guides/pterodactyl/deploy-status-installing.jpg",
    alt: "Vertex Panel live Pterodactyl installation log streaming progress",
    caption:
      "QEMU Guest Agent streams every bootstrap milestone directly to your dashboard.",
  },
  {
    id: "ready",
    label: "Ready credentials",
    src: "/images/guides/pterodactyl/deploy-status-ready.jpg",
    alt: "Vertex Panel deployment ready state displaying admin credentials",
    caption:
      "Once bootstrap finishes, admin URLs and login credentials appear in panel and Discord.",
  },
];

const SSH_COMMAND = `ssh ${VERTEX_LINKS.sshHost}`;

export function OutcomeBenefitsBand() {
  const [activeTabId, setActiveTabId] = useState<ShowcaseTab["id"]>("installing");
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeTab =
    SHOWCASE_TABS.find((tab) => tab.id === activeTabId) ?? SHOWCASE_TABS[0];

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(SSH_COMMAND);
      setCopied(true);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % SHOWCASE_TABS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + SHOWCASE_TABS.length) % SHOWCASE_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = SHOWCASE_TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const target = SHOWCASE_TABS[nextIndex];
      setActiveTabId(target.id);
      tabRefs.current[target.id]?.focus();
    }
  };

  return (
    <section
      aria-labelledby="outcome-benefits-heading"
      className="relative overflow-x-hidden bg-black py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="blueprint-grid absolute inset-0 opacity-60" />
        <div className="grain absolute inset-0 opacity-[0.04]" />
      </div>

      <div className="container-page relative z-10">
        <ScrollReveal>
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Outcome Bullets & SSH Command Copy */}
            <div className="min-w-0 lg:col-span-5">
              <h2
                id="outcome-benefits-heading"
                className="heading-2 text-white"
              >
                From zero setup to live panel in minutes
              </h2>
              <p className="body-3 mt-4 text-neutral-400">
                Skip manual reverse proxies and firewall guesswork. Provision
                production workloads directly from Vertex Panel.
              </p>

              <ul className="mt-8 space-y-6">
                {OUTCOME_BULLETS.map((bullet) => (
                  <li key={bullet.title} className="flex items-start gap-3">
                    <CheckCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                      weight="fill"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <h3 className="title-4 text-white">{bullet.title}</h3>
                      <p className="body-4 mt-1 text-neutral-400">
                        {bullet.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Outbound Zero IPv4 SSH Command Chip */}
              <div className="panel-surface mt-8 rounded-2xl p-2">
                <div className="panel-well flex flex-wrap items-center justify-between gap-3 rounded-lg p-3 sm:px-4">
                  <div className="flex min-w-0 items-center gap-2">
                    <TerminalWindow
                      className="h-4 w-4 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <code className="caption-2 font-mono break-words text-neutral-200">
                      {SSH_COMMAND}
                    </code>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyCommand}
                    aria-label="Copy SSH command"
                    className="panel-btn-secondary button-sm inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3 py-2 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/25 hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy
                          className="h-4 w-4 shrink-0 text-neutral-300"
                          aria-hidden="true"
                        />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <span className="sr-only" aria-live="polite">
                  {copied ? "SSH command copied to clipboard" : ""}
                </span>
              </div>
            </div>

            {/* Right Column: Clean Browser-Framed Showcase (Zero macOS Dots) */}
            <div className="min-w-0 lg:col-span-7">
              <div className="panel-surface rounded-2xl p-2">
                {/* Clean Browser Bar with Interactive Switch */}
                <div className="flex flex-col gap-3 rounded-lg p-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
                  <div className="panel-well min-w-0 rounded-lg px-3 py-2">
                    <span className="caption-4 font-mono break-words text-neutral-300">
                      dash.vertexnodes.top
                    </span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Deployment status preview"
                    className="grid grid-cols-2 gap-2 rounded-2xl border border-white/[0.1] bg-black/70 p-2 sm:inline-flex"
                  >
                    {SHOWCASE_TABS.map((tab, index) => {
                      const isSelected = tab.id === activeTab.id;
                      return (
                        <button
                          key={tab.id}
                          ref={(el) => {
                            tabRefs.current[tab.id] = el;
                          }}
                          type="button"
                          role="tab"
                          id={`showcase-tab-${tab.id}`}
                          aria-selected={isSelected}
                          aria-controls="showcase-tabpanel"
                          tabIndex={isSelected ? 0 : -1}
                          onClick={() => setActiveTabId(tab.id)}
                          onKeyDown={(e) => handleTabKeyDown(e, index)}
                          className={cn(
                            "button-sm cursor-pointer rounded-lg px-3 py-2 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400",
                            isSelected
                              ? "border border-blue-400/50 bg-gradient-to-t from-blue-600 to-blue-500 text-white"
                              : "text-neutral-400 hover:text-white",
                          )}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Screenshot Frame */}
                <div
                  role="tabpanel"
                  id="showcase-tabpanel"
                  aria-labelledby={`showcase-tab-${activeTab.id}`}
                  className="panel-well mt-2 overflow-hidden rounded-lg p-2"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#05070b]">
                    <Image
                      src={activeTab.src}
                      alt={activeTab.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-contain object-top"
                    />
                  </div>
                </div>

                <div className="px-4 py-3">
                  <p className="caption-2 text-neutral-400">
                    {activeTab.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
