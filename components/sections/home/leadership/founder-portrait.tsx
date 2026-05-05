import Image from "next/image";

export function FounderPortrait() {
  return (
    <div className="relative isolate w-full max-w-md mx-auto lg:mx-0 lg:max-w-none">
      <span
        aria-hidden
        className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 size-12 sm:size-16 border-t-[6px] border-l-[6px] border-brand-amber rounded-tl-sm -z-10"
      />
      <div className="relative aspect-[5/6] w-full overflow-hidden rounded-sm shadow-[0_20px_25px_-5px_rgba(22,40,57,0.1),0_8px_10px_-6px_rgba(22,40,57,0.1)] bg-[#e6e8e9]">
        <Image
          src="/ceo.jpg"
          alt="Professional portrait of Mubassir Khan, founder of MCC Deveolper"
          fill
          sizes="(min-width:1024px) 480px, 100vw"
          className="object-cover grayscale"
        />
      </div>
      <div className="absolute -bottom-3 right-4 sm:-bottom-4 sm:right-8 lg:right-12 bg-brand-navy rounded-sm px-5 py-3 sm:px-6 sm:py-4 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)]">
        <p className="font-heading font-bold text-white text-base sm:text-lg leading-tight">
          Mubassir Khan
        </p>
        <p className="text-brand-amber text-[11px] sm:text-xs uppercase tracking-[0.05em] mt-0.5">
          Founder &amp; CEO
        </p>
      </div>
    </div>
  );
}
