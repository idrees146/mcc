import * as React from "react";

type LeadershipFeatureProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

export function LeadershipFeature({ icon, title, description }: LeadershipFeatureProps) {
  return (
    <div className="flex gap-4">
      <div className="size-10 shrink-0 flex items-center justify-center rounded-md bg-brand-amber/10 text-brand-amber">
        {icon}
      </div>
      <div className="flex flex-col gap-1">
        <h4 className="font-heading font-bold text-brand-navy text-sm uppercase tracking-[0.025em]">
          {title}
        </h4>
        <p className="text-brand-body text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
