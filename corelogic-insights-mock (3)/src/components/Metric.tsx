export function Metric({ label, value, footnote }: { label: string; value: string; footnote?: string }) {
  return (
    <div className="card p-4">
      <div className="text-sm text-slate-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold tracking-tight">{value}</div>
      {footnote && <div className="mt-2 text-xs text-slate-500">{footnote}</div>}
    </div>
  );
}