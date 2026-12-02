"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Maximize2, X } from "lucide-react";
import {
  BOLTS_RULES,
  PTERODACTYL_GUIDE_STEPS,
  VERTEX_LINKS,
} from "@/lib/vertex-data";
import {
  CopyConfirmPill,
  FluidPillTabs,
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
      <section className="p-6 md:p-10 border-b border-[rgba(255,255,255,0.08)]">
        <div className="max-w-[740px]">
          <span className="eyebrow-tag">OPERATIONAL GUIDES</span>
          <h1 className="vx-heading-hero vx-h1 mb-4">
            Real setup playbooks. Zero guesswork.
          </h1>
          <p className="text-[15.5px] text-[#A1A1AA] leading-relaxed mb-7">
            Step-by-step walkthroughs modeled on our Panel docs—covering 1-click
            Pterodactyl over Cloudflare Tunnel, Zero-IPv4 SSH relays, and the
            72-hour BOLTs renewal policy.
          </p>

          <FluidPillTabs
            value={activeTab}
            onChange={setActiveTab}
            tabs={[
              { id: "pterodactyl", label: "Pterodactyl Tunnel" },
              { id: "ssh", label: "Zero-IPv4 SSH" },
              { id: "bolts", label: "BOLTs & 72h Policy" },
            ]}
          />
        </div>
      </section>

      <section>
        {activeTab === "pterodactyl" && (
          <div id="pterodactyl" className="divide-y divide-[rgba(255,255,255,0.08)] scroll-mt-28">
            {PTERODACTYL_GUIDE_STEPS.map((step) => (
              <div key={step.id} className="p-6 md:p-10 space-y-6 bg-[#060607]">
                <div className="max-w-[760px]">
                  <span className="eyebrow-tag">
                    STEP 0{step.stepNumber} · CLOUDFLARE ZERO TRUST + PANEL
                  </span>
                  <h2 className="text-[22px] md:text-[26px] font-semibold text-[#F4F4F5] tracking-[-0.02em] mb-2">
                    {step.title}
                  </h2>
                  <p className="text-[14.5px] text-[#A1A1AA] mb-4">
                    {step.summary}
                  </p>
                  <ul className="space-y-2 list-none p-0 m-0 text-[14px] text-[#E4E4E7]">
                    {step.details.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="vx-mono text-[#71717A] select-none">—</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {step.copyChips && step.copyChips.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-5">
                      {step.copyChips.map((chip) => (
                        <button
                          key={chip.value}
                          type="button"
                          onClick={() => handleCopy(chip.value)}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[4px] border border-[rgba(255,255,255,0.12)] bg-[#0B0B0D] hover:border-[rgba(255,255,255,0.28)] text-left cursor-pointer transition-colors"
                        >
                          <span className="vx-mono text-[11px] text-[#71717A]">
                            {chip.label}:
                          </span>
                          <span className="vx-mono text-[12px] text-[#F4F4F5]">
                            {chip.value}
                          </span>
                          {copiedChip === chip.value ? (
                            <Check className="w-3.5 h-3.5 text-[#F4F4F5]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-[#71717A]" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div
                  className={`grid grid-cols-1 items-start gap-[1px] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.08)] ${
                    step.images.length === 1
                      ? "max-w-[780px]"
                      : step.images.length === 2
                        ? "md:grid-cols-2"
                        : "md:grid-cols-3"
                  }`}
                >
                  {step.images.map((img) => (
                    <figure key={img.src} className="bg-[#0B0B0D] m-0">
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            src: img.src,
                            alt: img.alt,
                            caption: img.caption,
                          })
                        }
                        className="group relative block w-full bg-[#060607] p-2 cursor-zoom-in border-0 text-left"
                        aria-label={`Zoom image: ${img.alt}`}
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="w-full max-h-[280px] object-contain bg-[#060607] transition-opacity duration-150 group-hover:opacity-90"
                        />
                        <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-[4px] bg-[#060607]/90 border border-[rgba(255,255,255,0.16)] vx-mono text-[10.5px] uppercase text-[#F4F4F5] opacity-0 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-3 h-3" />
                          Zoom
                        </span>
                      </button>
                      <figcaption className="px-4 py-3 text-[12.5px] text-[#A1A1AA] border-t border-[rgba(255,255,255,0.08)]">
                        {img.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "ssh" && (
          <div id="ssh" className="p-6 md:p-10 space-y-6 bg-[#060607] scroll-mt-28">
            <div className="max-w-[760px]">
              <span className="eyebrow-tag">ZERO-IPV4 ACCESS</span>
              <h2 className="vx-heading-gradient vx-h2 mb-3">
                4-Layer Terminal Access Without Public IPv4
              </h2>
              <p className="text-[15px] text-[#A1A1AA] leading-relaxed mb-5">
                Free BOLTs KVM servers run over Zero-IPv4 NAT with four
                independent shell pathways so you always have root access.
              </p>
              <CopyConfirmPill value={`ssh ${VERTEX_LINKS.sshHost}`} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.08)]">
              {[
                {
                  title: "01 / sish SSH Relay",
                  desc: "Connect directly via ssh.vertexnodes.top using your Panel-issued VM username and password.",
                },
                {
                  title: "02 / 7-Layer tmate Auto-Repair",
                  desc: "Background watchdog heals dropped tmate sockets automatically across network changes.",
                },
                {
                  title: "03 / sshx Collaborative Shell",
                  desc: "Spin up instant encrypted web-terminal links straight from your instance.",
                },
                {
                  title: "04 / Proxmox Browser noVNC",
                  desc: "Out-of-band hypervisor console inside Vertex Panel works even if networking is misconfigured.",
                },
              ].map((item) => (
                <div key={item.title} className="bg-[#0B0B0D] p-5">
                  <h3 className="vx-mono text-[13px] font-semibold text-[#F4F4F5] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] text-[#A1A1AA] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "bolts" && (
          <div id="bolts" className="p-6 md:p-10 space-y-6 bg-[#060607] scroll-mt-28">
            <div className="max-w-[760px]">
              <span className="eyebrow-tag">FREE TIER SUSTAINABILITY</span>
              <h2 className="vx-heading-gradient vx-h2 mb-3">
                BOLTs Economy &amp; 72-Hour Renewal Policy
              </h2>
              <p className="text-[15px] text-[#A1A1AA] leading-relaxed">
                Clear, transparent rules that keep free Ryzen 9 bare-metal
                compute online without surprise terminations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.08)]">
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
                <div key={rule.title} className="bg-[#0B0B0D] p-5">
                  <div className="text-[14.5px] font-semibold text-[#F4F4F5] mb-1.5">
                    {rule.title}
                  </div>
                  <p className="text-[13.5px] text-[#A1A1AA] leading-relaxed">
                    {rule.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[rgba(255,255,255,0.08)] flex flex-wrap items-center justify-between gap-4">
              <span className="text-[13.5px] text-[#A1A1AA]">
                Need zero 72h checks and a dedicated public IPv4?
              </span>
              <a
                href={VERTEX_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary vx-btn-primary-sm"
              >
                Open Vertex Panel
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-5xl w-full rounded-[4px] border border-[rgba(255,255,255,0.16)] bg-[#0B0B0D] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[rgba(255,255,255,0.08)]">
              <span className="vx-mono text-[12px] text-[#E4E4E7]">
                {lightbox.caption}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="w-7 h-7 rounded-[4px] border border-[rgba(255,255,255,0.12)] bg-[#111114] text-[#A1A1AA] hover:text-[#F4F4F5] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-[#060607] flex items-center justify-center">
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="max-h-[78vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
