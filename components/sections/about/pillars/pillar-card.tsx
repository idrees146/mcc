import * as React from "react";
import { cn } from "@/lib/utils";

type PillarCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
};

export function PillarCard({ icon, title, description, className }: PillarCardProps) {
  return (
    <article
      className={cn(
        "relative bg-white border border-brand-border/30 p-8 sm:p-10 flex flex-col gap-6 overflow-hidden h-full",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute -top-12 -right-12 size-32 bg-brand-surface-2 rounded-bl-xl"
      />
      <div className="relative size-9 text-brand-amber" aria-hidden>
        {icon}
      </div>
      <h3 className="relative font-heading font-bold text-brand-navy text-xl sm:text-2xl uppercase tracking-tight">
        {title}
      </h3>
      <p className="relative text-brand-body text-base leading-relaxed">{description}</p>
    </article>
  );
}
