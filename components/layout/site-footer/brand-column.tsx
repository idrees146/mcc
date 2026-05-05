import Link from "next/link";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "@/components/icons/social-icons";
import { siteConfig } from "@/lib/site-config";

const ICONS = {
  linkedin: LinkedinIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
} as const;

export function BrandColumn() {
  return (
    <div className="flex flex-col gap-4">
      <Link
        href="/"
        className="group inline-flex items-center gap-2.5 leading-none self-start"
      >
        <span
          aria-hidden
          className="flex h-8 w-1.5 rounded-full bg-brand-amber transition-all duration-200 group-hover:h-9"
        />
        <span className="font-display uppercase tracking-[0.04em] text-2xl text-white translate-y-px">
          MCC <span className="text-brand-amber">Deveolper</span>
        </span>
      </Link>
      <p className="text-sm leading-[22.75px] text-brand-muted max-w-[280px]">
        {siteConfig.tagline}
      </p>
      <ul className="flex items-center gap-3 pt-2">
        {siteConfig.socials.map((social) => {
          const Icon = ICONS[social.icon as keyof typeof ICONS];
          return (
            <li key={social.label}>
              <Link
                href={social.href}
                aria-label={social.label}
                className="flex size-10 items-center justify-center rounded-md bg-white/5 text-white/80 hover:bg-white/10 hover:text-brand-amber transition-colors"
              >
                <Icon className="size-[18px]" aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
