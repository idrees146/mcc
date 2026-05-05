import type { Metadata } from "next";
import { ContactHero } from "@/components/sections/contact/hero/contact-hero";
import { ContactSection } from "@/components/sections/contact/contact-section";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with MCC Deveolper to discuss building construction, asphalt paving, and roadwork projects across Islamabad. Estimating team responds within 48 hours.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactSection />
    </>
  );
}
