import AnimatedSection from "./AnimatedSection.jsx";
import { ShieldCheck, Microscope, Users } from "lucide-react";

const POINTS = [
  {
    icon: ShieldCheck,
    title: "Built for clinical trust",
    text: "Every prediction ships with a SHAP breakdown and a LIME local explanation — no black-box scores.",
  },
  {
    icon: Microscope,
    title: "Clinical data + imaging",
    text: "Combines structured hormonal/clinical data with ultrasound, embryo, and semen image analysis.",
  },
  {
    icon: Users,
    title: "For clinicians, by design",
    text: "A fast assessment workflow — patient intake to prediction to a downloadable report in minutes.",
  },
];

export default function AboutSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <AnimatedSection className="max-w-2xl mb-14">
        <span className="text-xs uppercase tracking-wide font-medium text-coral">About the system</span>
        <h2 className="font-serif text-3xl font-semibold text-ink mt-2">
          A second opinion, powered by explainable AI
        </h2>
        <p className="text-ink-soft mt-4">
          This system was built as an AI decision-support tool for fertility
          assessment — not a replacement for clinical judgment, but a fast,
          transparent second opinion grounded in data.
        </p>
      </AnimatedSection>

      <div className="grid md:grid-cols-3 gap-6">
        {POINTS.map(({ icon: Icon, title, text }, i) => (
          <AnimatedSection key={title} delay={i * 0.1} className="bg-surface border border-line rounded-lg p-6">
            <Icon className="text-deep mb-3" size={26} />
            <h3 className="font-semibold text-ink mb-2">{title}</h3>
            <p className="text-sm text-ink-soft">{text}</p>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
