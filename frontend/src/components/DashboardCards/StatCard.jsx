export default function StatCard({ icon: Icon, label, value, accent = false }) {
  return (
    <div className="bg-surface rounded-lg border border-line p-5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs uppercase tracking-wide text-ink-soft font-medium">{label}</span>
        <Icon size={18} className={accent ? "text-coral" : "text-deep"} />
      </div>
      <p className="font-serif text-3xl font-semibold text-ink">{value}</p>
    </div>
  );
}
