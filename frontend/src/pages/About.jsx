import AnimatedSection from "../components/Home/AnimatedSection.jsx";
import AboutSection from "../components/Home/AboutSection.jsx";

export default function About() {
  return (
    <>
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-4 text-center">
        <AnimatedSection>
          <span className="text-xs uppercase tracking-wide font-medium text-coral">About</span>
          <h1 className="font-serif text-4xl font-semibold text-ink mt-2">
            Why we built this
          </h1>
          <p className="text-ink-soft mt-4 max-w-2xl mx-auto">
            Fertility assessment relies on interpreting a wide range of clinical
            and imaging data. This project explores whether a fused, explainable
            AI model can make that interpretation faster and more transparent —
            without replacing the clinician's judgment.
          </p>
        </AnimatedSection>
      </section>
      <AboutSection />
    </>
  );
}
