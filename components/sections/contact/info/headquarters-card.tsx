import { MapPin, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { WhatsappIcon } from "@/components/icons/social-icons";
import { InfoCard } from "./info-card";

export function HeadquartersCard() {
  return (
    <div className="bg-white border border-brand-border/30 border-l-4 border-l-brand-amber rounded-md p-6 sm:p-8 lg:p-10 flex flex-col gap-6 sm:gap-7 shadow-sm">
      <h2 className="font-heading font-black uppercase text-brand-navy text-xl sm:text-2xl tracking-[-0.025em]">
        Corporate Headquarters
      </h2>

      <InfoCard icon={<MapPin className="size-5" />} label="Location">
        <address className="not-italic">
          {siteConfig.contact.addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
      </InfoCard>

      <InfoCard icon={<Phone className="size-5" />} label="Direct Line">
        <a
          href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
          className="block hover:text-brand-amber transition-colors"
        >
          {siteConfig.contact.phone}
        </a>
        <span className="block text-brand-body/80">{siteConfig.contact.hours}</span>
      </InfoCard>

      <InfoCard icon={<WhatsappIcon className="size-5" />} label="WhatsApp">
        <a
          href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block hover:text-brand-amber transition-colors"
        >
          {siteConfig.contact.whatsapp}
        </a>
      </InfoCard>

      <InfoCard icon={<Mail className="size-5" />} label="Email">
        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="block hover:text-brand-amber transition-colors"
        >
          {siteConfig.contact.email}
        </a>
        <a
          href={`mailto:${siteConfig.contact.emailSecondary}`}
          className="block hover:text-brand-amber transition-colors"
        >
          {siteConfig.contact.emailSecondary}
        </a>
      </InfoCard>
    </div>
  );
}
