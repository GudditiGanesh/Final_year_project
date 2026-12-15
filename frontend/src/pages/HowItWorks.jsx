import AnimatedSection from "../components/Home/AnimatedSection.jsx";
import { PIPELINE_STEPS } from "../constants/pipelineSteps.js";
import { Link } from "react-router-dom";

export default function HowItWorks() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <AnimatedSection className="text-center mb-14">
        <span className="text-xs uppercase tracking-wide font-medium text-coral">How it works</span>
        <h1 className="font-serif text-4xl font-semibold text-ink mt-2">
          From patient intake to explained prediction
        </h1>
      </AnimatedSection>

      <ol className="relative border-l border-line ml-3 space-y-10">
        {PIPELINE_STEPS.map((s, i) => (
          <AnimatedSection key={s.step} delay={i * 0.08} className="pl-8 relative">
            <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-deep" />
            <span className="text-xs font-semibold text-coral">{s.step}</span>
            <h3 className="font-semibold text-ink mt-1">{s.title}</h3>
            <p className="text-sm text-ink-soft mt-1">{s.text}</p>
          </AnimatedSection>
        ))}
      </ol>

      <AnimatedSection className="text-center mt-14">
        <Link
          to="/dashboard/assessment"
          className="inline-block bg-deep hover:bg-deep-dark text-white font-medium rounded px-6 py-3"
        >
          Try an assessment
        </Link>
      </AnimatedSection>
    </section>
  );
}
