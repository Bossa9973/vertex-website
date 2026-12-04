"use client";

import { useEffect, useRef, useState } from "react";
import { ClipTabs, type ClipTabItem } from "@/components/ClipTabs";
import {
  ConsoleIcon,
  ContainersModuleDrawing,
  CpuModuleDrawing,
  CubeIcon,
  ServerIcon,
} from "@/components/icons";
import { SmoothAccordion } from "@/components/SmoothAccordion";

type VpsOsId = "ubuntu" | "debian" | "centos";
type ContainerStackId = "minecraft" | "nodejs" | "python" | "nginx";

const VPS_TABS: ClipTabItem<VpsOsId>[] = [
  { id: "ubuntu", label: "Ubuntu 24.04" },
  { id: "debian", label: "Debian 13" },
  { id: "centos", label: "CentOS 10" },
];

const VPS_PRESETS: Record<
  VpsOsId,
  {
    layer: number;
    image: string;
    kernel: string;
    network: string;
    cmd: string;
    status: string;
    meta: string;
  }
> = {
  ubuntu: {
    layer: 3,
    image: "ubuntu-24.04-lts",
    kernel: "6.8 KVM",
    network: "IPv6 free · IPv4 opt.",
    cmd: "ssh root@vx-01.vertexnodes.top",
    status: "cloud-init ready · 4 GB RAM · 2 vCores · 50 GB disk",
    meta: "Ubuntu 24.04 / 22.04 LTS · Los Angeles, Chicago, Amsterdam",
  },
  debian: {
    layer: 2,
    image: "debian-13-trixie",
    kernel: "6.12 KVM",
    network: "IPv6 free · IPv4 opt.",
    cmd: "ssh debian@vx-02.vertexnodes.top",
    status: "systemd booted · 4 GB RAM · 2 vCores · 50 GB disk",
    meta: "Debian 13 / 12 · Minimal netinst image · SSH keys injected",
  },
  centos: {
    layer: 1,
    image: "centos-stream-10",
    kernel: "6.12 EL10",
    network: "IPv6 free · IPv4 opt.",
    cmd: "ssh admin@vx-03.vertexnodes.top",
    status: "SELinux enforcing · 4 GB RAM · 2 vCores · 50 GB disk",
    meta: "CentOS Stream 10 / 9 · Enterprise RHEL-compatible base",
  },
};

const DOCKER_TABS: ClipTabItem<ContainerStackId>[] = [
  { id: "minecraft", label: "Minecraft" },
  { id: "nodejs", label: "Node.js" },
  { id: "python", label: "Python" },
  { id: "nginx", label: "Nginx" },
];

const DOCKER_PRESETS: Record<
  ContainerStackId,
  {
    litPods: number[];
    runtime: string;
    compute: string;
    ports: string;
    cmd: string;
    status: string;
    meta: string;
  }
> = {
  minecraft: {
    litPods: [0, 3],
    runtime: "Paper 1.21 / Java 21",
    compute: "6 GB RAM · 200% CPU",
    ports: "1 slot + 1 extra port",
    cmd: "java -Xms4G -Xmx6G -jar paper.jar --nogui",
    status: "Paper, Vanilla, Forge, Fabric, Velocity & Geyser ready",
    meta: "Pterodactyl egg · Auto-placement included · Geyser uses extra port",
  },
  nodejs: {
    litPods: [1, 2],
    runtime: "Node.js 22 / Bun",
    compute: "6 GB RAM · 200% CPU",
    ports: "1 slot + 1 extra port",
    cmd: "bun run start --port 3000",
    status: "Bot, API, or Next.js service online via Pterodactyl",
    meta: "Node.js & Bun runtimes · Git pull & env vars in dashboard",
  },
  python: {
    litPods: [0, 2],
    runtime: "Python 3.13",
    compute: "6 GB RAM · 200% CPU",
    ports: "1 slot + 1 extra port",
    cmd: "python -m uvicorn app:server --host 0.0.0.0",
    status: "Discord bot, FastAPI worker, or scraper running",
    meta: "pip / uv packages · Persistent 50 GB container storage",
  },
  nginx: {
    litPods: [1, 3],
    runtime: "Nginx Alpine",
    compute: "6 GB RAM · 200% CPU",
    ports: "1 slot + 1 extra port",
    cmd: "nginx -g 'daemon off;'",
    status: "Static site & reverse proxy serving edge traffic",
    meta: "Nginx web runtime · Upload files or sync from Git",
  },
};

function useBlurSwap<T>(value: T) {
  const [displayed, setDisplayed] = useState(value);
  const [transitioning, setTransitioning] = useState(false);
  const firstRef = useRef(true);

  useEffect(() => {
    if (firstRef.current) {
      firstRef.current = false;
      return;
    }
    setTransitioning(true);
    const t1 = window.setTimeout(() => {
      setDisplayed(value);
      setTransitioning(false);
    }, 110);
    return () => window.clearTimeout(t1);
  }, [value]);

  return { displayed, transitioning };
}

export function PlatformSection() {
  const [vpsOs, setVpsOs] = useState<VpsOsId>("ubuntu");
  const [dockerStack, setDockerStack] = useState<ContainerStackId>("minecraft");
  const [vpsPulsing, setVpsPulsing] = useState(false);
  const [dockerPulsing, setDockerPulsing] = useState(false);

  const activeVps = useBlurSwap(vpsOs);
  const activeDocker = useBlurSwap(dockerStack);
  const vpsData = VPS_PRESETS[activeVps.displayed];
  const dockerData = DOCKER_PRESETS[activeDocker.displayed];

  const handleVpsChange = (next: VpsOsId) => {
    setVpsOs(next);
    setVpsPulsing(true);
  };

  const handleDockerChange = (next: ContainerStackId) => {
    setDockerStack(next);
    setDockerPulsing(true);
  };

  useEffect(() => {
    if (!vpsPulsing) return;
    const id = window.setTimeout(() => setVpsPulsing(false), 1600);
    return () => window.clearTimeout(id);
  }, [vpsPulsing]);

  useEffect(() => {
    if (!dockerPulsing) return;
    const id = window.setTimeout(() => setDockerPulsing(false), 1600);
    return () => window.clearTimeout(id);
  }, [dockerPulsing]);

  return (
    <section id="platform" className="platform">
      <div className="shell platform-intro-wrap">
        <div className="section-intro reveal">
          <div>
            <p className="eyebrow">
              <i className="section-mark" />
              The platform
            </p>
            <h2>
              Two ways to deploy<span className="accent">.</span>
            </h2>
          </div>
          <p>
            Choose a Linux machine or a ready-to-run container. Manage both from
            one dashboard.
          </p>
        </div>
      </div>

      {/* Standalone Section 1: Linux VPS */}
      <article
        id="vps"
        className="runtime-band vps reveal"
        data-pulsing={vpsPulsing}
        data-active={vpsPulsing}
      >
        <div className="shell runtime-band-grid">
          <div className="runtime-copy">
            <div className="runtime-band-head">
              <span className="runtime-icon">
                <ServerIcon />
              </span>
              <span className="runtime-type">Virtual machine</span>
            </div>
            <h3>
              Linux VPS<span className="accent">.</span>
            </h3>
            <p className="runtime-lead">
              Choose your Linux image, set up SSH access, and take control of
              your environment.
            </p>

            <ClipTabs
              items={VPS_TABS}
              value={vpsOs}
              onChange={handleVpsChange}
              ariaLabel="Linux VPS image presets"
            />

            <div
              className={`runtime-spec-strip${activeVps.transitioning ? " transitioning" : ""}`}
            >
              <div className="runtime-spec-cell">
                <small>Free limit</small>
                <b>4 GB / 2 vCores</b>
              </div>
              <div className="runtime-spec-cell">
                <small>Storage</small>
                <b>50 GB disk</b>
              </div>
              <div className="runtime-spec-cell">
                <small>Networking</small>
                <b>{vpsData.network}</b>
              </div>
            </div>

            <div className="runtime-band-actions">
              <a className="btn dark" href="https://dash.vertexnodes.top">
                <ConsoleIcon />
                Deploy Linux VPS
              </a>
            </div>

            <SmoothAccordion summary="VPS details" bodyClassName="runtime-more">
              <p>
                Start with up to <b>4 GB RAM, 2 vCores, and 50 GB disk</b>.
                Recharge at least $5 in the dashboard to unlock increases to
                your VPS specs.
              </p>
              <p>
                Choose Ubuntu 24.04 or 22.04 LTS, Debian 13 or 12, or CentOS
                Stream 10 or 9. Use automatic placement or pick an available
                host. IPv6 is free. A public IPv4 address costs 2,500 credits.
              </p>
              <a className="textlink" href="https://dash.vertexnodes.top">
                Open the dashboard
              </a>
            </SmoothAccordion>
          </div>

          <div className="runtime-visual-panel">
            <div className="runtime-stage-art">
              <CpuModuleDrawing activeLayer={vpsData.layer} />
            </div>
            <div className="console-card" aria-live="polite">
              <div className="console-bar">
                <span>VERTEX KVM · {vpsData.image}</span>
                <span className="console-pill">
                  <i className="console-dot" aria-hidden="true" />
                  {vpsData.kernel}
                </span>
              </div>
              <div
                className={`console-body${activeVps.transitioning ? " transitioning" : ""}`}
              >
                <div className="console-line">
                  <span className="console-prompt">$</span>
                  <span>{vpsData.cmd}</span>
                </div>
                <div className="console-line console-muted">
                  <span>→ {vpsData.status}</span>
                </div>
                <div className="console-line console-muted">
                  <span>{vpsData.meta}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Standalone Section 2: Docker Containers */}
      <article
        id="docker"
        className="runtime-band docker reveal"
        data-pulsing={dockerPulsing}
        data-active={dockerPulsing}
      >
        <div className="shell runtime-band-grid">
          <div className="runtime-copy">
            <div className="runtime-band-head">
              <span className="runtime-icon">
                <CubeIcon />
              </span>
              <span className="runtime-type">Container runtime</span>
            </div>
            <h3>
              Docker containers<span className="accent">.</span>
            </h3>
            <p className="runtime-lead">
              Bring a Minecraft world, a bot, or a web app online with the
              Pterodactyl panel.
            </p>

            <ClipTabs
              items={DOCKER_TABS}
              value={dockerStack}
              onChange={handleDockerChange}
              ariaLabel="Docker container runtime presets"
            />

            <div
              className={`runtime-spec-strip${activeDocker.transitioning ? " transitioning" : ""}`}
            >
              <div className="runtime-spec-cell">
                <small>Workspace</small>
                <b>{dockerData.compute}</b>
              </div>
              <div className="runtime-spec-cell">
                <small>Storage</small>
                <b>50 GB disk</b>
              </div>
              <div className="runtime-spec-cell">
                <small>Allocation</small>
                <b>{dockerData.ports}</b>
              </div>
            </div>

            <div className="runtime-band-actions">
              <a className="btn primary" href="https://dash.vertexnodes.top">
                <CubeIcon />
                Launch container
              </a>
            </div>

            <SmoothAccordion
              summary="Container details"
              bodyClassName="runtime-more"
            >
              <p>
                Your free workspace starts with{" "}
                <b>
                  6 GB RAM, 2 shared vCores (200%), 50 GB disk, one server slot,
                  and one extra port
                </b>
                . Allocate resources across servers from the dashboard.
              </p>
              <p>
                Choose Paper, Vanilla, Forge, Fabric, BungeeCord, Velocity, or
                Geyser for Minecraft. Geyser requires one extra port. Node.js,
                Python, Bun, and Nginx cover apps, bots, and websites. Automatic
                placement is included.
              </p>
              <a className="textlink" href="https://dash.vertexnodes.top">
                Open the dashboard
              </a>
            </SmoothAccordion>
          </div>

          <div className="runtime-visual-panel">
            <div className="runtime-stage-art">
              <ContainersModuleDrawing litPods={dockerData.litPods} />
            </div>
            <div className="console-card" aria-live="polite">
              <div className="console-bar">
                <span>VERTEX PTERODACTYL · {dockerData.runtime}</span>
                <span className="console-pill">
                  <i className="console-dot" aria-hidden="true" />
                  ONLINE
                </span>
              </div>
              <div
                className={`console-body${activeDocker.transitioning ? " transitioning" : ""}`}
              >
                <div className="console-line">
                  <span className="console-prompt">$</span>
                  <span>{dockerData.cmd}</span>
                </div>
                <div className="console-line console-muted">
                  <span>→ {dockerData.status}</span>
                </div>
                <div className="console-line console-muted">
                  <span>{dockerData.meta}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
