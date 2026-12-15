import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.4,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref} className="font-serif text-4xl font-semibold text-deep">
      {value}
      {suffix}
    </span>
  );
}

const STATS = [
  { to: 3, suffix: "", label: "AI models fused per prediction" },
  { to: 92, suffix: "%", label: "Model confidence reporting" },
  { to: 2, suffix: "", label: "Explainability methods (SHAP + LIME)" },
  { to: 100, suffix: "%", label: "Predictions with a generated report" },
];

export default function Statistics() {
  return (
    <section className="bg-deep text-white">
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {STATS.map((s) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="[&>span]:text-white">
              <Counter to={s.to} suffix={s.suffix} />
            </div>
            <p className="text-sm text-white/70 mt-2">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
