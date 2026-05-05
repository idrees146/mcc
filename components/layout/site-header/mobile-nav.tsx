"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/lib/site-config";
import { NavLink } from "./nav-link";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open navigation menu"
          className="md:hidden text-white hover:bg-white/10 hover:text-white size-10"
        >
          <Menu className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full max-w-sm bg-background p-0 flex flex-col"
      >
        <SheetHeader className="border-b border-border/60 p-4">
          <SheetTitle className="font-heading font-black uppercase tracking-tight text-brand-navy text-xl">
            {siteConfig.shortName}
          </SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex flex-col gap-1 p-3">
          {siteConfig.nav.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              variant="mobile"
              onNavigate={() => setOpen(false)}
            />
          ))}
        </nav>
        <Separator />
        <div className="p-4 mt-auto">
          <Button
            asChild
            className="w-full h-12 bg-brand-amber text-brand-amber-foreground hover:bg-brand-amber/90 font-heading font-bold uppercase tracking-tight rounded-md"
          >
            <Link href={siteConfig.primaryCta.href} onClick={() => setOpen(false)}>
              {siteConfig.primaryCta.label}
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
