import Link from "next/link";
import type { PolicyTocItem } from "@/types/nodaroo";

interface PolicyLayoutProps {
  title: string;
  intro: string;
  articleLabel: string;
  toc: PolicyTocItem[];
  children: React.ReactNode;
}

export function PolicyLayout({
  title,
  intro,
  articleLabel,
  toc,
  children,
}: PolicyLayoutProps) {
  return (
    <div className="policy-page">
      <a className="policy-skip" href="#main">
        Skip to policy
      </a>
      <header className="policy-header">
        <Link className="policy-brand" href="/" aria-label="Vertex home">
          <img src="/mark.png" width={34} height={34} alt="" />
          Vertex
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/">Home</Link>
          <a className="policy-dashboard" href="https://dash.vertexnodes.top">
            Dashboard
          </a>
        </nav>
      </header>
      <main id="main" className="policy-main">
        <header className="policy-intro">
          <nav className="policy-crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Legal</span>
          </nav>
          <h1>
            {title}
            <span aria-hidden="true">.</span>
          </h1>
          <p>{intro}</p>
          <div className="policy-date">
            Draft for review <span aria-hidden="true">/</span>{" "}
            <time dateTime="2026-12-02">December 2, 2026</time>
          </div>
        </header>
        <div className="policy-layout">
          <aside>
            <details className="policy-toc" open>
              <summary>On this page</summary>
              <nav aria-label="Policy sections">
                {toc.map((item) => (
                  <a key={item.id} href={`#${item.id}`}>
                    {item.label}
                  </a>
                ))}
              </nav>
            </details>
          </aside>
          <article className="policy-text" aria-label={articleLabel}>
            {children}
          </article>
        </div>
      </main>
      <footer className="policy-footer">
        <Link className="policy-brand" href="/" aria-label="Vertex home">
          <img src="/mark.png" width={30} height={30} alt="" />
          Vertex
        </Link>
        <nav aria-label="Footer navigation">
          <Link href="/terms">Terms of service</Link>
          <Link href="/privacy">Privacy policy</Link>
          <a href="https://dash.vertexnodes.top">Dashboard</a>
        </nav>
      </footer>
    </div>
  );
}
