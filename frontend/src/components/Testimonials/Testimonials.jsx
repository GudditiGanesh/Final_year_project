import AnimatedSection from "../Home/AnimatedSection.jsx";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote: "Having the SHAP breakdown right next to the score changed how I explain results to patients.",
    name: "Fertility Clinic, Reproductive Medicine Unit",
  },
  {
    quote: "The fused prediction combined with a clear LIME explanation makes second opinions faster to document.",
    name: "Clinical Embryology Team",
  },
  {
    quote: "Being able to download a PDF report per assessment fits directly into our existing workflow.",
    name: "IVF Coordination Staff",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-surface border-y border-line">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <AnimatedSection className="max-w-2xl mb-14">
          <span className="text-xs uppercase tracking-wide font-medium text-coral">Feedback</span>
          <h2 className="font-serif text-3xl font-semibold text-ink mt-2">
            What early users say
          </h2>
        </AnimatedSection>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.1} className="bg-canvas border border-line rounded-lg p-6">
              <Quote className="text-coral mb-3" size={22} />
              <p className="text-sm text-ink mb-4">{t.quote}</p>
              <p className="text-xs text-ink-soft font-medium">{t.name}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
