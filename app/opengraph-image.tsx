import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { VERTEX_LOGO_PATH } from "@/components/vertex-logo";

export const alt =
  "Vertex Nodes | Free & Crypto Bare Metal Ryzen 9 KVM VPS Hosting";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadGeistFonts() {
  try {
    const fontsDir = join(
      process.cwd(),
      "node_modules",
      "geist",
      "dist",
      "fonts",
      "geist-sans",
    );
    const [regular, semibold] = await Promise.all([
      readFile(join(fontsDir, "Geist-Regular.ttf")),
      readFile(join(fontsDir, "Geist-SemiBold.ttf")),
    ]);

    return [
      {
        name: "Geist",
        data: regular,
        style: "normal" as const,
        weight: 400 as const,
      },
      {
        name: "Geist",
        data: semibold,
        style: "normal" as const,
        weight: 600 as const,
      },
    ];
  } catch {
    return undefined;
  }
}

export default async function OpenGraphImage() {
  const fonts = await loadGeistFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "#000000",
          color: "#FFFFFF",
          fontFamily: "Geist, system-ui, sans-serif",
          border: "1px solid #272727",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <svg
              width="38"
              height="34"
              viewBox="0 0 245.25 214.5"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path fill="#FFFFFF" d={VERTEX_LOGO_PATH} />
            </svg>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "8px",
                fontSize: "30px",
                fontWeight: 600,
                letterSpacing: "-0.02em",
              }}
            >
              <span style={{ color: "#FFFFFF" }}>Vertex</span>
              <span style={{ fontWeight: 400, color: "#A3A3A3" }}>Nodes</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "8px 16px",
              borderRadius: "12px",
              border: "1px solid #272727",
              background: "#181818",
              fontSize: "18px",
              color: "#A3A3A3",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "9999px",
                background: "#10B981",
              }}
            />
            <span>AMD Ryzen 9 5950X · Proxmox KVM</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "60px",
              fontWeight: 600,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
              color: "#FFFFFF",
            }}
          >
            13 GB to 96 GB Ryzen 9. Free for everyone.
          </div>
          <div
            style={{
              fontSize: "24px",
              fontWeight: 400,
              color: "#A3A3A3",
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            Deploy bare metal Proxmox KVM and one click Pterodactyl on DDR4 ECC
            hardware. Earn free compute with Discord BOLTs or launch dedicated
            IPv4 tiers from $14 a month.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid #272727",
            fontSize: "18px",
            color: "#A3A3A3",
          }}
        >
          <div style={{ display: "flex", gap: "24px" }}>
            <span style={{ color: "#FFFFFF", fontWeight: 600 }}>
              dash.vertexnodes.top
            </span>
            <span>discord.gg/freevps</span>
            <span>ssh.vertexnodes.top</span>
          </div>
          <span style={{ color: "#FFFFFF", fontWeight: 600 }}>
            1,000 to 8,000 BOLTs
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      ...(fonts ? { fonts } : {}),
    },
  );
}
