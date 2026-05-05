import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { siteConfig } from "@/lib/site-config";
import { BrandLogo } from "./brand-logo";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-brand-navy/95 supports-backdrop-filter:backdrop-blur-md shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]">
      <Container className="flex h-16 md:h-20 items-center justify-between">
        <BrandLogo />
        <DesktopNav />
        <div className="flex items-center gap-2">
          <Button
            asChild
            className="hidden md:inline-flex h-10 px-6 bg-brand-amber text-brand-amber-foreground [a]:hover:bg-brand-amber font-heading font-bold uppercase tracking-tight rounded-md shadow-[0_4px_10px_rgba(254,179,0,0.4)] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-2px_rgba(254,179,0,0.6)] active:translate-y-0 active:brightness-95"
          >
            <Link href={siteConfig.primaryCta.href}>{siteConfig.primaryCta.label}</Link>
          </Button>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
