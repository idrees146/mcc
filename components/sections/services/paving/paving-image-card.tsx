import Image from "next/image";

export function PavingImageCard() {
  return (
    <div className="relative">
      <span
        aria-hidden
        className="absolute -inset-6 -z-10 bg-brand-amber/15 blur-3xl rounded-full"
      />
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md border-4 border-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] lg:-rotate-[1deg]">
        <Image
          src="/asphalt.jpg"
          alt="Freshly paved asphalt road with sharp yellow safety markings"
          fill
          sizes="(min-width:1024px) 40vw, 100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
