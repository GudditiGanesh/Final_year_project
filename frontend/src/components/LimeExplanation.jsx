export default function LimeExplanation({ limeData }) {
  const items = limeData?.explanation || [];
  if (items.length === 0) return null;

  return (
    <div className="bg-surface rounded-lg border border-line p-6">
      <h3 className="text-sm font-medium text-ink-soft mb-4">
        LIME — Local Explanation
      </h3>
      <ul className="space-y-2">
        {items.map(([rule, weight], idx) => {
          const positive = weight >= 0;
          return (
            <li key={idx} className="flex items-center justify-between text-sm">
              <span className="text-ink">{rule}</span>
              <span
                className="font-medium"
                style={{ color: positive ? "#0b4f6c" : "#e8734a" }}
              >
                {positive ? "+" : ""}
                {weight.toFixed(3)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
