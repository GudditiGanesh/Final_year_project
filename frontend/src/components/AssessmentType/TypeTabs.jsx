import { TYPE_KEYS, ASSESSMENT_TYPES } from "../../constants/assessmentTypes.js";

// Segmented filter: All / Female / Male / Both
export default function TypeTabs({ value, onChange, counts = {} }) {
  const tabs = [{ key: "all", label: "All" }, ...TYPE_KEYS.map((k) => ({ key: k, label: ASSESSMENT_TYPES[k].label }))];
  return (
    <div className="inline-flex rounded border border-line bg-surface p-0.5 text-sm">
      {tabs.map((t) => (
        <button
          key={t.key}
          onClick={() => onChange(t.key)}
          className={`px-3 py-1.5 rounded font-medium transition-colors ${
            value === t.key ? "bg-deep text-white" : "text-ink-soft hover:text-deep"
          }`}
        >
          {t.label}
          {counts[t.key] != null && (
            <span className={`ml-1.5 text-xs ${value === t.key ? "text-white/80" : "text-ink-soft/70"}`}>
              {counts[t.key]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
