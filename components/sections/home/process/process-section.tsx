import { MessageSquareText, Compass, HardHat, KeyRound } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/_shared/section-heading";
import { ProcessStep } from "./process-step";

const STEPS = [
  {
    icon: <MessageSquareText className="size-6" aria-hidden />,
    title: "Consult & Scope",
    description:
      "Site visit, requirements deep-dive, regulatory review, and a transparent feasibility report within seven working days.",
  },
  {
    icon: <Compass className="size-6" aria-hidden />,
    title: "Design & Engineer",
    description:
      "Structural drawings, MEP coordination, material BOQ, and milestone schedule — all signed off before a single foundation is poured.",
  },
  {
    icon: <HardHat className="size-6" aria-hidden />,
    title: "Build & Supervise",
    description:
      "Daily site supervision, weekly progress reports with photos, and certified third-party quality inspections at every critical phase.",
  },
  {
    icon: <KeyRound className="size-6" aria-hidden />,
    title: "Handover & Warranty",
    description:
      "Snag resolution, full documentation handover, and a structural warranty covering workmanship for the long haul.",
  },
] as const;

export function ProcessSection() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy text-white py-20 sm:py-24 lg:py-28">
      <span
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:48px_48px]"
      />
      <span
        aria-hidden
        className="absolute -top-32 -right-32 -z-10 size-[420px] rounded-full bg-brand-amber/10 blur-3xl"
      />
      <Container>
        <SectionHeading
          eyebrow="How We Work"
          tone="dark"
          align="center"
          title={
            <>
              From First Call to <span className="text-brand-amber">Final Key.</span>
            </>
          }
          description="A four-stage delivery process built around predictability. Same workflow on a 5-storey block as on a 24-storey tower."
          className="mx-auto mb-12 sm:mb-16"
        />
        <ol className="grid gap-10 lg:gap-6 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <ProcessStep
              key={step.title}
              index={i + 1}
              icon={step.icon}
              title={step.title}
              description={step.description}
              isLast={i === STEPS.length - 1}
            />
          ))}
        </ol>
      </Container>
    </section>
  );
}
