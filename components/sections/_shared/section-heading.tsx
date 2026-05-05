import * as React from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  showAccent?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  showAccent = true,
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        isCenter ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "font-bold text-sm uppercase tracking-[0.1em]",
            isDark ? "text-brand-amber" : "text-brand-amber",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <Tag
        className={cn(
          "font-heading font-extrabold uppercase tracking-tight",
          "text-3xl sm:text-4xl lg:text-5xl leading-[1.05]",
          isDark ? "text-white" : "text-brand-navy",
        )}
      >
        {title}
      </Tag>
      {showAccent ? (
        <span
          aria-hidden
          className={cn("h-2 w-24 bg-brand-amber rounded-sm", isCenter && "mx-auto")}
        />
      ) : null}
      {description ? (
        <p
          className={cn(
            "max-w-2xl text-base sm:text-lg",
            isDark ? "text-brand-soft" : "text-brand-body",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
