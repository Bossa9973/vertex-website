import { ImageResponse } from "next/og";
import { VERTEX_LOGO_PATH } from "@/components/vertex-logo";

export const alt = "Vertex Nodes — High-RAM Ryzen 9 5950X KVM VPS Hosting";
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
          background:
            "radial-gradient(ellipse 80% 60% at 75% 15%, rgba(0, 112, 243, 0.38), transparent 65%), radial-gradient(ellipse 55% 45% at 15% 90%, rgba(245, 158, 11, 0.18), transparent 60%), #050506",
          color: "#f4f5f8",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Top Row: Brand Lockup + Hardware Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                background: "#0070f3",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 0 40px rgba(0, 112, 243, 0.55)",
              }}
            >
              <svg
                width="30"
                height="26"
                viewBox="0 0 245.25 214.5"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path fill="#ffffff" d={VERTEX_LOGO_PATH} />
              </svg>
            </div>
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
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(12, 13, 16, 0.85)",
              fontSize: "18px",
              color: "#d4d8e2",
            }}
          >
            <span
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                background: "#22c55e",
              }}
            />
            <span>AMD Ryzen 9 5950X · Proxmox KVM</span>
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "66px",
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
              maxWidth: "960px",
            }}
          >
            High-RAM KVM VPS. Free with BOLTs or Dedicated IPv4.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "rgba(244, 245, 248, 0.72)",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            13 GB – 96 GB DDR4 · 1-Click Pterodactyl over Cloudflare Tunnels · Zero-IPv4 SSH · Crypto-Native Reseller Platform
          </div>
        </div>

        {/* Footer Specs Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            fontSize: "20px",
            color: "rgba(244, 245, 248, 0.7)",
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
            1,000 – 8,000 BOLTs
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
