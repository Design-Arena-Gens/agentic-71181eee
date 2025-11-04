type SummaryCardProps = {
  label: string;
  value: string;
  caption?: string;
  trendLabel?: string;
  trendValue?: string;
};

export function SummaryCard({
  label,
  value,
  caption,
  trendLabel,
  trendValue
}: SummaryCardProps) {
  return (
    <div className="glass rounded-3xl p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-[0_20px_45px_-25px_rgba(14,165,233,0.45)]">
      <p className="text-sm uppercase tracking-[0.22em] text-muted">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
      {caption ? <p className="mt-2 text-sm text-muted">{caption}</p> : null}
      {trendLabel && trendValue ? (
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs text-accent">
          <span className="font-medium uppercase tracking-wider">{trendValue}</span>
          <span className="text-muted">{trendLabel}</span>
        </div>
      ) : null}
    </div>
  );
}
