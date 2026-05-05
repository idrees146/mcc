import { StatsRow } from "./stats-row";

export function LeadershipContent() {
  return (
    <div className="flex flex-col gap-5">
      <p className="font-bold text-sm uppercase tracking-[0.15em] text-brand-amber">
        Leadership
      </p>
      <h2 className="font-heading font-black uppercase text-brand-navy text-4xl sm:text-5xl tracking-[-0.03em] leading-[1.05]">
        Driven by Vision.
        <br />
        Built on Integrity.
      </h2>
      <blockquote className="text-base sm:text-lg leading-relaxed text-brand-body italic pt-2 border-0">
        &ldquo;At MCC Deveolper, we don&apos;t just build structures; we lay the
        foundation for Islamabad&apos;s future. Our commitment to architectural precision
        and engineering excellence is unwavering. Every ton of asphalt poured and every
        steel beam erected is a testament to our dedication to quality.&rdquo;
      </blockquote>
      <StatsRow />
    </div>
  );
}
