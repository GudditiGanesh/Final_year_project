import { Users, ClipboardList, Brain, HeartHandshake } from "lucide-react";
import AnimatedSection from "./AnimatedSection.jsx";

const JOURNEY = [
  { icon: Users, title: "Consult", text: "Start a new assessment with your patient's details." },
  { icon: ClipboardList, title: "Assess", text: "Enter clinical data and, if available, a medical image." },
  { icon: Brain, title: "Understand", text: "Get a fused AI prediction with a SHAP and LIME explanation." },
  { icon: HeartHandshake, title: "Plan care", text: "Discuss results with your patient and download the report." },
];

export default function JourneySection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <AnimatedSection className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs uppercase tracking-wide font-medium text-coral">The journey</span>
        <h2 className="font-serif text-3xl font-semibold text-ink mt-2">
          From first consult to a confident plan
        </h2>
      </AnimatedSection>

      <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-px bg-line" />
        {JOURNEY.map(({ icon: Icon, title, text }, i) => (
          <AnimatedSection key={title} delay={i * 0.1} className="relative text-center">
            <div className="relative z-10 w-16 h-16 mx-auto rounded-full bg-surface border border-line flex items-center justify-center mb-4 shadow-sm">
              <Icon className="text-deep" size={26} />
            </div>
            <h3 className="font-semibold text-ink mb-1">{title}</h3>
            <p className="text-sm text-ink-soft">{text}</p>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
