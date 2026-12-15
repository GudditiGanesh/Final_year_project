import AnimatedSection from "../components/Home/AnimatedSection.jsx";
import AITechnologySection from "../components/Home/AITechnologySection.jsx";

export default function AITechnology() {
  return (
    <>
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-4 text-center">
        <AnimatedSection>
          <span className="text-xs uppercase tracking-wide font-medium text-coral">AI Technology</span>
          <h1 className="font-serif text-4xl font-semibold text-ink mt-2">
            Random Forest, XGBoost, CNN — fused and explained
          </h1>
          <p className="text-ink-soft mt-4 max-w-2xl mx-auto">
            Three models score independently; SHAP and LIME make sure their
            combined decision is never a black box.
          </p>
        </AnimatedSection>
      </section>
      <AITechnologySection />
    </>
  );
}
