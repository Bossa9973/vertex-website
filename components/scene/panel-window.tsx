"use client";

import {
  Activity,
  Box,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  HardDrive,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
  Zap,
} from "lucide-react";
import type { CSSProperties } from "react";
import { VertexMark } from "@/components/vertex-logo";
import type { Flags } from "./film";
import styles from "./panel-window.module.css";

interface PanelWindowProps {
  flags: Flags;
  compact: boolean;
  onChapter: (chapter: number) => void;
}

const PIPELINE_STEPS = [
  { id: 1, title: "Nginx 1.24", sub: "Reverse Proxy · :80", icon: Server },
  { id: 2, title: "MariaDB", sub: "Panel Schema", icon: Database },
  { id: 3, title: "Redis 7.2", sub: "Queue & Cache", icon: Zap },
  { id: 4, title: "Docker + Wings", sub: "Daemon · :8080", icon: Box },
  { id: 5, title: "CF Tunnel", sub: "Zero-IPv4 TLS", icon: Cloud },
] as const;

export function PanelWindow({ flags, compact, onChapter }: PanelWindowProps) {
  const activeUrl =
    flags.tab === "deploy"
      ? "dash.vertexnodes.top/deploy"
      : flags.tab === "apps"
        ? "dash.vertexnodes.top/server/vtx-4821/apps"
        : "dash.vertexnodes.top/server/vtx-4821/console";

  return (
    <div
      className={styles.window}
      data-compact={compact ? "true" : undefined}
      aria-label="Interactive Vertex Panel preview"
    >
      {/* Top Chrome Bar */}
      <div className={styles.chrome}>
        <div className={styles.chromeLeft}>
          <span className={styles.dots} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <div className={styles.urlBar}>
            <Lock className={styles.urlLock} aria-hidden="true" />
            <span>{activeUrl}</span>
          </div>
        </div>

        <div className={styles.chromeRight}>
          {!compact && (
            <span className={styles.nodeChip}>
              <span className={styles.pulseDot} aria-hidden="true" />
              DE-1 · Ryzen 9 5950X
            </span>
          )}
          <span className={styles.boltsChip}>4,000 BOLTs</span>
        </div>
      </div>

      {/* Main Panel Shell */}
      <div className={styles.shell}>
        {compact ? (
          <div className={styles.compactTabs} role="tablist" aria-label="Panel views">
            <button
              type="button"
              role="tab"
              aria-selected={flags.tab === "deploy"}
              data-active={flags.tab === "deploy"}
              className={styles.compactTab}
              onClick={() => onChapter(1)}
            >
              <Cpu className={styles.navIcon} aria-hidden="true" />
              Deploy
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={flags.tab === "apps"}
              data-active={flags.tab === "apps"}
              className={styles.compactTab}
              onClick={() => onChapter(2)}
            >
              <Cloud className={styles.navIcon} aria-hidden="true" />
              1-Click Apps
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={flags.tab === "terminal"}
              data-active={flags.tab === "terminal"}
              className={styles.compactTab}
              onClick={() => onChapter(3)}
            >
              <Terminal className={styles.navIcon} aria-hidden="true" />
              SSH
            </button>
          </div>
        ) : (
          <aside className={styles.sidebar} aria-label="Vertex Panel navigation">
            <div>
              <div className={styles.brandRow}>
                <span className={styles.brandBadge}>
                  <VertexMark
                    style={{ width: "calc(var(--u) * 14)", height: "calc(var(--u) * 14)" }}
                  />
                </span>
                <div>
                  <div className={styles.brandName}>Vertex Panel</div>
                  <div className={styles.brandSub}>Proxmox VE KVM</div>
                </div>
              </div>

              <div className={styles.navList}>
                <button
                  type="button"
                  data-active={flags.tab === "deploy"}
                  className={styles.navBtn}
                  onClick={() => onChapter(1)}
                >
                  <Cpu className={styles.navIcon} aria-hidden="true" />
                  <span>Deploy KVM VPS</span>
                </button>
                <button
                  type="button"
                  data-active={flags.tab === "apps"}
                  className={styles.navBtn}
                  onClick={() => onChapter(2)}
                >
                  <Layers className={styles.navIcon} aria-hidden="true" />
                  <span>1-Click Apps</span>
                </button>
                <button
                  type="button"
                  data-active={flags.tab === "terminal"}
                  className={styles.navBtn}
                  onClick={() => onChapter(3)}
                >
                  <Terminal className={styles.navIcon} aria-hidden="true" />
                  <span>Zero-IPv4 SSH</span>
                </button>
                <button
                  type="button"
                  className={styles.navBtn}
                  onClick={() => onChapter(1)}
                >
                  <HardDrive className={styles.navIcon} aria-hidden="true" />
                  <span>Snapshots &amp; ISOs</span>
                </button>
              </div>
            </div>

            <div className={styles.vmCard}>
              <div className={styles.vmHeader}>
                <span>vtx-4821 · VPS XL</span>
                <span className={styles.vmStatus}>
                  <span className={styles.pulseDot} aria-hidden="true" />
                  {flags.deployDone || flags.tab !== "deploy" ? "ONLINE" : "BOOTING"}
                </span>
              </div>
              <div className={styles.vmMeta}>10 vCPU · 50 GB DDR4 · 400 GB NVMe</div>
            </div>
          </aside>
        )}

        {/* Viewport Layers */}
        <div className={styles.viewport}>
          <div className={styles.camera}>
            {/* ─── LAYER 1: DEPLOY KVM VPS (Chapters 0–1) ─── */}
            <div
              className={styles.panelLayer}
              data-active={flags.tab === "deploy"}
              aria-hidden={flags.tab !== "deploy"}
            >
              <div className={styles.layerHead}>
                <div>
                  <div className={styles.layerKicker}>
                    <Cpu style={{ width: "calc(var(--u) * 12)", height: "calc(var(--u) * 12)" }} />
                    Step 01 · Bare-Metal Provisioner
                  </div>
                  <div className={styles.layerTitle}>Deploy Ryzen 9 KVM Instance</div>
                </div>
                {!compact && (
                  <span className={styles.layerBadge}>QEMU Guest Agent · Cloud-Init</span>
                )}
              </div>

              <div className={styles.planGrid}>
                {!compact && (
                  <div className={styles.planCard}>
                    <div className={styles.planTop}>
                      <span className={styles.planName}>VPS Medium</span>
                      <span className={styles.planTag}>3,000 BOLTs</span>
                    </div>
                    <div className={styles.planSpecs}>
                      <div>
                        <div className={styles.specVal}>8 vCPU</div>
                        <div className={styles.specLbl}>Ryzen 9</div>
                      </div>
                      <div>
                        <div className={styles.specVal}>32 GB</div>
                        <div className={styles.specLbl}>DDR4 RAM</div>
                      </div>
                      <div>
                        <div className={styles.specVal}>300 GB</div>
                        <div className={styles.specLbl}>NVMe SSD</div>
                      </div>
                    </div>
                    <div className={styles.planCpu}>
                      <span>15 Invites or 1× Boost</span>
                      <span>Linux KVM</span>
                    </div>
                  </div>
                )}

                <div
                  className={styles.planCard}
                  data-selected={flags.xlSelected ? "true" : undefined}
                >
                  <div className={styles.planTop}>
                    <span className={styles.planName}>VPS XL</span>
                    <span className={styles.planTag}>4,000 BOLTs</span>
                  </div>
                  <div className={styles.planSpecs}>
                    <div>
                      <div className={styles.specVal}>10 vCPU</div>
                      <div className={styles.specLbl}>Ryzen 9</div>
                    </div>
                    <div>
                      <div className={styles.specVal}>50 GB</div>
                      <div className={styles.specLbl}>DDR4 RAM</div>
                    </div>
                    <div>
                      <div className={styles.specVal}>400 GB</div>
                      <div className={styles.specLbl}>NVMe SSD</div>
                    </div>
                  </div>
                  <div className={styles.planCpu}>
                    <span>AMD Ryzen 9 5950X</span>
                    <span style={{ color: "#86efac", fontWeight: 600 }}>
                      {flags.xlSelected ? "Selected" : "20 Invites"}
                    </span>
                  </div>
                </div>

                {!compact && (
                  <div className={styles.planCard}>
                    <div className={styles.planTop}>
                      <span className={styles.planName}>VPS Enterprise</span>
                      <span className={styles.planTag}>8,000 BOLTs</span>
                    </div>
                    <div className={styles.planSpecs}>
                      <div>
                        <div className={styles.specVal}>16 vCPU</div>
                        <div className={styles.specLbl}>Ryzen 9</div>
                      </div>
                      <div>
                        <div className={styles.specVal}>96 GB</div>
                        <div className={styles.specLbl}>DDR4 RAM</div>
                      </div>
                      <div>
                        <div className={styles.specVal}>800 GB</div>
                        <div className={styles.specLbl}>NVMe SSD</div>
                      </div>
                    </div>
                    <div className={styles.planCpu}>
                      <span>Max Free Tier</span>
                      <span>Nested KVM</span>
                    </div>
                  </div>
                )}
              </div>

              <div className={styles.deploySplit}>
                <div className={styles.subCard}>
                  <div className={styles.subLabel}>Cloud-Init OS Template</div>
                  <div className={styles.osList}>
                    <div className={styles.osPill} data-selected="true">
                      Ubuntu 24.04
                      <span className={styles.osSub}>Cloud-Init LTS</span>
                    </div>
                    <div className={styles.osPill}>
                      Debian 12
                      <span className={styles.osSub}>Bookworm</span>
                    </div>
                    <div className={styles.osPill}>
                      Alpine 3.19
                      <span className={styles.osSub}>Minimal</span>
                    </div>
                  </div>
                  <div className={styles.planCpu}>
                    <span>Hypervisor: Proxmox VE 8 · VirtIO NVMe</span>
                    <span>Region: DE-1</span>
                  </div>
                </div>

                <div className={styles.subCard}>
                  <div className={styles.planTop}>
                    <span className={styles.subLabel}>Live Provisioning Pipeline</span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "calc(var(--u) * 10.5)",
                        color: flags.deployDone ? "#86efac" : "#93c5fd",
                        fontWeight: 600,
                      }}
                    >
                      {flags.deployDone ? "VM #4821 READY · 18.4s" : "PROVISIONING..."}
                    </span>
                  </div>

                  <div className={styles.progressTrack}>
                    <div className={styles.progressFill} />
                  </div>

                  <div className={styles.stepRows}>
                    <div
                      className={styles.stepRow}
                      style={{ "--from": 0.3, "--to": 0.5 } as CSSProperties}
                    >
                      <CheckCircle2 className={styles.stepCheck} aria-hidden="true" />
                      <span>KVM vtx-4821 allocated</span>
                    </div>
                    <div
                      className={styles.stepRow}
                      style={{ "--from": 0.45, "--to": 0.65 } as CSSProperties}
                    >
                      <CheckCircle2 className={styles.stepCheck} aria-hidden="true" />
                      <span>Ubuntu 24.04 Cloud-Init</span>
                    </div>
                    <div
                      className={styles.stepRow}
                      style={{ "--from": 0.6, "--to": 0.8 } as CSSProperties}
                    >
                      <CheckCircle2 className={styles.stepCheck} aria-hidden="true" />
                      <span>QEMU Guest Agent online</span>
                    </div>
                    <div
                      className={styles.stepRow}
                      style={{ "--from": 0.75, "--to": 0.92 } as CSSProperties}
                    >
                      <CheckCircle2 className={styles.stepCheck} aria-hidden="true" />
                      <span>sish Zero-IPv4 tunnel up</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ─── LAYER 2: 1-CLICK PTERODACTYL + CLOUDFLARE TUNNEL (Chapter 2) ─── */}
            <div
              className={styles.panelLayer}
              data-active={flags.tab === "apps"}
              aria-hidden={flags.tab !== "apps"}
            >
              <div className={styles.layerHead}>
                <div>
                  <div className={styles.layerKicker}>
                    <Cloud style={{ width: "calc(var(--u) * 12)", height: "calc(var(--u) * 12)" }} />
                    Step 02 · QEMU Guest Agent Installer (Zero SSH)
                  </div>
                  <div className={styles.layerTitle}>1-Click Pterodactyl + Cloudflare Tunnel</div>
                </div>
                {!compact && (
                  <span className={styles.layerBadge}>Zero IPv4 Required · Automated TLS</span>
                )}
              </div>

              <div className={styles.pipelineWrap}>
                {!compact && (
                  <svg
                    className={styles.pipelineSvg}
                    viewBox="0 0 900 130"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path className={styles.pipelinePathBg} d="M 90 65 L 810 65" />
                    <path
                      className={styles.pipelinePath}
                      d="M 90 65 L 810 65"
                      pathLength={1}
                    />
                  </svg>
                )}

                <div className={styles.pipelineGrid}>
                  {PIPELINE_STEPS.map((step) => {
                    const Icon = step.icon;
                    const done = flags.pteroStep >= step.id;
                    return (
                      <div
                        key={step.id}
                        className={styles.pipeNode}
                        data-done={done ? "true" : undefined}
                      >
                        <div className={styles.pipeIcon}>
                          <Icon
                            style={{
                              width: "calc(var(--u) * 14)",
                              height: "calc(var(--u) * 14)",
                            }}
                            aria-hidden="true"
                          />
                        </div>
                        <div className={styles.pipeTitle}>{step.title}</div>
                        <div className={styles.pipeSub}>{step.sub}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className={styles.tunnelResult}>
                <div className={styles.urlCard}>
                  <div>
                    <div className={styles.layerKicker} style={{ color: "#86efac" }}>
                      <ShieldCheck
                        style={{ width: "calc(var(--u) * 12)", height: "calc(var(--u) * 12)" }}
                      />
                      {flags.tunnelLive
                        ? "Live HTTPS Endpoint Emitted"
                        : "Binding Cloudflare Zero Trust Edge..."}
                    </div>
                    <div className={styles.liveUrl} style={{ marginTop: "calc(var(--u) * 10)" }}>
                      <Lock
                        style={{
                          width: "calc(var(--u) * 13)",
                          height: "calc(var(--u) * 13)",
                          flex: "none",
                        }}
                        aria-hidden="true"
                      />
                      <span>https://panel.yourhost.vertexnodes.net</span>
                    </div>
                  </div>

                  <div className={styles.routePills}>
                    <span className={styles.routePill}>panel -&gt; http://localhost:80</span>
                    <span className={styles.routePill}>node1 -&gt; http://localhost:8080</span>
                    <span className={styles.routePill}>0 Public IPv4 Needed</span>
                  </div>
                </div>

                {!compact && (
                  <div className={styles.logCard}>
                    <div className={styles.logAccent}>[qemu-ga] Injecting Pterodactyl stack...</div>
                    <div>[ok] nginx 1.24 + php8.3-fpm running</div>
                    <div>[ok] mariadb 10.11 &amp; redis-server ready</div>
                    <div>[ok] docker + wings daemon bound :8080</div>
                    <div className={styles.logOk}>
                      [cloudflared] Tunnel healthy · 4 edge conns
                    </div>
                    <div className={styles.logOk}>
                      [vertex] Admin credentials sent via Discord DM
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* ─── LAYER 3: ZERO-IPv4 SSH TERMINAL + LIVE TELEMETRY (Chapter 3) ─── */}
            <div
              className={styles.panelLayer}
              data-active={flags.tab === "terminal"}
              aria-hidden={flags.tab !== "terminal"}
            >
              <div className={styles.layerHead}>
                <div>
                  <div className={styles.layerKicker}>
                    <Terminal
                      style={{ width: "calc(var(--u) * 12)", height: "calc(var(--u) * 12)" }}
                    />
                    Step 03 · Instant Zero-IPv4 Access
                  </div>
                  <div className={styles.layerTitle}>Browser &amp; CLI SSH + Live Telemetry</div>
                </div>
                {!compact && (
                  <span className={styles.layerBadge}>sish · tmate · sshx · noVNC</span>
                )}
              </div>

              <div className={styles.terminalLayout}>
                <div className={styles.terminalBox}>
                  <div className={styles.termBar}>
                    <span style={{ color: "var(--p-muted)" }}>root@vtx-4821 (~)</span>
                    <div className={styles.termBadges}>
                      <span className={styles.sishBadge}>sish Relay</span>
                      <span className={styles.repairBadge}>
                        <Wrench
                          style={{ width: "calc(var(--u) * 10)", height: "calc(var(--u) * 10)" }}
                          aria-hidden="true"
                        />
                        tmate 1-Click Repair
                      </span>
                    </div>
                  </div>

                  <div className={styles.termBody}>
                    <div>
                      <span className={styles.prompt}>$</span> ssh root@ssh.vertexnodes.top
                    </div>
                    <div className={styles.logAccent}>
                      [sish] Tunneling via DE-1 edge -&gt; vtx-4821 (0 IPv4 ports exposed)
                    </div>
                    {flags.sshConnected && (
                      <>
                        <div>
                          <span className={styles.prompt}>root@vtx-4821:~#</span> lscpu | grep
                          &quot;Model name&quot;
                        </div>
                        <div style={{ color: "#cbd5e1" }}>
                          Model name: AMD Ryzen 9 5950X 16-Core Processor
                        </div>
                        <div>
                          <span className={styles.prompt}>root@vtx-4821:~#</span> systemctl
                          is-active wings cloudflared
                        </div>
                        <div className={styles.logOk}>active · active</div>
                        <div>
                          <span className={styles.prompt}>root@vtx-4821:~#</span>
                          <span className={styles.cursor} aria-hidden="true" />
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className={styles.telemetryCol}>
                  <div className={styles.heartbeatCard}>
                    <div className={styles.heartbeatLeft}>
                      <span className={styles.heartbeat} aria-hidden="true" />
                      <div>
                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: "calc(var(--u) * 12.5)",
                            color: "#bbf7d0",
                          }}
                        >
                          ONLINE · Heartbeat 12ms
                        </div>
                        <div
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "calc(var(--u) * 9.8)",
                            color: "#86efac",
                          }}
                        >
                          uptime 14d 06h · KVM healthy
                        </div>
                      </div>
                    </div>
                    <Activity
                      style={{
                        width: "calc(var(--u) * 16)",
                        height: "calc(var(--u) * 16)",
                        color: "#86efac",
                      }}
                      aria-hidden="true"
                    />
                  </div>

                  <div className={styles.sparkCard}>
                    <div className={styles.sparkHead}>
                      <span className={styles.sparkName}>CPU · 10 vCPU Ryzen 9</span>
                      <span className={styles.sparkVal}>14.2%</span>
                    </div>
                    <svg className={styles.sparkSvg} viewBox="0 0 240 42" aria-hidden="true">
                      <path
                        className={styles.sparkPath}
                        stroke="#3b82f6"
                        pathLength={1}
                        d="M 2 32 L 26 28 L 52 30 L 76 22 L 104 25 L 130 16 L 158 20 L 186 14 L 214 18 L 238 15"
                      />
                    </svg>
                  </div>

                  <div className={styles.sparkCard}>
                    <div className={styles.sparkHead}>
                      <span className={styles.sparkName}>RAM · DDR4 ECC</span>
                      <span className={styles.sparkVal}>11.8 / 50 GB</span>
                    </div>
                    <svg className={styles.sparkSvg} viewBox="0 0 240 42" aria-hidden="true">
                      <path
                        className={styles.sparkPath}
                        stroke="#22c55e"
                        pathLength={1}
                        d="M 2 34 L 30 33 L 64 29 L 96 26 L 132 24 L 166 23 L 204 22 L 238 22"
                      />
                    </svg>
                  </div>

                  {!compact && (
                    <div className={styles.sparkCard}>
                      <div className={styles.sparkHead}>
                        <span className={styles.sparkName}>Tunnel I/O · Zero-IPv4</span>
                        <span className={styles.sparkVal}>48.6 ↓ / 22.1 ↑ Mbps</span>
                      </div>
                      <svg className={styles.sparkSvg} viewBox="0 0 240 42" aria-hidden="true">
                        <path
                          className={styles.sparkPath}
                          stroke="#f59e0b"
                          pathLength={1}
                          d="M 2 34 L 24 24 L 48 28 L 74 14 L 100 22 L 128 18 L 156 10 L 184 20 L 212 16 L 238 19"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
