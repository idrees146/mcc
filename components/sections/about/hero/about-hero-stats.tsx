const STATS = [
  { value: "20+", label: "Years Active" },
  { value: "150", label: "Projects Done" },
] as const;

export function AboutHeroStats() {
  return (
    <div className="grid grid-cols-2 gap-4 bg-[#2c3e50] border-t border-white/10 px-6 py-6 self-start">
      {STATS.map((s) => (
        <div key={s.label} className="flex flex-col items-center gap-1 px-4 py-2">
          <p className="font-heading font-black text-brand-amber text-3xl sm:text-4xl leading-none">
            {s.value}
          </p>
          <p className="text-[11px] sm:text-xs text-[#96a9be] uppercase tracking-[0.05em] text-center">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}
