import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from "recharts";

export default function ShapChart({ shapValues }) {
  const data = Object.entries(shapValues || {})
    .slice(0, 8)
    .map(([feature, value]) => ({ feature, value: Number(value.toFixed(3)) }))
    .sort((a, b) => a.value - b.value);

  if (data.length === 0) return null;

  return (
    <div className="bg-surface rounded-lg border border-line p-6">
      <h3 className="text-sm font-medium text-ink-soft mb-4">
        SHAP — Feature Contributions
      </h3>
      <ResponsiveContainer width="100%" height={Math.max(240, data.length * 32)}>
        <BarChart data={data} layout="vertical" margin={{ left: 20, right: 20 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#dde1dd" />
          <XAxis type="number" tick={{ fontSize: 12, fill: "#4b5a58" }} />
          <YAxis
            dataKey="feature"
            type="category"
            width={140}
            tick={{ fontSize: 12, fill: "#4b5a58" }}
          />
          <Tooltip />
          <Bar dataKey="value" radius={[0, 4, 4, 0]}>
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.value >= 0 ? "#0b4f6c" : "#e8734a"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <p className="text-xs text-ink-soft/70 mt-2">
        Teal = pushes outcome toward higher probability. Coral = pushes toward lower probability.
      </p>
    </div>
  );
}
