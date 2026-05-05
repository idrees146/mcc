import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy text-white min-h-[80vh] flex items-center">
      <Image
        src="/hero.jpg"
        alt="Construction site skyline in Islamabad at dusk"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-navy via-brand-navy/85 to-brand-navy/40"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.06] mix-blend-luminosity"
        style={{
          backgroundImage:
            "linear-gradient(135deg, transparent 0%, transparent 40%, rgba(255,255,255,0.6) 40%, rgba(255,255,255,0.6) 41%, transparent 41%, transparent 100%), linear-gradient(45deg, transparent 0%, transparent 60%, rgba(255,255,255,0.4) 60%, rgba(255,255,255,0.4) 61%, transparent 61%, transparent 100%)",
          backgroundSize: "120px 120px",
        }}
      />
      <div
        aria-hidden
        className="absolute top-0 inset-x-0 h-3 bg-[linear-gradient(90deg,rgba(0,0,0,0.5)_0%,transparent_60%)] opacity-50"
      />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="flex flex-col gap-7 sm:gap-8 max-w-[920px]">
          <div className="inline-flex items-center gap-2 self-start rounded-full bg-black/30 border border-white/10 px-4 py-1.5">
            <span aria-hidden className="size-1.5 rounded-full bg-brand-amber" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.15em] text-white/90">
              Islamabad&apos;s Premier Developer
            </span>
          </div>

          <h1 className="font-heading font-black uppercase tracking-[-0.04em] text-white text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.95]">
            <span className="block whitespace-nowrap">Building</span>
            <span className="block whitespace-nowrap text-brand-amber">the Future</span>
            <span className="block whitespace-nowrap">of Islamabad.</span>
          </h1>

          <p className="border-l-4 border-brand-amber pl-5 sm:pl-7 py-1 max-w-[560px] text-base sm:text-lg text-brand-soft leading-relaxed">
            Delivering uncompromising quality in structural engineering, road
            infrastructure, and commercial development across the capital region.
            Precision from the ground up.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
            <Button
              asChild
              className="h-12 px-7 bg-brand-amber text-brand-amber-foreground hover:bg-brand-amber/90 font-heading font-bold uppercase tracking-tight rounded-md shadow-lg"
            >
              <Link href="/projects">
                View Our Projects
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              className="h-12 px-7 bg-white/[0.04] border border-white/10 text-white hover:bg-white/10 hover:text-white font-heading font-bold uppercase tracking-tight rounded-md"
            >
              <Link href="/services">Our Expertise</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
