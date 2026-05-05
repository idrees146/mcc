import { siteConfig } from "@/lib/site-config";

export function CopyrightBar() {
  const year = new Date().getFullYear();
  return (
    <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
      <p className="text-sm text-brand-muted">
        © {year} {siteConfig.name} Islamabad. All rights reserved.
      </p>
      <p className="text-xs text-brand-muted">Precision Built.</p>
    </div>
  );
}
