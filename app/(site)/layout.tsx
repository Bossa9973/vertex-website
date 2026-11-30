import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#06070a] text-[#f8fafc]">
      <SiteNav />
      <main id="main" className="min-h-[100dvh] flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
