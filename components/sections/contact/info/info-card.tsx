import * as React from "react";

type InfoCardProps = {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
};

export function InfoCard({ icon, label, children }: InfoCardProps) {
  return (
    <div className="flex gap-4">
      <div
        className="size-11 shrink-0 flex items-center justify-center rounded-md bg-brand-surface-2 text-brand-navy"
        aria-hidden
      >
        {icon}
      </div>
      <div className="flex flex-col gap-1 min-w-0 pt-0.5">
        <p className="font-heading font-bold text-brand-navy text-xs sm:text-sm uppercase tracking-[0.05em]">
          {label}
        </p>
        <div className="text-brand-body text-sm sm:text-base leading-relaxed break-words">
          {children}
        </div>
      </div>
    </div>
  );
}
