"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Maximize2,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import {
  BOLTS_RULES,
  PTERODACTYL_GUIDE_STEPS,
  VERTEX_LINKS,
} from "@/lib/vertex-data";
import {
  BrandIcon,
  CopyConfirmPill,
  FluidPillTabs,
  SpotlightSurface,
} from "./VertexWebGLPrimitives";

export function VertexV2Guides() {
  const [activeTab, setActiveTab] = useState<"pterodactyl" | "ssh" | "bolts">(
    "pterodactyl",
  );
  const [copiedChip, setCopiedChip] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  const handleCopy = async (val: string) => {
    try {
      await navigator.clipboard?.writeText(val);
    } catch {
      // ignore
    }
    setCopiedChip(val);
    window.setTimeout(() => setCopiedChip(null), 1800);
  };

  return (
    <>
      <section className="pt-32 md:pt-36 pb-14 border-b border-neutral-900">
        <div className="vx-container text-center max-w-[780px]">
          <span className="vx-section-tag mb-5">
            <BookOpen className="w-3.5 h-3.5 text-blue-400" />
            Operational Guides
          </span>
          <h1 className="vx-heading-hero vx-h1 mb-4">
            Real setup playbooks. Zero guesswork.
          </h1>
          <p className="text-[16px] text-neutral-400 leading-relaxed mb-8">
            Step-by-step walkthroughs modeled on our Panel docs—covering 1-click
            Pterodactyl over Cloudflare Tunnel, Zero-IPv4 SSH relays, and the
            72-hour BOLTs renewal policy.
          </p>

          <FluidPillTabs
            layoutId="guides-tabs"
            value={activeTab}
            onChange={setActiveTab}
            tabs={[
              {
                id: "pterodactyl",
                label: "Pterodactyl Tunnel",
                icon: <BrandIcon slug="pterodactyl" alt="Pterodactyl" className="w-4 h-4" />,
              },
              {
                id: "ssh",
                label: "Zero-IPv4 SSH",
                icon: <Terminal className="w-3.5 h-3.5 text-blue-400" />,
              },
              {
                id: "bolts",
                label: "BOLTs & 72h Policy",
                icon: <Zap className="w-3.5 h-3.5 text-amber-400" />,
              },
            ]}
          />
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="vx-container">
          {activeTab === "pterodactyl" && (
            <div id="pterodactyl" className="space-y-8 scroll-mt-28">
              {PTERODACTYL_GUIDE_STEPS.map((step) => (
                <SpotlightSurface key={step.id} className="p-6 md:p-8 space-y-6">
                  <div className="max-w-[760px]">
                    <div className="inline-flex items-center gap-2 text-[12px] font-medium text-blue-400 mb-2">
                      <span className="vx-mono px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/25">
                        STEP 0{step.stepNumber}
                      </span>
                      <span className="text-neutral-500">·</span>
                      <span className="text-neutral-400">
                        Cloudflare Zero Trust + Vertex Panel
                      </span>
                    </div>
                    <h2 className="text-[24px] md:text-[28px] font-semibold text-white tracking-[-0.02em] mb-2">
                      {step.title}
                    </h2>
                    <p className="text-[14.5px] text-neutral-400 mb-4">
                      {step.summary}
                    </p>
                    <ul className="space-y-2.5 list-none p-0 m-0 text-[14px] text-neutral-300">
                      {step.details.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {step.copyChips && step.copyChips.length > 0 && (
                      <div className="flex flex-wrap gap-2.5 mt-5">
                        {step.copyChips.map((chip) => (
                          <button
                            key={chip.value}
                            type="button"
                            onClick={() => handleCopy(chip.value)}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-neutral-800 bg-black hover:border-blue-500/50 text-left cursor-pointer transition-colors"
                          >
                            <span className="text-[11.5px] text-neutral-500">
                              {chip.label}:
                            </span>
                            <span className="vx-mono text-[12.5px] text-neutral-200">
                              {chip.value}
                            </span>
                            {copiedChip === chip.value ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 text-neutral-500" />
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Balanced Mixed-Aspect Click-to-Zoom Screenshots (Matching Panel Guide!) */}
                  <div
                    className={`grid grid-cols-1 items-start gap-5 ${
                      step.images.length === 1
                        ? "max-w-[780px]"
                        : step.images.length === 2
                          ? "md:grid-cols-2"
                          : "md:grid-cols-3"
                    }`}
                  >
                    {step.images.map((img) => (
                      <figure
                        key={img.src}
                        className="rounded-2xl border border-neutral-800 bg-neutral-950 overflow-hidden m-0"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({
                              src: img.src,
                              alt: img.alt,
                              caption: img.caption,
                            })
                          }
                          className="group relative block w-full bg-black p-2.5 cursor-zoom-in border-0 text-left"
                          aria-label={`Zoom image: ${img.alt}`}
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            className="w-full max-h-[280px] object-contain rounded-xl border border-neutral-900 bg-[#05060a] transition-transform duration-200 group-hover:scale-[1.01]"
                          />
                          <span className="pointer-events-none absolute top-4 right-4 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-black/85 border border-neutral-700 text-[11px] text-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Maximize2 className="w-3 h-3" />
                            Zoom
                          </span>
                        </button>
                        <figcaption className="px-4 py-3 text-[12.5px] text-neutral-400 border-t border-neutral-800/90">
                          {img.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </SpotlightSurface>
              ))}
            </div>
          )}

          {activeTab === "ssh" && (
            <div id="ssh" className="max-w-[880px] mx-auto scroll-mt-28">
              <SpotlightSurface className="p-6 md:p-9 space-y-6">
                <div>
                  <span className="vx-section-tag mb-4">
                    <Terminal className="w-3.5 h-3.5 text-blue-400" />
                    Zero-IPv4 Access
                  </span>
                  <h2 className="vx-heading-gradient vx-h2 mb-3">
                    4-Layer Terminal Access Without Public IPv4
                  </h2>
                  <p className="text-[15px] text-neutral-400 leading-relaxed">
                    Free BOLTs KVM servers run over Zero-IPv4 NAT with four
                    independent shell pathways so you always have root access.
                  </p>
                </div>

                <CopyConfirmPill value={`ssh ${VERTEX_LINKS.sshHost}`} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {[
                    {
                      title: "1. sish SSH Relay",
                      desc: "Connect directly via ssh.vertexnodes.top using your Panel-issued VM username and password.",
                    },
                    {
                      title: "2. 7-Layer tmate Auto-Repair",
                      desc: "Background watchdog heals dropped tmate sockets automatically across network changes.",
                    },
                    {
                      title: "3. sshx Collaborative Shell",
                      desc: "Spin up instant encrypted web-terminal links straight from your instance.",
                    },
                    {
                      title: "4. Proxmox Browser noVNC",
                      desc: "Out-of-band hypervisor console inside Vertex Panel works even if networking is misconfigured.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-neutral-800 bg-black p-4"
                    >
                      <h3 className="text-[15px] font-semibold text-white mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-[13.5px] text-neutral-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </SpotlightSurface>
            </div>
          )}

          {activeTab === "bolts" && (
            <div id="bolts" className="max-w-[880px] mx-auto scroll-mt-28">
              <SpotlightSurface className="p-6 md:p-9 space-y-6">
                <div>
                  <span className="vx-section-tag mb-4">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    Free Tier Sustainability
                  </span>
                  <h2 className="vx-heading-gradient vx-h2 mb-3">
                    BOLTs Economy &amp; 72-Hour Renewal Policy
                  </h2>
                  <p className="text-[15px] text-neutral-400 leading-relaxed">
                    Clear, transparent rules that keep free Ryzen 9 bare-metal
                    compute online without surprise terminations.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      title: `${BOLTS_RULES.accountCap.toLocaleString()} BOLTs Account Cap`,
                      detail: `Non-transferable balance cap enough for VPS Enterprise (96 GB RAM). Max ${BOLTS_RULES.maxActiveFreeInstances} active free VMs per user.`,
                    },
                    {
                      title: `${BOLTS_RULES.activityCheckHours}-Hour Activity Check`,
                      detail: `Complete 1 Shrinkme + Cloudflare Turnstile link every ${BOLTS_RULES.activityCheckHours}h to keep your free server running.`,
                    },
                    {
                      title: `${BOLTS_RULES.graceWindowMinutes}-Minute Grace Window`,
                      detail: `When a timer hits 0, you have ${BOLTS_RULES.graceWindowMinutes} minutes before suspension; suspended VMs recover via ${BOLTS_RULES.reactivationLinksRequired} links.`,
                    },
                    {
                      title: `${BOLTS_RULES.suspensionDeletionDays}-Day Recovery Limit`,
                      detail: `Suspended VMs stay recoverable for ${BOLTS_RULES.suspensionDeletionDays} days before permanent Proxmox storage purge. Monthly cycle is ${BOLTS_RULES.billingCycleDays} days.`,
                    },
                  ].map((rule) => (
                    <div
                      key={rule.title}
                      className="rounded-xl border border-neutral-800 bg-black p-4"
                    >
                      <div className="flex items-center gap-2 text-[14.5px] font-semibold text-white mb-1.5">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                        {rule.title}
                      </div>
                      <p className="text-[13.5px] text-neutral-400 leading-relaxed">
                        {rule.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-[13.5px] text-neutral-400">
                    Need zero 72h checks and a dedicated public IPv4?
                  </span>
                  <a
                    href={VERTEX_LINKS.panel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vx-btn-primary vx-btn-primary-sm"
                  >
                    Open Vertex Panel
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </SpotlightSurface>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-5xl w-full rounded-2xl border border-neutral-800 bg-neutral-950 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-neutral-800">
              <span className="text-[14px] font-medium text-white">
                {lightbox.caption}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="w-8 h-8 rounded-full border border-neutral-800 bg-neutral-900 text-neutral-300 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-black flex items-center justify-center">
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="max-h-[78vh] w-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
