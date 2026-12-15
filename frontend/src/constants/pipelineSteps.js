export const PIPELINE_STEPS = [
  { step: "01", title: "Patient data & images", text: "Clinical fields and optional ultrasound/embryo/semen images are collected." },
  { step: "02", title: "Preprocessing", text: "Cleaning, encoding, and scaling prepare the data for the models." },
  { step: "03", title: "Random Forest + XGBoost", text: "Two tree-based ensembles independently score the clinical data." },
  { step: "04", title: "CNN image scoring", text: "A convolutional model scores any uploaded medical image." },
  { step: "05", title: "Fusion", text: "Model outputs are combined into a single fused probability." },
  { step: "06", title: "SHAP + LIME", text: "Global and local explanations are generated for the fused prediction." },
];
