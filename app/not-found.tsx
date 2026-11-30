import { ArrowLeft, ArrowRight, TerminalWindow } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main
        id="main"
        className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 pt-24 pb-16 text-text"
      >
        <div
          className="blueprint-grid pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div
          className="grain pointer-events-none absolute inset-0 opacity-30"
          aria-hidden="true"
        />

        <div className="panel-surface relative z-10 w-full max-w-xl rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="panel-well inline-flex items-center justify-center rounded-lg p-3 text-blue-400">
              <TerminalWindow size={24} weight="duotone" aria-hidden="true" />
            </div>
            <span className="caption-3 font-mono text-blue-400">
              Error 404
            </span>
          </div>

          <h1 className="heading-2 mt-6 text-white">Page not found</h1>

          <p className="body-3 mt-4 text-muted">
            The route you requested does not exist on Vertex Nodes or has
            moved. Return home or check our bare metal KVM plans and live node
            status.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="panel-cta button-md inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              <ArrowLeft size={16} weight="bold" aria-hidden="true" />
              <span>Return home</span>
            </Link>

            <Link
              href="/plans"
              className="button-md inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-black/60 px-3 py-2 text-neutral-300 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/20 hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              <span>Browse plans</span>
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>

            <Link
              href="/status"
              className="button-md inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-black/60 px-3 py-2 text-neutral-300 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/20 hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              <span>Node status</span>
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
