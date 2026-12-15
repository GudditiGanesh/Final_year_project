import AnimatedSection from "./AnimatedSection.jsx";
import { PIPELINE_STEPS } from "../../constants/pipelineSteps.js";

export default function AITechnologySection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <AnimatedSection className="max-w-2xl mb-14">
        <span className="text-xs uppercase tracking-wide font-medium text-coral">AI Technology</span>
        <h2 className="font-serif text-3xl font-semibold text-ink mt-2">
          Inside the prediction pipeline
        </h2>
        <p className="text-ink-soft mt-4">
          Every assessment moves through the same explainable pipeline, from
          raw patient data to a fused, interpretable prediction.
        </p>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 gap-4">
        {PIPELINE_STEPS.map(({ step, title, text }, i) => (
          <AnimatedSection
            key={step}
            delay={(i % 2) * 0.1}
            className="flex gap-4 p-5 rounded-lg border border-line bg-surface"
          >
            <span className="font-serif text-2xl font-semibold text-deep/30 shrink-0">{step}</span>
            <div>
              <h3 className="font-semibold text-ink mb-1">{title}</h3>
              <p className="text-sm text-ink-soft">{text}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
