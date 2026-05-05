import * as React from "react";

type PavingFeatureCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

export function PavingFeatureCard({ icon, title, description }: PavingFeatureCardProps) {
  return (
    <article className="flex flex-col gap-3 rounded-md bg-[#2c3e50] border border-white/5 p-6">
      <div className="size-9 text-brand-amber" aria-hidden>
        {icon}
      </div>
      <h3 className="font-heading font-bold text-white text-lg sm:text-xl pt-1">
        {title}
      </h3>
      <p className="text-[#b5c8df] text-sm leading-relaxed">{description}</p>
    </article>
  );
}
