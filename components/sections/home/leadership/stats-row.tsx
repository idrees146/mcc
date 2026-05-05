import { StatItem } from "./stat-item";

const STATS = [
  { value: "15+", label: "Years Experience" },
  { value: "50+", label: "Projects Delivered" },
] as const;

export function StatsRow() {
  return (
    <div className="grid grid-cols-2 gap-6 sm:gap-8 pt-8 border-t border-brand-border/40">
      {STATS.map((stat) => (
        <StatItem key={stat.label} {...stat} />
      ))}
    </div>
  );
}
