import { MapPin, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { WhatsappIcon } from "@/components/icons/social-icons";

export function ContactColumn() {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-heading text-sm font-bold uppercase tracking-[0.05em] text-white">
        Contact
      </h3>
      <ul className="flex flex-col gap-4 text-sm text-brand-muted">
        <li className="flex gap-3">
          <MapPin className="size-[18px] mt-0.5 shrink-0" aria-hidden />
          <address className="not-italic leading-[22.75px]">
            {siteConfig.contact.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </li>
        <li className="flex items-center gap-3">
          <Phone className="size-[18px] shrink-0" aria-hidden />
          <a
            href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
            className="hover:text-white transition-colors"
          >
            {siteConfig.contact.phone}
          </a>
        </li>
        <li className="flex items-center gap-3">
          <WhatsappIcon className="size-[18px] shrink-0" aria-hidden />
          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            {siteConfig.contact.whatsapp}
          </a>
        </li>
        <li className="flex items-center gap-3">
          <Mail className="size-[18px] shrink-0" aria-hidden />
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="hover:text-white transition-colors break-all"
          >
            {siteConfig.contact.email}
          </a>
        </li>
      </ul>
    </div>
  );
}
