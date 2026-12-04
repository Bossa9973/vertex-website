import {
  ContainersModuleDrawing,
  CpuModuleDrawing,
  CubeIcon,
  PlusIcon,
  ServerIcon,
} from "@/components/icons";

export function PlatformSection() {
  return (
    <section id="platform" className="shell block platform">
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
      <div className="platform-grid">
        <article className="runtime vps reveal">
          <div className="runtime-top">
            <span className="runtime-icon">
              <ServerIcon />
            </span>
            <span className="runtime-type">Virtual machine</span>
            <CpuModuleDrawing />
          </div>
          <h3>Linux VPS</h3>
          <p>
            Choose your Linux image, set up SSH access, and take control of your
            environment.
          </p>
          <div className="runtime-tech">Ubuntu · Debian · CentOS Stream</div>
          <details>
            <summary>
              VPS details
              <span className="roundplus">
                <PlusIcon />
              </span>
            </summary>
            <div className="runtime-more">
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
            </div>
          </details>
        </article>

        <article className="runtime docker reveal">
          <div className="runtime-top">
            <span className="runtime-icon">
              <CubeIcon />
            </span>
            <span className="runtime-type">Container runtime</span>
            <ContainersModuleDrawing />
          </div>
          <h3>Docker containers</h3>
          <p>
            Bring a Minecraft world, a bot, or a web app online with the
            Pterodactyl panel.
          </p>
          <div className="runtime-tech">Minecraft · Node.js · Python · Nginx</div>
          <details>
            <summary>
              Container details
              <span className="roundplus">
                <PlusIcon />
              </span>
            </summary>
            <div className="runtime-more">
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
            </div>
          </details>
        </article>
      </div>
    </section>
  );
}
