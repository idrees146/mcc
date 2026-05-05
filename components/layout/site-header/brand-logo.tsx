import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

type BrandLogoProps = {
  className?: string;
  tone?: "light" | "dark";
};

export function BrandLogo({ className, tone = "light" }: BrandLogoProps) {
  const isLight = tone === "light";
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn(
        "group inline-flex items-center gap-2.5 leading-none",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "flex h-9 w-1.5 rounded-full bg-brand-amber transition-all duration-200 group-hover:h-10",
          !isLight && "bg-brand-amber",
        )}
      />
      <span
        className={cn(
          "font-display uppercase tracking-[0.04em] text-2xl sm:text-3xl translate-y-px",
          isLight ? "text-white" : "text-brand-navy",
        )}
      >
        MCC{" "}
        <span className={cn(isLight ? "text-brand-amber" : "text-brand-amber")}>
          Deveolper
        </span>
      </span>
    </Link>
  );
}
