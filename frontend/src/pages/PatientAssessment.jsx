import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import Field from "../components/PatientForm/Field.jsx";
import UploadImage from "../components/UploadImage/UploadImage.jsx";
import TypeBadge from "../components/AssessmentType/TypeBadge.jsx";
import { createPatient, uploadImage } from "../services/api.js";
import { ASSESSMENT_TYPES, TYPE_KEYS } from "../constants/assessmentTypes.js";

const STEP_LABELS = {
  details: "Patient Details",
  female: "Female Data",
  male: "Male Data",
  history: "Medical History & Lifestyle",
  image: "Image Upload",
  review: "Preview & Submit",
};

// Each prediction type only asks for the data its model uses.
const STEPS_BY_TYPE = {
  female: ["details", "female", "history", "image", "review"],
  male: ["details", "male", "history", "image", "review"],
  both: ["details", "female", "male", "history", "image", "review"],
};

// Clinical fields collected in each step.
const FIELDS_BY_STEP = {
  details: ["bmi", "duration_infertility_years"],
  female: ["amh_level", "fsh_level", "lh_level", "estradiol_level", "follicle_count", "pcos", "endometriosis", "previous_ivf"],
  male: ["sperm_count", "sperm_motility"],
  history: ["diabetes", "smoking_status"],
};

const initialState = {
  full_name: "",
  age: "",
  bmi: "",
  duration_infertility_years: "",
  amh_level: "",
  fsh_level: "",
  lh_level: "",
  estradiol_level: "",
  follicle_count: "",
  sperm_count: "",
  sperm_motility: "",
  smoking_status: "never",
  pcos: "no",
  endometriosis: "no",
  diabetes: "no",
  previous_ivf: "no",
};

function TypeChooser() {
  return (
    <DashboardLayout>
      <h1 className="font-serif text-2xl font-semibold text-ink mb-1">New Fertility Assessment</h1>
      <p className="text-sm text-ink-soft mb-8">Choose what you want to predict.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TYPE_KEYS.map((key) => {
          const { icon: Icon, title, description } = ASSESSMENT_TYPES[key];
          return (
            <Link
              key={key}
              to={`/dashboard/assessment/${key}`}
              className="group bg-surface rounded-lg border border-line p-6 hover:border-deep/50 hover:shadow-sm transition"
            >
              <div className="w-11 h-11 rounded-lg bg-deep-tint text-deep flex items-center justify-center mb-4">
                <Icon size={22} />
              </div>
              <h2 className="font-medium text-ink mb-1">{title}</h2>
              <p className="text-sm text-ink-soft mb-4">{description}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-deep">
                Start <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          );
        })}
      </div>
    </DashboardLayout>
  );
}

function AssessmentWizard({ type }) {
  const navigate = useNavigate();
  const cfg = ASSESSMENT_TYPES[type];
  const steps = STEPS_BY_TYPE[type];

  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialState);
  const [imageType, setImageType] = useState(cfg.imageTypes[0]);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const current = steps[step];
  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const next = () => {
    if (current === "details" && (!form.full_name.trim() || !(Number(form.age) > 0))) {
      setError("Please enter the patient's name and age to continue.");
      return;
    }
    setError("");
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };
  const back = () => {
    setError("");
    setStep((s) => Math.max(s - 1, 0));
  };

  // Only the fields relevant to this prediction type are sent.
  const relevantFields = steps.flatMap((s) => FIELDS_BY_STEP[s] || []);

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    try {
      const clinical_data = { assessment_type: type };
      relevantFields.forEach((f) => { clinical_data[f] = form[f]; });

      const patientRes = await createPatient({
        full_name: form.full_name,
        age: Number(form.age),
        clinical_data,
      });
      const patientId = patientRes.data.id;

      let imagePath = null;
      if (file) {
        const uploadRes = await uploadImage(imageType, file);
        imagePath = uploadRes.data.image_path;
      }

      toast.success("Patient assessment saved.");
      navigate(`/dashboard/predict/${patientId}`, { state: { imagePath, assessmentType: type } });
    } catch (err) {
      setError(err.response?.data?.detail || "Could not save patient details.");
      toast.error("Could not save patient details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex items-center gap-3 mb-1">
        <h1 className="font-serif text-2xl font-semibold text-ink">{cfg.title}</h1>
        <TypeBadge type={type} />
      </div>
      <p className="text-sm text-ink-soft mb-6">
        Step {step + 1} of {steps.length}: {STEP_LABELS[current]}
      </p>

      {/* Stepper */}
      <div className="flex items-center mb-8 overflow-x-auto pb-2">
        {steps.map((key, i) => (
          <div key={key} className="flex items-center shrink-0">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium shrink-0 ${
                i <= step ? "bg-deep text-white" : "bg-line text-ink-soft"
              }`}
            >
              {i < step ? <Check size={14} /> : i + 1}
            </div>
            {i < steps.length - 1 && (
              <div className={`h-0.5 w-8 sm:w-14 ${i < step ? "bg-deep" : "bg-line"}`} />
            )}
          </div>
        ))}
      </div>

      {error && (
        <div className="mb-4 text-sm text-coral-dark bg-coral-tint border border-coral/20 rounded px-3 py-2">
          {error}
        </div>
      )}

      <div className="bg-surface rounded-lg border border-line p-6 min-h-[280px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
          >
            {current === "details" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Full name" name="full_name" type="text" value={form.full_name} onChange={handleChange} />
                <Field label="Age" name="age" value={form.age} onChange={handleChange} />
                <Field label="BMI" name="bmi" step="0.1" value={form.bmi} onChange={handleChange} />
                <Field
                  label="Duration of infertility (years)"
                  name="duration_infertility_years"
                  step="0.1"
                  value={form.duration_infertility_years}
                  onChange={handleChange}
                />
              </div>
            )}

            {current === "female" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="AMH level (ng/mL)" name="amh_level" step="0.01" value={form.amh_level} onChange={handleChange} />
                <Field label="FSH level (IU/L)" name="fsh_level" step="0.1" value={form.fsh_level} onChange={handleChange} />
                <Field label="LH level (IU/L)" name="lh_level" step="0.1" value={form.lh_level} onChange={handleChange} />
                <Field label="Estradiol level (pg/mL)" name="estradiol_level" step="0.1" value={form.estradiol_level} onChange={handleChange} />
                <Field label="Antral follicle count" name="follicle_count" value={form.follicle_count} onChange={handleChange} />
                <Field label="PCOS" name="pcos" value={form.pcos} onChange={handleChange} options={["no", "yes"]} />
                <Field label="Endometriosis" name="endometriosis" value={form.endometriosis} onChange={handleChange} options={["no", "yes"]} />
                <Field label="Previous IVF" name="previous_ivf" value={form.previous_ivf} onChange={handleChange} options={["no", "yes"]} />
              </div>
            )}

            {current === "male" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Sperm count (million/mL)" name="sperm_count" step="0.1" value={form.sperm_count} onChange={handleChange} />
                <Field label="Sperm motility (%)" name="sperm_motility" step="0.1" value={form.sperm_motility} onChange={handleChange} />
              </div>
            )}

            {current === "history" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Diabetes" name="diabetes" value={form.diabetes} onChange={handleChange} options={["no", "yes"]} />
                <Field label="Smoking status" name="smoking_status" value={form.smoking_status} onChange={handleChange} options={["never", "former", "current"]} />
              </div>
            )}

            {current === "image" && (
              <UploadImage
                imageType={imageType}
                onImageTypeChange={setImageType}
                file={file}
                onFileChange={setFile}
                allowedTypes={cfg.imageTypes}
              />
            )}

            {current === "review" && (
              <div>
                <h3 className="font-medium text-ink mb-3">Review before submitting</h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                  {[["full_name", form.full_name], ["age", form.age], ...relevantFields.map((f) => [f, form[f]])].map(
                    ([key, value]) => (
                      <div key={key} className="flex justify-between border-b border-line py-1.5">
                        <dt className="text-ink-soft capitalize">{key.replace(/_/g, " ")}</dt>
                        <dd className="text-ink font-medium">{value || "—"}</dd>
                      </div>
                    )
                  )}
                  <div className="flex justify-between border-b border-line py-1.5">
                    <dt className="text-ink-soft">Image attached</dt>
                    <dd className="text-ink font-medium">{file ? `${imageType} — ${file.name}` : "None"}</dd>
                  </div>
                </dl>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={back}
          disabled={step === 0}
          className="text-sm font-medium text-ink-soft disabled:opacity-40 px-4 py-2.5"
        >
          Back
        </button>
        {step < steps.length - 1 ? (
          <button
            onClick={next}
            className="bg-deep hover:bg-deep-dark text-white text-sm font-medium rounded px-6 py-2.5"
          >
            Continue
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-deep hover:bg-deep-dark disabled:opacity-50 text-white text-sm font-medium rounded px-6 py-2.5"
          >
            {loading ? "Saving..." : "Submit assessment"}
          </button>
        )}
      </div>
    </DashboardLayout>
  );
}

export default function PatientAssessment() {
  const { type } = useParams();
  if (!TYPE_KEYS.includes(type)) return <TypeChooser />;
  // key resets the wizard when switching between female / male / both
  return <AssessmentWizard key={type} type={type} />;
}
