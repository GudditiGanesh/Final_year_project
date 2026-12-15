import AnimatedSection from "./AnimatedSection.jsx";
import { FEATURES } from "../../constants/features.js";

export default function FeaturesSection() {
  return (
    <section className="bg-surface border-y border-line">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <AnimatedSection className="max-w-2xl mb-14">
          <span className="text-xs uppercase tracking-wide font-medium text-coral">Features</span>
          <h2 className="font-serif text-3xl font-semibold text-ink mt-2">
            Everything a fertility assessment workflow needs
          </h2>
        </AnimatedSection>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ icon: Icon, title, text }, i) => (
            <AnimatedSection
              key={title}
              delay={(i % 3) * 0.08}
              className="p-6 rounded-lg border border-line bg-canvas hover:border-deep/40 transition-colors"
            >
              <Icon className="text-deep mb-3" size={24} />
              <h3 className="font-semibold text-ink mb-1.5">{title}</h3>
              <p className="text-sm text-ink-soft">{text}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
