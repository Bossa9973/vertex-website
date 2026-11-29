import type { Metadata } from "next";
import { Scene } from "@/components/scene/scene";
import { AppsBento } from "@/components/sections/apps-bento";
import { BoltsSpotlight } from "@/components/sections/bolts-spotlight";
import { DeployPaths } from "@/components/sections/deploy-paths";
import { FinalCta } from "@/components/sections/final-cta";
import { ResellerBanner } from "@/components/sections/reseller-banner";
import { TelemetryStrip } from "@/components/sections/telemetry-strip";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: `${VERTEX_LINKS.brandName} — Ryzen 9 KVM VPS. Zero Friction.`,
  description: VERTEX_LINKS.description,
};

export default function HomePage() {
  return (
    <>
      <Scene />
      <TelemetryStrip />
      <DeployPaths />
      <AppsBento />
      <BoltsSpotlight />
      <ResellerBanner />
      <FinalCta />
    </>
  );
}
