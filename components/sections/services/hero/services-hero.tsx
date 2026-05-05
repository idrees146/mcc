import Image from "next/image";
import { Container } from "@/components/layout/container";

export function ServicesHero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy text-white">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/services.jpg"
          alt="Heavy construction equipment at a commercial development site"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/80 to-brand-navy/30"
        />
      </div>

      <Container className="relative py-20 sm:py-28 lg:py-36">
        <div className="flex flex-col gap-6 max-w-[768px]">
          <p className="font-bold text-sm uppercase tracking-[0.15em] text-brand-amber">
            Our Expertise
          </p>
          <h1 className="font-heading font-black uppercase tracking-[-0.04em] text-[clamp(2.25rem,7vw,4.5rem)] leading-[1]">
            Structural Integrity. Engineered Precision.
          </h1>
          <p className="max-w-[640px] text-base sm:text-lg lg:text-xl text-[#b5c8df] leading-relaxed">
            We don&apos;t just build; we engineer foundations for the future. From vertical
            commercial structures to expansive road networks, our services are rooted in
            technical excellence and unwavering quality.
          </p>
        </div>
      </Container>
    </section>
  );
}
