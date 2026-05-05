import Image from "next/image";
import { Ruler } from "lucide-react";

export function PavingCard() {
  return (
    <article className="relative isolate overflow-hidden rounded-md min-h-[260px] lg:min-h-0 flex flex-col justify-end p-6 sm:p-8 bg-brand-navy">
      <Image
        src="/asphalt.jpg"
        alt="Freshly paved asphalt road with sharp yellow safety markings"
        fill
        sizes="(min-width:1024px) 25vw, 100vw"
        className="object-cover opacity-50 mix-blend-luminosity -z-10"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy via-brand-navy/60 to-brand-navy/30"
      />
      <div className="flex flex-col gap-2.5">
        <Ruler className="size-6 text-brand-amber" aria-hidden />
        <h3 className="font-heading font-bold text-white text-xl pt-1">
          Asphalt Paving
        </h3>
        <p className="text-brand-soft text-sm leading-relaxed">
          Precision-engineered road networks and paving solutions designed for maximum
          durability and smooth transport flow across the capital.
        </p>
      </div>
    </article>
  );
}
