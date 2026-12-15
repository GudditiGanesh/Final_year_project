import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Activity } from "lucide-react";
import HeroIllustration from "./HeroIllustration.jsx";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-coral-tint/60 via-deep-tint/50 to-canvas" />

      <div className="max-w-6xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-coral bg-coral-tint px-3 py-1.5 rounded-full mb-6"
          >
            <Activity size={14} /> AI-Powered Fertility Care
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-ink leading-tight"
          >
            Every fertility journey deserves a clear answer.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-ink-soft max-w-xl"
          >
            Combining clinical data and medical imaging with Random Forest,
            XGBoost, and CNN models — every prediction comes with a SHAP and
            LIME explanation clinicians and patients can actually trust.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 bg-deep hover:bg-deep-dark text-white font-medium rounded px-6 py-3 transition-colors"
            >
              Get started <ArrowRight size={16} />
            </Link>
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 border border-line bg-surface hover:bg-deep-tint text-ink font-medium rounded px-6 py-3 transition-colors"
            >
              See how it works
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex items-center gap-6 text-sm text-ink-soft"
          >
            <span><strong className="text-ink font-semibold">3</strong> AI models fused</span>
            <span className="w-px h-4 bg-line" />
            <span><strong className="text-ink font-semibold">SHAP + LIME</strong> explained</span>
            <span className="w-px h-4 bg-line" />
            <span><strong className="text-ink font-semibold">PDF</strong> reports</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <HeroIllustration />
        </motion.div>
      </div>
    </section>
  );
}
