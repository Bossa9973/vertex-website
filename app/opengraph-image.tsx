import { ImageResponse } from "next/og";
import { VERTEX_LOGO_PATH } from "@/components/vertex-logo";

export const alt =
  "Vertex Nodes | Free & Crypto Bare Metal Ryzen 9 KVM VPS Hosting";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#000000",
          color: "#f4f5f8",
          fontFamily: "system-ui, -apple-system, sans-serif",
          border: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        {/* Top Row: Bare Brand Mark + Hardware Label */}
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
              <path fill="#2563eb" d={VERTEX_LOGO_PATH} />
            </svg>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "10px",
                fontSize: "34px",
                fontWeight: 700,
                letterSpacing: "-0.03em",
              }}
            >
              <span>Vertex</span>
              <span style={{ fontWeight: 400, opacity: 0.65 }}>Nodes</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "12px",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              background: "#0a0a0a",
              fontSize: "18px",
              color: "#d4d8e2",
            }}
          >
            <span>AMD Ryzen 9 5950X · Proxmox KVM</span>
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              maxWidth: "960px",
            }}
          >
            Bare Metal Ryzen 9 KVM VPS. Free with BOLTs or Dedicated IPv4.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "rgba(244, 245, 248, 0.68)",
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            Deploy 13 GB to 96 GB DDR4 ECC Proxmox KVM servers on AMD Ryzen 9 5950X nodes. Earn free compute with Discord BOLTs or launch dedicated IPv4 VPS tiers from $14 a month.
          </div>
        </div>

        {/* Footer Specs Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            fontSize: "20px",
            color: "rgba(244, 245, 248, 0.68)",
          }}
        >
          <div style={{ display: "flex", gap: "28px" }}>
            <span style={{ color: "#3b82f6", fontWeight: 600 }}>
              dash.vertexnodes.top
            </span>
            <span>discord.gg/freevps</span>
            <span>ssh.vertexnodes.top</span>
          </div>
          <span style={{ color: "#f59e0b", fontWeight: 600 }}>
            1,000 to 8,000 BOLTs
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
