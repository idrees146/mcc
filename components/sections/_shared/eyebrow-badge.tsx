import * as React from "react";
import { cn } from "@/lib/utils";

type EyebrowBadgeProps = {
  children: React.ReactNode;
  className?: string;
  withDot?: boolean;
};

export function EyebrowBadge({ children, className, withDot = true }: EyebrowBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-4 py-2 supports-backdrop-filter:backdrop-blur-md",
        className,
      )}
    >
      {withDot ? (
        <span aria-hidden className="size-2 rounded-full bg-brand-amber" />
      ) : null}
      <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.15em] text-white">
        {children}
      </span>
    </div>
  );
}
