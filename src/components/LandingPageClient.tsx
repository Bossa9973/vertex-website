"use client";

import { useEffect, useRef, useState } from "react";
import { ComputeNodeViewer } from "@/components/ComputeNodeViewer";
import { CreditsSection } from "@/components/CreditsSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { PlatformSection } from "@/components/PlatformSection";
import { StartBand } from "@/components/StartBand";
import { TechStrip } from "@/components/TechStrip";

export function LandingPageClient() {
  const [viewerOpen, setViewerOpen] = useState(false);
  const inspectButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("pending");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06 },
    );

    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach((section) => {
      if (section.getBoundingClientRect().top > window.innerHeight) {
        section.classList.add("pending");
      }
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleCloseViewer = () => {
    setViewerOpen(false);
    inspectButtonRef.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <Header />
      <main id="main">
        <HeroSection
          onOpenViewer={() => setViewerOpen(true)}
          inspectButtonRef={inspectButtonRef}
        />
        <TechStrip />
        <PlatformSection />
        <CreditsSection />
        <FaqSection />
        <StartBand />
      </main>
      <Footer />
      <ComputeNodeViewer open={viewerOpen} onClose={handleCloseViewer} />
    </>
  );
}
