import * as React from "react";

type FeatureBulletProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

export function FeatureBullet({ icon, title, description }: FeatureBulletProps) {
  return (
    <div className="flex gap-4">
      <div className="size-10 shrink-0 flex items-center justify-center rounded-md bg-brand-amber/15 text-brand-amber">
        {icon}
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="font-heading font-bold text-brand-navy text-base sm:text-lg">
          {title}
        </h3>
        <p className="text-brand-body text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
