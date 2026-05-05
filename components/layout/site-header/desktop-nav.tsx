import { siteConfig } from "@/lib/site-config";
import { NavLink } from "./nav-link";

export function DesktopNav() {
  return (
    <nav aria-label="Main" className="hidden md:flex items-center gap-6 lg:gap-8">
      {siteConfig.nav.map((item) => (
        <NavLink key={item.href} href={item.href} label={item.label} />
      ))}
    </nav>
  );
}
