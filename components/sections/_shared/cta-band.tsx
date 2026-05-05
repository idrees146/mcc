import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CtaBandProps = {
  title: React.ReactNode;
  description: React.ReactNode;
  primaryAction: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
  tone?: "light" | "dark";
  topAccent?: boolean;
};

export function CtaBand({
  title,
  description,
  primaryAction,
  secondaryAction,
  tone = "light",
  topAccent = false,
}: CtaBandProps) {
  const isDark = tone === "dark";
  return (
    <section
      className={cn(
        "py-20 lg:py-24",
        isDark ? "bg-brand-navy text-white" : "bg-brand-surface text-brand-navy",
        topAccent && !isDark && "border-t-8 border-brand-navy",
      )}
    >
      <Container className="max-w-[896px] flex flex-col items-center gap-6 text-center">
        <h2
          className={cn(
            "font-heading font-black uppercase tracking-[-0.03em] text-4xl sm:text-5xl leading-[1.05]",
            isDark ? "text-white" : "text-brand-navy",
          )}
        >
          {title}
        </h2>
        <p
          className={cn(
            "max-w-[700px] text-base sm:text-lg leading-relaxed",
            isDark ? "text-[#b5c8df]" : "text-brand-body",
          )}
        >
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
          <Button
            asChild
            className={cn(
              "h-12 sm:h-14 px-7 sm:px-8 font-heading font-bold uppercase tracking-tight rounded-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0",
              isDark
                ? "bg-brand-amber text-brand-amber-foreground [a]:hover:bg-brand-amber hover:brightness-110 hover:shadow-[0_10px_22px_-2px_rgba(254,179,0,0.55)] active:brightness-95 shadow-[0_4px_10px_rgba(254,179,0,0.35)]"
                : "bg-brand-navy text-white [a]:hover:bg-brand-navy hover:brightness-125 hover:shadow-[0_10px_22px_-2px_rgba(22,40,57,0.45)] active:brightness-100 shadow-[0_4px_10px_rgba(22,40,57,0.25)]",
            )}
          >
            <Link href={primaryAction.href}>
              {primaryAction.label}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Button>
          {secondaryAction ? (
            <Button
              asChild
              variant="outline"
              className={cn(
                "h-12 sm:h-14 px-7 sm:px-8 font-heading font-bold uppercase tracking-tight rounded-md",
                isDark &&
                  "border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white",
              )}
            >
              <Link href={secondaryAction.href}>{secondaryAction.label}</Link>
            </Button>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
