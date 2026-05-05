import Image from "next/image";
import { Container } from "@/components/layout/container";

export function ContactHero() {
  return (
    <section className="bg-brand-surface pt-10 sm:pt-14 lg:pt-16">
      <Container>
        <div className="relative isolate overflow-hidden rounded-md bg-brand-navy text-white text-center px-6 sm:px-10 py-20 sm:py-28 lg:py-36">
          <Image
            src="/services.jpg"
            alt=""
            aria-hidden
            fill
            sizes="(min-width:1280px) 1200px, 100vw"
            className="object-cover -z-10 opacity-35"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-navy via-brand-navy/85 to-brand-navy/70"
          />
          <div
            aria-hidden
            className="absolute inset-0 opacity-40 mix-blend-overlay bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.18),transparent_55%)]"
          />
          <div
            aria-hidden
            className="absolute -top-12 left-12 w-2/3 h-px rotate-[8deg] bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />
          <div className="relative mx-auto max-w-3xl flex flex-col items-center gap-6">
            <h1 className="font-heading font-black uppercase tracking-[-0.04em] text-[clamp(2.5rem,8vw,5.5rem)] leading-[1]">
              Build With Us
            </h1>
            <p className="max-w-2xl text-base sm:text-lg lg:text-xl text-[#b5c8df] leading-relaxed">
              Connect with MCC Deveolper to discuss your next major infrastructure or
              architectural project in Islamabad.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
