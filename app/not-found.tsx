import { ArrowLeft, TerminalWindow } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";

export default function NotFound() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-black text-white">
      <SiteNav />
      <main
        id="main"
        className="relative flex min-h-[100dvh] flex-1 items-center justify-center overflow-hidden bg-black px-6 py-24 text-white"
      >
        <div
          className="grain pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-xl rounded-2xl border border-[#272727] bg-[#181818] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center justify-center rounded-lg border border-[#272727] bg-black p-2 text-white/65">
              <TerminalWindow size={20} weight="regular" aria-hidden="true" />
            </div>
            <span className="caption-3 font-mono tabular-nums text-white/65">
              404
            </span>
          </div>

          <h1 className="heading-2 mt-6 text-white">Page not found</h1>

          <p className="body-3 mt-4 text-white/65">
            The route you requested does not exist on Vertex Nodes or has moved.
            Return home or inspect bare metal KVM plans and live node status.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/"
              className="button-md inline-flex items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 text-black transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-neutral-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
            >
              <ArrowLeft size={16} weight="regular" aria-hidden="true" />
              <span>Return home</span>
            </Link>

            <Link
              href="/plans"
              className="title-4 rounded-lg px-3 py-2 text-white/65 transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
            >
              Plans
            </Link>

            <Link
              href="/status"
              className="title-4 rounded-lg px-3 py-2 text-white/65 transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
            >
              Status
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
