import { ASSESSMENT_TYPES, normalizeType } from "../../constants/assessmentTypes.js";

const TONES = {
  coral: "bg-coral-tint text-coral-dark",
  deep: "bg-deep-tint text-deep",
  ink: "bg-canvas text-ink border border-line",
};

export default function TypeBadge({ type, className = "" }) {
  const cfg = ASSESSMENT_TYPES[normalizeType(type)];
  const Icon = cfg.icon;
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${TONES[cfg.tone]} ${className}`}
    >
      <Icon size={12} /> {cfg.label}
    </span>
  );
}
