import { Reveals } from "@/components/reveals";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteNav />
      <main id="main" className="min-h-screen">
        {children}
      </main>
      <SiteFooter />
      <Reveals />
    </>
  );
}
