import * as React from "react";

type ProcessStepProps = {
  index: number;
  icon: React.ReactNode;
  title: string;
  description: string;
  isLast?: boolean;
};

export function ProcessStep({ index, icon, title, description, isLast }: ProcessStepProps) {
  return (
    <li className="relative flex flex-col gap-4">
      {!isLast ? (
        <span
          aria-hidden
          className="hidden lg:block absolute top-7 left-14 right-[-1.5rem] h-px bg-gradient-to-r from-brand-amber/40 via-white/10 to-transparent"
        />
      ) : null}
      <div className="flex items-center gap-4">
        <span
          aria-hidden
          className="relative flex size-14 shrink-0 items-center justify-center rounded-md bg-brand-amber text-brand-amber-foreground shadow-[0_8px_22px_-6px_rgba(254,179,0,0.55)]"
        >
          {icon}
          <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-brand-navy text-brand-amber text-[11px] font-heading font-black ring-2 ring-brand-amber/40">
            {index.toString().padStart(2, "0")}
          </span>
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-heading font-bold text-white text-lg leading-tight">
          {title}
        </h3>
        <p className="text-brand-soft/85 text-sm leading-relaxed">{description}</p>
      </div>
    </li>
  );
}
