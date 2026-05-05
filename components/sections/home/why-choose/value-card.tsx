import * as React from "react";

type ValueCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

export function ValueCard({ icon, title, description }: ValueCardProps) {
  return (
    <article className="group flex flex-col gap-3 p-6 rounded-md border border-brand-border/40 bg-white hover:border-brand-amber/40 hover:shadow-[0_8px_24px_-12px_rgba(22,40,57,0.18)] transition-all duration-200">
      <span
        aria-hidden
        className="flex size-12 items-center justify-center rounded-md bg-brand-amber/15 text-brand-amber group-hover:bg-brand-amber group-hover:text-brand-amber-foreground transition-colors"
      >
        {icon}
      </span>
      <h3 className="font-heading font-bold text-brand-navy text-lg leading-tight">
        {title}
      </h3>
      <p className="text-brand-body text-sm leading-relaxed">{description}</p>
    </article>
  );
}
