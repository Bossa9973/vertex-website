"use client";

import type { CSSProperties } from "react";
import {
  ArrowPathIcon,
  CheckCircleIcon,
  ClockIcon,
  CommandLineIcon,
  LockClosedIcon,
} from "@heroicons/react/24/outline";
import { BoltMark, VertexMark } from "@/components/vertex-logo";
import type { Flags } from "./film";
import styles from "./panel-window.module.css";

interface PanelWindowProps {
  flags: Flags;
  compact: boolean;
  onChapter: (chapter: number) => void;
}

const PTERO_STAGES = [
  { id: 1, title: "Order queued", sub: "Job #4821 dispatched" },
  { id: 2, title: "Preparing VPS", sub: "QEMU Guest Agent ready" },
  { id: 3, title: "Installing stack", sub: "Panel · Wings · CF Tunnel" },
  { id: 4, title: "Live & ready", sub: "HTTPS edge active" },
] as const;

export function PanelWindow({ flags, compact, onChapter }: PanelWindowProps) {
  const breadcrumb =
    flags.tab === "deploy"
      ? "Deploy VPS"
      : flags.tab === "apps"
        ? "Server Apps"
        : "Console";

  return (
    <div
      className={styles.window}
      data-compact={compact ? "true" : undefined}
      aria-label="Interactive Vertex Panel preview"
    >
      {/* Authentic Vertex Panel 2-Tier Translucent Header (zero macOS traffic lights / browser bar) */}
      <header className={styles.panelHeader}>
        {/* Row 1: Brand + skewed breadcrumb + Blue Liquid Glass BOLTs balance */}
        <div className={styles.topRow}>
          <div className={styles.topLeft}>
            <span className={styles.brandLockup}>
              <VertexMark
                style={{ width: "calc(var(--u) * 18)", height: "calc(var(--u) * 16)" }}
              />
              <span className={styles.brandText}>Vertex</span>
            </span>
            <span className={styles.skewSlash} aria-hidden="true" />
            <span className={styles.breadcrumb}>{breadcrumb}</span>
          </div>

          <div className={styles.topRight}>
            {!compact && (
              <span className={styles.nodeTag}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://flagcdn.com/de.svg"
                  alt="Frankfurt, Germany"
                  className={styles.flagImg}
                />
                <span>DE-1 · Ryzen 9 5950X</span>
              </span>
            )}
            <span className={styles.boltsPill}>
              <BoltMark
                style={{
                  width: "calc(var(--u) * 12)",
                  height: "calc(var(--u) * 12)",
                  color: "#f59e0b",
                }}
              />
              <span className={styles.boltsVal}>4,000</span>
              <span className={styles.boltsUnit}>BOLTs</span>
            </span>
          </div>
        </div>

        {/* Row 2: Authentic Vertex Panel Route Tabs with border-b-2 border-white active indicator */}
        <nav className={styles.tabsRow} role="tablist" aria-label="Vertex Panel views">
          <button
            type="button"
            role="tab"
            aria-selected={false}
            className={styles.routeTab}
            onClick={() => onChapter(1)}
          >
            Dashboard
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={flags.tab === "deploy"}
            data-active={flags.tab === "deploy" ? "true" : undefined}
            className={styles.routeTab}
            onClick={() => onChapter(1)}
          >
            Deploy
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={flags.tab === "apps"}
            data-active={flags.tab === "apps" ? "true" : undefined}
            className={styles.routeTab}
            onClick={() => onChapter(2)}
          >
            Apps
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={flags.tab === "terminal"}
            data-active={flags.tab === "terminal" ? "true" : undefined}
            className={styles.routeTab}
            onClick={() => onChapter(3)}
          >
            Console
          </button>
        </nav>
      </header>

      {/* Main Panel Viewport */}
      <div className={styles.viewport}>
        <div className={styles.camera}>
          {/* ─── CHAPTER 0-1: DEPLOY KVM VPS (VpsDeployModal DNA) ─── */}
          <div
            className={styles.panelLayer}
            data-active={flags.tab === "deploy"}
            aria-hidden={flags.tab !== "deploy"}
          >
            <div className={styles.layerHead}>
              <div>
                <div className={styles.layerSub}>Proxmox VE KVM · Bare-Metal Provisioner</div>
                <div className={styles.layerTitle}>Deploy Ryzen 9 KVM Instance</div>
              </div>
              {!compact && <span className={styles.metaChip}>QEMU Guest Agent · Cloud-Init</span>}
            </div>

            <div className={styles.planGrid}>
              {!compact && (
                <div className={styles.planCard}>
                  <div className={styles.planTop}>
                    <span className={styles.planName}>VPS Medium</span>
                    <span className={styles.boltsCost}>
                      <BoltMark
                        style={{
                          width: "calc(var(--u) * 11)",
                          height: "calc(var(--u) * 11)",
                          color: "#f59e0b",
                        }}
                      />
                      3,000 BOLTs
                    </span>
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
                  <div className={styles.planFoot}>
                    <span>15 invites or 1 boost</span>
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
                  <span className={styles.boltsCost}>
                    <BoltMark
                      style={{
                        width: "calc(var(--u) * 11)",
                        height: "calc(var(--u) * 11)",
                        color: "#f59e0b",
                      }}
                    />
                    4,000 BOLTs
                  </span>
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
                <div className={styles.planFoot}>
                  <span>AMD Ryzen 9 5950X</span>
                  <span className={flags.xlSelected ? styles.selectedState : undefined}>
                    {flags.xlSelected ? "Selected" : "20 invites"}
                  </span>
                </div>
              </div>

              {!compact && (
                <div className={styles.planCard}>
                  <div className={styles.planTop}>
                    <span className={styles.planName}>VPS Enterprise</span>
                    <span className={styles.boltsCost}>
                      <BoltMark
                        style={{
                          width: "calc(var(--u) * 11)",
                          height: "calc(var(--u) * 11)",
                          color: "#f59e0b",
                        }}
                      />
                      8,000 BOLTs
                    </span>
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
                  <div className={styles.planFoot}>
                    <span>40 invites · Cap tier</span>
                    <span>Nested KVM</span>
                  </div>
                </div>
              )}
            </div>

            <div className={styles.deploySplit}>
              <div className={styles.subCard}>
                <div className={styles.subLabel}>OS Template &amp; Datacenter</div>
                <div className={styles.osList}>
                  <div className={styles.osPill} data-selected="true">
                    Ubuntu 24.04
                    <span className={styles.osSub}>LTS Cloud-Init</span>
                  </div>
                  <div className={styles.osPill}>
                    Debian 12
                    <span className={styles.osSub}>Bookworm</span>
                  </div>
                  <div className={styles.osPill}>
                    AlmaLinux 9
                    <span className={styles.osSub}>Enterprise</span>
                  </div>
                </div>
                <div className={styles.regionBar}>
                  <span className={styles.regionLeft}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://flagcdn.com/de.svg"
                      alt="Germany"
                      className={styles.flagImg}
                    />
                    <span>Node DE-1 · Frankfurt</span>
                  </span>
                  <span className={styles.onlineTag}>
                    <span className={styles.liveDot} aria-hidden="true" />
                    Online
                  </span>
                </div>
              </div>

              <div className={styles.subCard}>
                <div className={styles.planTop}>
                  <span className={styles.subLabel}>Horizon Provisioning Queue</span>
                  <span
                    className={styles.queueStatus}
                    data-done={flags.deployDone ? "true" : undefined}
                  >
                    {flags.deployDone ? "vps-xl-01 READY · 18.4s" : "PROVISIONING..."}
                  </span>
                </div>

                <div className={styles.progressTrack}>
                  <div className={styles.progressFill} />
                </div>

                <div className={styles.stepRows}>
                  <div
                    className={styles.stepRow}
                    style={{ "--from": 0.28, "--to": 0.48 } as CSSProperties}
                  >
                    <CheckCircleIcon className={styles.stepCheck} aria-hidden="true" />
                    <span>Order &amp; BOLTs authorized</span>
                  </div>
                  <div
                    className={styles.stepRow}
                    style={{ "--from": 0.44, "--to": 0.64 } as CSSProperties}
                  >
                    <CheckCircleIcon className={styles.stepCheck} aria-hidden="true" />
                    <span>Ubuntu 24.04 cloned</span>
                  </div>
                  <div
                    className={styles.stepRow}
                    style={{ "--from": 0.58, "--to": 0.78 } as CSSProperties}
                  >
                    <CheckCircleIcon className={styles.stepCheck} aria-hidden="true" />
                    <span>QEMU Guest Agent online</span>
                  </div>
                  <div
                    className={styles.stepRow}
                    style={{ "--from": 0.72, "--to": 0.9 } as CSSProperties}
                  >
                    <CheckCircleIcon className={styles.stepCheck} aria-hidden="true" />
                    <span>sish Zero-IPv4 tunnel up</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ─── CHAPTER 2: 1-CLICK PTERODACTYL + CLOUDFLARE TUNNEL (PterodactylDeployCard DNA) ─── */}
          <div
            className={styles.panelLayer}
            data-active={flags.tab === "apps"}
            aria-hidden={flags.tab !== "apps"}
          >
            <div className={styles.layerHead}>
              <div>
                <div className={styles.layerSub}>QEMU Guest Agent · Zero-SSH Installer</div>
                <div className={styles.layerTitle}>Pterodactyl Panel + Wings</div>
              </div>
              {!compact && <span className={styles.metaChip}>Vertex Managed DNS · Cloudflare Tunnel</span>}
            </div>

            <div className={styles.pipelineWrap}>
              {!compact && (
                <svg
                  className={styles.pipelineSvg}
                  viewBox="0 0 900 110"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path className={styles.pipelinePathBg} d="M 112 55 L 788 55" />
                  <path
                    className={styles.pipelinePath}
                    d="M 112 55 L 788 55"
                    pathLength={1}
                  />
                </svg>
              )}

              <div className={styles.pipelineGrid}>
                {PTERO_STAGES.map((stage) => {
                  const done = flags.pteroStep >= stage.id;
                  const active = flags.pteroStep + 1 === stage.id && !flags.tunnelLive;
                  return (
                    <div
                      key={stage.id}
                      className={styles.pipeNode}
                      data-done={done ? "true" : undefined}
                      data-current={active ? "true" : undefined}
                    >
                      <div className={styles.pipeTop}>
                        {done ? (
                          <CheckCircleIcon className={styles.stageDoneIcon} aria-hidden="true" />
                        ) : active ? (
                          <ArrowPathIcon className={styles.stageActiveIcon} aria-hidden="true" />
                        ) : (
                          <ClockIcon className={styles.stageIdleIcon} aria-hidden="true" />
                        )}
                        <span className={styles.stageIdx}>0{stage.id}</span>
                      </div>
                      <div className={styles.pipeTitle}>{stage.title}</div>
                      <div className={styles.pipeSub}>{stage.sub}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className={styles.tunnelResult}>
              <div className={styles.credCard}>
                <div className={styles.planTop}>
                  <span className={styles.credHead}>Saved Panel Credentials</span>
                  <span className={styles.onlineTag}>
                    <span className={styles.liveDot} aria-hidden="true" />
                    {flags.tunnelLive ? "Tunnel Active" : "Binding Edge..."}
                  </span>
                </div>

                <div className={styles.credGrid}>
                  <div className={styles.credRow}>
                    <span className={styles.credLabel}>Panel URL</span>
                    <span className={styles.credValAccent}>
                      <LockClosedIcon className={styles.tinyIcon} aria-hidden="true" />
                      https://panel.yourhost.vertexnodes.top
                    </span>
                  </div>
                  <div className={styles.credSplit}>
                    <div className={styles.credRow}>
                      <span className={styles.credLabel}>Admin Email</span>
                      <span className={styles.credVal}>admin@vertexnodes.top</span>
                    </div>
                    <div className={styles.credRow}>
                      <span className={styles.credLabel}>Admin Password</span>
                      <span className={styles.credVal}>••••••••••••</span>
                    </div>
                  </div>
                </div>

                <div className={styles.routePills}>
                  <span className={styles.routePill}>panel -&gt; http://localhost:80</span>
                  <span className={styles.routePill}>wings -&gt; http://localhost:8080</span>
                  <span className={styles.routePill}>0 public IPv4 required</span>
                </div>
              </div>

              {!compact && (
                <div className={styles.logCard}>
                  <div className={styles.logAccent}>[qemu-ga] Running Pterodactyl installer...</div>
                  <div>[ok] nginx 1.24 + php8.3-fpm active</div>
                  <div>[ok] mariadb 10.11 + redis-server ready</div>
                  <div>[ok] docker + wings daemon bound :8080</div>
                  <div className={styles.logOk}>
                    [cloudflared] Tunnel connected · 4 edge nodes
                  </div>
                  <div className={styles.logOk}>
                    [vertex] Saved credentials synced to panel
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ─── CHAPTER 3: ZERO-IPv4 SSH + LIVE TELEMETRY (ServerDetailsBlock + ServerTerminalBlock DNA) ─── */}
          <div
            className={styles.panelLayer}
            data-active={flags.tab === "terminal"}
            aria-hidden={flags.tab !== "terminal"}
          >
            {/* Authentic 4-Cell ServerDetailsBlock StatRow */}
            <div className={styles.statRow}>
              <div className={styles.statCell}>
                <span className={styles.statLabel}>State</span>
                <span className={styles.statValRow}>
                  <span className={styles.liveDotLg} aria-hidden="true" />
                  Running
                </span>
              </div>
              <div className={styles.statCell}>
                <span className={styles.statLabel}>CPU</span>
                <span className={styles.statVal}>14.2%</span>
              </div>
              <div className={styles.statCell}>
                <span className={styles.statLabel}>Memory</span>
                <span className={styles.statVal}>
                  11.8 <span className={styles.statSub}>/ 50 GB</span>
                </span>
              </div>
              <div className={styles.statCell}>
                <span className={styles.statLabel}>Uptime</span>
                <span className={styles.statVal}>
                  14d <span className={styles.statSub}>06h</span>
                </span>
              </div>
            </div>

            <div className={styles.terminalLayout}>
              {/* ServerTerminalBlock Zero-IPv4 SSH & tmate.io well */}
              <div className={styles.terminalBox}>
                <div className={styles.termBar}>
                  <span className={styles.termTitle}>
                    <CommandLineIcon className={styles.tinyIcon} aria-hidden="true" />
                    Zero-IPv4 SSH &amp; tmate.io
                  </span>
                  <div className={styles.termTags}>
                    <span className={styles.sishTag}>sish Relay</span>
                    <span className={styles.tmateTag}>tmate.io Ready</span>
                  </div>
                </div>

                <div className={styles.sshCommandRow}>
                  <span className={styles.sshCmd}>ssh root@ssh.vertexnodes.top</span>
                  <span className={styles.copyChip}>Copy SSH</span>
                </div>

                <div className={styles.termBody}>
                  <div className={styles.logAccent}>
                    [sish] Tunneling via DE-1 edge -&gt; vps-xl-01 (0 IPv4 ports exposed)
                  </div>
                  {flags.sshConnected && (
                    <>
                      <div>
                        <span className={styles.prompt}>root@vps-xl-01:~#</span> lscpu | grep
                        &quot;Model name&quot;
                      </div>
                      <div className={styles.termMuted}>
                        Model name: AMD Ryzen 9 5950X 16-Core Processor
                      </div>
                      <div>
                        <span className={styles.prompt}>root@vps-xl-01:~#</span> systemctl
                        is-active wings cloudflared
                      </div>
                      <div className={styles.logOk}>active · active</div>
                      <div>
                        <span className={styles.prompt}>root@vps-xl-01:~#</span>
                        <span className={styles.cursor} aria-hidden="true" />
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Chart.js-modeled CPU & Memory Area Telemetry Cards */}
              <div className={styles.telemetryCol}>
                <div className={styles.chartCard}>
                  <div className={styles.chartHead}>
                    <span className={styles.chartName}>CPU · 10 vCPU Ryzen 9</span>
                    <span className={styles.chartVal}>14.2%</span>
                  </div>
                  <svg className={styles.sparkSvg} viewBox="0 0 240 48" aria-hidden="true">
                    <path
                      className={styles.sparkAreaBlue}
                      d="M 2 48 L 2 34 L 28 30 L 54 32 L 80 24 L 108 27 L 136 18 L 164 22 L 192 16 L 218 20 L 238 17 L 238 48 Z"
                    />
                    <path
                      className={styles.sparkPath}
                      stroke="#3b82f6"
                      pathLength={1}
                      d="M 2 34 L 28 30 L 54 32 L 80 24 L 108 27 L 136 18 L 164 22 L 192 16 L 218 20 L 238 17"
                    />
                  </svg>
                </div>

                <div className={styles.chartCard}>
                  <div className={styles.chartHead}>
                    <span className={styles.chartName}>Memory · DDR4 ECC</span>
                    <span className={styles.chartVal}>11.8 / 50 GB</span>
                  </div>
                  <svg className={styles.sparkSvg} viewBox="0 0 240 48" aria-hidden="true">
                    <path
                      className={styles.sparkAreaEmerald}
                      d="M 2 48 L 2 36 L 32 35 L 66 31 L 98 28 L 134 26 L 168 25 L 204 24 L 238 24 L 238 48 Z"
                    />
                    <path
                      className={styles.sparkPath}
                      stroke="#10b981"
                      pathLength={1}
                      d="M 2 36 L 32 35 L 66 31 L 98 28 L 134 26 L 168 25 L 204 24 L 238 24"
                    />
                  </svg>
                </div>

                {!compact && (
                  <div className={styles.networkWell}>
                    <div className={styles.netRow}>
                      <span className={styles.netLbl}>Access rail</span>
                      <span className={styles.netVal}>sish · tmate · noVNC</span>
                    </div>
                    <div className={styles.netRow}>
                      <span className={styles.netLbl}>Guest agent</span>
                      <span className={styles.logOk}>Heartbeat 12ms</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
