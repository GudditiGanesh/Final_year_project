import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import AnimatedSection from "../Home/AnimatedSection.jsx";

const FAQS = [
  {
    q: "Does the AI replace a doctor's diagnosis?",
    a: "No. Every prediction is decision support, not a diagnosis — it's meant to inform, not replace, clinical judgment.",
  },
  {
    q: "What data does a prediction use?",
    a: "Structured clinical data (age, hormone levels, follicle count, semen parameters, medical history) and, optionally, an uploaded ultrasound, embryo, or semen image.",
  },
  {
    q: "How is the prediction explained?",
    a: "SHAP shows which features pushed the score up or down globally; LIME gives a local, per-patient rule-based explanation for that specific prediction.",
  },
  {
    q: "Can I download a report?",
    a: "Yes — every completed assessment can be exported as a PDF report with scores, SHAP values, and any image explanation.",
  },
  {
    q: "Is my patient data private?",
    a: "Patient data is stored in your own database and never leaves your deployment.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <AnimatedSection className="max-w-2xl mb-10">
        <span className="text-xs uppercase tracking-wide font-medium text-coral">FAQ</span>
        <h2 className="font-serif text-3xl font-semibold text-ink mt-2">
          Frequently asked questions
        </h2>
      </AnimatedSection>
      <div className="space-y-3">
        {FAQS.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={item.q} className="border border-line rounded-lg bg-surface overflow-hidden">
              <button
                className="w-full flex items-center justify-between px-5 py-4 text-left"
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
              >
                <span className="font-medium text-ink text-sm">{item.q}</span>
                <motion.span animate={{ rotate: isOpen ? 180 : 0 }}>
                  <ChevronDown size={18} className="text-ink-soft" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="px-5 pb-4 text-sm text-ink-soft">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
