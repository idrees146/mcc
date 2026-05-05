import Image from "next/image";
import Link from "next/link";
import { Building2, ArrowRight } from "lucide-react";

export function FeaturedExpertiseCard() {
  return (
    <article className="relative isolate overflow-hidden rounded-md h-full min-h-[400px] lg:min-h-full flex flex-col justify-end p-6 sm:p-8">
      <Image
        src="/buildings.jpg"
        alt="Modern commercial building with steel and glass facade"
        fill
        sizes="(min-width:1024px) 50vw, 100vw"
        className="object-cover -z-10"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy via-brand-navy/55 to-transparent"
      />
      <div className="flex flex-col gap-3 max-w-[460px]">
        <Building2 className="size-7 text-brand-amber" aria-hidden />
        <h3 className="font-heading font-bold text-white text-xl sm:text-2xl leading-tight pt-1">
          Building Construction
        </h3>
        <p className="text-brand-surface-2/95 text-sm sm:text-base leading-relaxed">
          From towering commercial plazas to high-end residential complexes, we engineer
          structures that stand the test of time using advanced materials and
          methodologies.
        </p>
        <Link
          href="/services#building"
          className="inline-flex items-center gap-1.5 pt-2 font-heading font-bold uppercase tracking-tight text-sm text-brand-amber hover:text-brand-amber/80 transition-colors"
        >
          Explore Projects
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
