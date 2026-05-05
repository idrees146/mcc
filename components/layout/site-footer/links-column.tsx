import Link from "next/link";

type LinkItem = { label: string; href: string };

type LinksColumnProps = {
  heading: string;
  items: readonly LinkItem[];
  highlightFirst?: boolean;
};

export function LinksColumn({ heading, items, highlightFirst = false }: LinksColumnProps) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-heading text-sm font-bold uppercase tracking-[0.05em] text-white">
        {heading}
      </h3>
      <ul className="flex flex-col gap-3">
        {items.map((item, idx) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={
                highlightFirst && idx === 0
                  ? "text-sm font-semibold text-brand-amber hover:text-brand-amber/90 transition-colors"
                  : "text-sm text-brand-muted hover:text-white transition-colors"
              }
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
