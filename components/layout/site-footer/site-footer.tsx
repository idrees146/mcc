import { Container } from "@/components/layout/container";
import { siteConfig } from "@/lib/site-config";
import { BrandColumn } from "./brand-column";
import { LinksColumn } from "./links-column";
import { ContactColumn } from "./contact-column";
import { CopyrightBar } from "./copyright-bar";

export function SiteFooter() {
  return (
    <footer className="bg-brand-navy border-t border-white/5 text-white pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12">
          <BrandColumn />
          <LinksColumn
            heading="Expertise"
            items={siteConfig.footer.expertise}
            highlightFirst
          />
          <LinksColumn heading="Legal" items={siteConfig.footer.legal} />
          <ContactColumn />
        </div>
        <CopyrightBar />
      </Container>
    </footer>
  );
}
