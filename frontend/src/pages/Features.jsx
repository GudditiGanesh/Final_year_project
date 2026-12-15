import AnimatedSection from "../components/Home/AnimatedSection.jsx";
import FeaturesSection from "../components/Home/FeaturesSection.jsx";

export default function Features() {
  return (
    <>
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-4 text-center">
        <AnimatedSection>
          <span className="text-xs uppercase tracking-wide font-medium text-coral">Features</span>
          <h1 className="font-serif text-4xl font-semibold text-ink mt-2">
            What the platform does
          </h1>
        </AnimatedSection>
      </section>
      <FeaturesSection />
    </>
  );
}
