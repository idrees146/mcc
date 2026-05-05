import { Container } from "@/components/layout/container";
import { Sparkles } from "lucide-react";

export function ProjectsHero() {
  return (
    <section className="relative bg-brand-surface-2 border-b border-brand-border/30 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-brand-surface-2 via-brand-surface to-brand-surface-2"
      />
      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="flex flex-col gap-6 max-w-[768px]">
          <div className="inline-flex items-center gap-2 self-start">
            <Sparkles className="size-4 text-brand-amber" aria-hidden />
            <span className="font-bold text-sm uppercase tracking-[0.15em] text-brand-amber">
              Our Portfolio
            </span>
          </div>
          <h1 className="font-heading font-black uppercase tracking-[-0.04em] text-brand-navy text-[clamp(2.25rem,7vw,4.5rem)] leading-[1]">
            Built on Precision.
            <br />
            Engineered to Last.
          </h1>
          <p className="border-l-4 border-brand-amber pl-5 sm:pl-7 py-2 max-w-[640px] text-base sm:text-lg lg:text-xl text-brand-body leading-relaxed">
            From asphalt arteries to commercial landmarks, every project we deliver carries
            the same uncompromising standard of structural integrity, finish, and long-term
            performance.
          </p>
        </div>
      </Container>
    </section>
  );
}
