import { Link } from "react-router-dom";
import { Dna } from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-line mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Dna size={18} className="text-deep" />
            <span className="font-serif text-lg font-semibold text-ink">Fertility AI</span>
          </div>
          <p className="text-sm text-ink-soft">
            Explainable AI decision support for fertility assessment, combining
            clinical data and medical imaging.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-ink mb-3">Navigate</h4>
          <ul className="space-y-2 text-sm text-ink-soft">
            <li><Link to="/about" className="hover:text-deep">About</Link></li>
            <li><Link to="/features" className="hover:text-deep">Features</Link></li>
            <li><Link to="/ai-technology" className="hover:text-deep">AI Technology</Link></li>
            <li><Link to="/contact" className="hover:text-deep">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-ink mb-3">Account</h4>
          <ul className="space-y-2 text-sm text-ink-soft">
            <li><Link to="/dashboard" className="hover:text-deep">Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-ink mb-3">Disclaimer</h4>
          <p className="text-sm text-ink-soft">
            This tool provides AI-assisted decision support only and does not
            replace professional clinical judgment.
          </p>
        </div>
      </div>
      <div className="border-t border-line py-4 text-center text-xs text-ink-soft/70">
        © {CURRENT_YEAR} Fertility Assessment AI. Final year project demo.
      </div>
    </footer>
  );
}
