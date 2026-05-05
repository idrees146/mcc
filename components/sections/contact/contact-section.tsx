import { Container } from "@/components/layout/container";
import { ContactInfo } from "./info/contact-info";
import { ContactForm } from "./form/contact-form";

export function ContactSection() {
  return (
    <section className="bg-brand-surface py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5">
            <ContactInfo />
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
