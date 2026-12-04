import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="shell foot-row">
        <Link className="wordmark" href="/" aria-label="Vertex home">
          <img src="/mark.png" alt="" />
          Vertex
        </Link>
        <nav aria-label="Footer navigation">
          <Link href="/terms">Terms of Service</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <a href="https://dash.vertexnodes.top">Dashboard</a>
        </nav>
        <small>© 2026 Vertex</small>
      </div>
    </footer>
  );
}
