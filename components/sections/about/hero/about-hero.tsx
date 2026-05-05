import Image from "next/image";
import { MapPin } from "lucide-react";
import { Container } from "@/components/layout/container";
import { AboutHeroStats } from "./about-hero-stats";

export function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy text-white">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/about.jpg"
          alt="Heavy construction machinery silhouetted against a golden hour sky in Islamabad"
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
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12">
          <div className="flex flex-col gap-6 max-w-[768px]">
            <div className="inline-flex items-center gap-3 self-start border-l-4 border-brand-amber bg-white/5 supports-backdrop-filter:backdrop-blur-md pl-5 pr-4 py-2">
              <MapPin className="size-4 text-brand-amber" aria-hidden />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-white">
                Islamabad, Pakistan
              </span>
            </div>
            <h1 className="font-heading font-black uppercase tracking-[-0.04em] text-[clamp(2.25rem,7vw,4.5rem)] leading-[1]">
              <span className="block">Building the</span>
              <span className="block text-brand-amber">Master Plan.</span>
            </h1>
            <p className="border-l border-white/20 pl-6 max-w-[640px] text-base sm:text-lg lg:text-xl text-[#b5c8df] leading-relaxed">
              For over two decades, MCC Deveolper has been the foundational force behind
              Islamabad&apos;s most ambitious infrastructural and commercial projects. We
              don&apos;t just build; we engineer permanence.
            </p>
          </div>
          <AboutHeroStats />
        </div>
      </Container>
    </section>
  );
}
