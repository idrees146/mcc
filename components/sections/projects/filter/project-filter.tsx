"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const FILTERS = [
  "All Projects",
  "Building Construction",
  "Asphalt Paving",
  "Roadwork",
] as const;

type Filter = (typeof FILTERS)[number];

type ProjectFilterProps = {
  onChange?: (filter: Filter) => void;
};

export function ProjectFilter({ onChange }: ProjectFilterProps) {
  const [active, setActive] = useState<Filter>("All Projects");

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
      <p className="text-sm font-semibold uppercase tracking-[0.05em] text-brand-body shrink-0">
        Filter:
      </p>
      <div
        role="tablist"
        aria-label="Project category"
        className="-mx-4 px-4 sm:-mx-0 sm:px-0 flex items-center gap-2 sm:gap-3 overflow-x-auto sm:flex-wrap scrollbar-thin"
      >
        {FILTERS.map((label) => {
          const isActive = label === active;
          return (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActive(label);
                onChange?.(label);
              }}
              className={cn(
                "shrink-0 rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap",
                isActive
                  ? "bg-brand-navy text-white"
                  : "bg-white text-brand-navy border border-brand-border/40 hover:border-brand-navy",
              )}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
