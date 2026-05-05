import { CtaBand } from "@/components/sections/_shared/cta-band";

export function HomeCta() {
  return (
    <CtaBand
      tone="dark"
      title={
        <>
          Ready to Break Ground on
          <br />
          Your Next Project?
        </>
      }
      description="From feasibility to handover, our team is built for the long haul. Tell us about your site, your timeline, and the structure you have in mind — we'll respond within one business day."
      primaryAction={{ label: "Request a Bid", href: "/contact" }}
      secondaryAction={{ label: "Explore Services", href: "/services" }}
    />
  );
}
