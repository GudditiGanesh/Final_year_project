import { Brain, ScanLine, BarChart3, FileDown, ShieldCheck, Users2 } from "lucide-react";

export const FEATURES = [
  { icon: Brain, title: "Multi-model fusion", text: "Random Forest, XGBoost, and CNN scores are combined into a single fused probability." },
  { icon: ScanLine, title: "Medical image analysis", text: "Upload ultrasound, embryo, or semen images for image-based scoring alongside clinical data." },
  { icon: BarChart3, title: "SHAP & LIME explainability", text: "See exactly which features drove each prediction — globally and per-patient." },
  { icon: FileDown, title: "One-click PDF reports", text: "Generate a shareable, clinic-ready report with scores, charts, and explanations." },
  { icon: ShieldCheck, title: "Private by design", text: "Patient data stays in your own database and is never shared externally." },
  { icon: Users2, title: "Built for real workflows", text: "Patient intake, assessment, prediction, and history — all in one dashboard." },
];
