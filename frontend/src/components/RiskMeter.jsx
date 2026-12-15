export default function RiskMeter({ score, label }) {
  const pct = Math.round(score * 100);
  const color = pct >= 50 ? "#0b4f6c" : "#e8734a";
  const tint = pct >= 50 ? "#e6eef1" : "#fbe9e1";

  return (
    <div className="bg-surface rounded-lg border border-line p-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-ink-soft">Overall Outcome</h3>
        <span
          className="text-xs font-semibold px-2 py-1 rounded-full"
          style={{ backgroundColor: tint, color }}
        >
          {label}
        </span>
      </div>
      <div className="flex items-end gap-2">
        <span className="font-serif text-4xl font-semibold" style={{ color }}>
          {pct}%
        </span>
        <span className="text-ink-soft/70 text-sm mb-1">fused probability</span>
      </div>
      <div className="mt-3 w-full h-3 bg-canvas rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
