export default function Field({ label, name, value, onChange, type = "number", step, options }) {
  return (
    <div>
      <label className="block text-sm font-medium text-ink-soft mb-1">{label}</label>
      {options ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          className="w-full rounded border border-line px-3 py-2 text-sm bg-surface focus:outline-none focus:ring-2 focus:ring-deep/40 focus:border-deep"
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt.charAt(0).toUpperCase() + opt.slice(1)}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          step={step}
          name={name}
          value={value}
          onChange={onChange}
          className="w-full rounded border border-line px-3 py-2 text-sm bg-surface focus:outline-none focus:ring-2 focus:ring-deep/40 focus:border-deep"
        />
      )}
    </div>
  );
}
