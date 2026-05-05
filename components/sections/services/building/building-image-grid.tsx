import Image from "next/image";

export function BuildingImageGrid() {
  return (
    <div className="relative">
      <span
        aria-hidden
        className="hidden lg:block absolute -inset-4 -z-10 bg-brand-surface-2 border border-brand-border/20"
      />
      <div className="relative grid grid-cols-2 gap-4">
        <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-md">
          <Image
            src="/structure1.jpg"
            alt="Steel-frame building under construction"
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="relative aspect-square overflow-hidden rounded-md">
          <Image
            src="/structure2.jpg"
            alt="Rebar grid prepared for concrete pour"
            fill
            sizes="(min-width:1024px) 25vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="relative isolate aspect-square overflow-hidden rounded-md flex flex-col justify-end text-white p-5 sm:p-6">
          <Image
            src="/structure3.jpg"
            alt="Completed multi-story commercial structure"
            fill
            sizes="(min-width:1024px) 25vw, 50vw"
            className="object-cover -z-10"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy via-brand-navy/70 to-brand-navy/20"
          />
          <p className="font-heading font-black text-brand-amber text-3xl sm:text-4xl leading-none">
            150+
          </p>
          <p className="text-[#b5c8df] text-xs sm:text-sm leading-snug pt-1">
            Major structures completed.
          </p>
        </div>
      </div>
    </div>
  );
}
