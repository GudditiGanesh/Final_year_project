import { Venus, Mars, HeartHandshake } from "lucide-react";

// Shown for "Both" (couple) predictions: female, male and combined scores.
export default function PartnerBreakdown({ breakdown, coupleScore }) {
  if (!breakdown) return null;
  const rows = [
    { label: "Female partner", value: breakdown.female, icon: Venus, color: "#e8734a" },
    { label: "Male partner", value: breakdown.male, icon: Mars, color: "#0b4f6c" },
    { label: "Couple (combined)", value: coupleScore, icon: HeartHandshake, color: "#4b5a58" },
  ];

  return (
    <div className="bg-surface rounded-lg border border-line p-6">
      <h3 className="text-sm font-medium text-ink-soft mb-4">Partner Breakdown</h3>
      <div className="space-y-4">
        {rows.map(({ label, value, icon: Icon, color }) => {
          const pct = Math.round((value ?? 0) * 100);
          return (
            <div key={label}>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="flex items-center gap-2 text-ink">
                  <Icon size={15} style={{ color }} /> {label}
                </span>
                <span className="font-medium text-ink">{pct}%</span>
              </div>
              <div className="w-full h-2.5 bg-canvas rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
