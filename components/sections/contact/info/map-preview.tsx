import { MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const MAP_QUERY = encodeURIComponent(siteConfig.contact.addressLines.join(", "));

export function MapPreview() {
  return (
    <a
      href={`https://maps.google.com/?q=${MAP_QUERY}`}
      target="_blank"
      rel="noreferrer"
      aria-label={`View MCC Deveolper office location on Google Maps: ${siteConfig.contact.addressLines.join(", ")}`}
      className="relative isolate block aspect-[4/3] sm:aspect-[5/3] w-full overflow-hidden rounded-md group bg-brand-surface-2"
    >
      <span
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(135deg,#e6ecf2_0%,#cdd6df_100%)]"
      />
      <span
        aria-hidden
        className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(22,40,57,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(22,40,57,0.08)_1px,transparent_1px)] [background-size:36px_36px]"
      />
      <span
        aria-hidden
        className="absolute inset-0 opacity-50 [background-image:linear-gradient(115deg,transparent_45%,rgba(254,179,0,0.18)_46%,rgba(254,179,0,0.18)_47%,transparent_48%),linear-gradient(75deg,transparent_30%,rgba(22,40,57,0.12)_31%,rgba(22,40,57,0.12)_32%,transparent_33%)]"
      />
      <span
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full transition-transform duration-300 group-hover:-translate-y-[110%]"
      >
        <span className="relative flex flex-col items-center">
          <span className="flex size-11 items-center justify-center rounded-full bg-brand-amber text-brand-amber-foreground shadow-[0_8px_20px_-4px_rgba(254,179,0,0.6)]">
            <MapPin className="size-5" />
          </span>
          <span className="-mt-1 size-2 rotate-45 bg-brand-amber" />
        </span>
      </span>
      <span className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-sm bg-brand-navy/95 supports-backdrop-filter:backdrop-blur-sm text-white px-3 py-2 shadow-md">
        <span className="text-[11px] sm:text-xs font-heading font-bold uppercase tracking-[0.1em] truncate">
          {siteConfig.contact.addressLines[0]}, {siteConfig.contact.addressLines[1]}
        </span>
        <span className="shrink-0 text-[10px] sm:text-[11px] font-heading font-bold uppercase tracking-[0.1em] text-brand-amber">
          Open Map →
        </span>
      </span>
    </a>
  );
}
