import Link from "next/link";
import { WhatsappIcon } from "@/components/icons/social-icons";
import { siteConfig } from "@/lib/site-config";

const WHATSAPP_DIGITS = siteConfig.contact.whatsapp.replace(/\D/g, "");
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(
  "Hi MCC Deveolper, I'd like to discuss a project.",
)}`;

export function WhatsAppFloat() {
  return (
    <Link
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MCC Deveolper on WhatsApp"
      className="group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex items-center"
    >
      <span className="pointer-events-none mr-3 hidden lg:flex items-center gap-2 rounded-full bg-brand-navy text-white text-xs font-heading font-bold uppercase tracking-[0.1em] px-4 py-2.5 shadow-[0_8px_22px_-6px_rgba(0,0,0,0.5)] opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
        <span className="size-1.5 rounded-full bg-[#25D366]" aria-hidden />
        Chat with us
      </span>
      <span className="relative flex size-14 sm:size-16 items-center justify-center">
        <span
          aria-hidden
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping"
        />
        <span
          aria-hidden
          className="absolute -inset-1 rounded-full bg-[#25D366]/30 blur-md transition-opacity duration-300 group-hover:opacity-80"
        />
        <span className="relative flex size-full items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.65)] ring-4 ring-white/15 transition-all duration-200 group-hover:scale-110 group-hover:ring-white/30 group-active:scale-95">
          <WhatsappIcon className="size-7 sm:size-8" aria-hidden />
        </span>
      </span>
    </Link>
  );
}
