type StatItemProps = {
  value: string;
  label: string;
};

export function StatItem({ value, label }: StatItemProps) {
  return (
    <div className="flex flex-col gap-1">
      <p className="font-heading font-black text-brand-navy text-3xl sm:text-4xl leading-none">
        {value}
      </p>
      <p className="text-brand-body text-xs sm:text-sm uppercase tracking-[0.05em]">
        {label}
      </p>
    </div>
  );
}
