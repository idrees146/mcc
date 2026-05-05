import * as React from "react";

type SpecCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

export function SpecCard({ icon, title, description }: SpecCardProps) {
  return (
    <div className="border-l-4 border-[#7e5700] bg-white pl-5 pr-4 py-5 flex flex-col gap-2 h-full">
      <div className="size-7 text-[#7e5700]" aria-hidden>
        {icon}
      </div>
      <h3 className="font-heading font-bold text-brand-navy text-base sm:text-lg leading-tight pt-1">
        {title}
      </h3>
      <p className="text-brand-body text-sm leading-relaxed">{description}</p>
    </div>
  );
}
