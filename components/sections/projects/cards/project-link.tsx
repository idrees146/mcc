import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ProjectLinkProps = {
  href: string;
  className?: string;
};

export function ProjectLink({ href, className }: ProjectLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-1.5 font-heading font-bold uppercase tracking-tight text-sm text-brand-navy hover:text-brand-amber transition-colors",
        className,
      )}
    >
      Learn More
      <ArrowUpRight className="size-3.5" aria-hidden />
    </Link>
  );
}
