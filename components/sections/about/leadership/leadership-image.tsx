import Image from "next/image";

export function LeadershipImage() {
  return (
    <div className="relative">
      <span
        aria-hidden
        className="hidden lg:block absolute inset-y-4 right-[-32px] left-0 bg-brand-soft border border-brand-border/30 -z-10"
      />
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#e6e8e9]">
        <Image
          src="/ceo.jpg"
          alt="Portrait of Mubassir Khan, founder of MCC Deveolper, on a construction site"
          fill
          sizes="(min-width:1024px) 60vw, 100vw"
          className="object-cover mix-blend-multiply opacity-90"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 bg-gradient-to-t from-brand-navy to-transparent">
          <div className="bg-white/95 supports-backdrop-filter:backdrop-blur-sm border-l-4 border-brand-amber pl-7 pr-6 py-5 sm:py-6 max-w-fit">
            <p className="font-heading font-black uppercase text-brand-navy text-xl sm:text-2xl tracking-[-0.025em]">
              Mubassir Khan
            </p>
            <p className="font-semibold text-[#7e5700] text-xs sm:text-sm uppercase tracking-[0.05em] mt-1">
              Founder &amp; Owner
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
