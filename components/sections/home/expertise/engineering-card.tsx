import Link from "next/link";
import { Ruler, ArrowRight } from "lucide-react";

export function EngineeringCard() {
  return (
    <article className="relative rounded-md bg-brand-surface-2 border-l-4 border-brand-amber p-6 sm:p-8 flex flex-col justify-between gap-5 min-h-[260px]">
      <div className="flex flex-col gap-2.5">
        <Ruler className="size-6 text-brand-navy" aria-hidden />
        <h3 className="font-heading font-bold text-brand-navy text-xl pt-1">
          Structural Engineering
        </h3>
        <p className="text-brand-body text-sm leading-relaxed">
          Rigorous planning and load calculations ensuring structural integrity from
          foundational blueprints to final execution.
        </p>
      </div>
      <Link
        href="/services#engineering"
        className="inline-flex items-center gap-1.5 font-heading font-bold uppercase tracking-tight text-sm text-brand-navy hover:text-brand-amber transition-colors"
      >
        Learn More
        <ArrowRight className="size-3" aria-hidden />
      </Link>
    </article>
  );
}
