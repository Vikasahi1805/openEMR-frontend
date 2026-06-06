function SummaryCard({ title, value, subtitle }) {
  return (
    <div className="panel p-4">
      <p className="text-xs uppercase tracking-[0.24em] text-oe-muted">{title}</p>
      <p className="mt-3 text-3xl font-semibold text-slate-900">{value}</p>
      {subtitle ? <p className="mt-2 text-sm text-oe-muted">{subtitle}</p> : null}
    </div>
  );
}

export default SummaryCard;
