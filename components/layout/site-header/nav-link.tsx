"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type NavLinkProps = {
  href: string;
  label: string;
  variant?: "desktop" | "mobile";
  onNavigate?: () => void;
};

export function NavLink({ href, label, variant = "desktop", onNavigate }: NavLinkProps) {
  const pathname = usePathname();
  const isActive =
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  if (variant === "mobile") {
    return (
      <Link
        href={href}
        onClick={onNavigate}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "flex items-center justify-between rounded-md px-4 py-3 font-heading text-base font-bold uppercase tracking-tight transition-colors",
          isActive
            ? "bg-brand-amber/10 text-brand-amber"
            : "text-brand-navy hover:bg-brand-surface-2",
        )}
      >
        {label}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group relative font-heading text-sm lg:text-base font-bold uppercase tracking-tight transition-colors py-1.5",
        isActive ? "text-brand-amber" : "text-white/80 hover:text-white",
      )}
    >
      {label}
      <span
        aria-hidden
        className={cn(
          "absolute -bottom-1 left-0 h-0.5 rounded-full transition-all duration-300 ease-out",
          isActive
            ? "right-0 bg-brand-amber"
            : "right-full bg-white/60 group-hover:right-0",
        )}
      />
    </Link>
  );
}
