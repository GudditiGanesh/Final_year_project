import { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { toast } from "react-toastify";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import RiskMeter from "../components/RiskMeter.jsx";
import ShapChart from "../components/ShapChart.jsx";
import LimeExplanation from "../components/LimeExplanation.jsx";
import UploadImage from "../components/UploadImage/UploadImage.jsx";
import PartnerBreakdown from "../components/PartnerBreakdown.jsx";
import TypeBadge from "../components/AssessmentType/TypeBadge.jsx";
import { ASSESSMENT_TYPES, normalizeType } from "../constants/assessmentTypes.js";
import { uploadImage, runPrediction, downloadReportPdf, getPatient } from "../services/api.js";

export default function Prediction() {
  const { patientId } = useParams();
  const location = useLocation();
  const [assessmentType, setAssessmentType] = useState(
    location.state?.assessmentType ? normalizeType(location.state.assessmentType) : null
  );
  const cfg = ASSESSMENT_TYPES[assessmentType || "both"];
  const [imageType, setImageType] = useState(cfg.imageTypes[0]);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [predicting, setPredicting] = useState(false);
  const [imagePath, setImagePath] = useState(location.state?.imagePath || null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [downloading, setDownloading] = useState(false);

  // Load the patient to know which prediction type (female / male / both) this is.
  useEffect(() => {
    getPatient(patientId)
      .then((res) => {
        const t = normalizeType(res.data.clinical_data?.assessment_type);
        setAssessmentType(t);
        setImageType(ASSESSMENT_TYPES[t].imageTypes[0]);
      })
      .catch(() => setAssessmentType((t) => t || "both"));
  }, [patientId]);

  const handleDownloadPdf = async (predictionId) => {
    setDownloading(true);
    try {
      await downloadReportPdf(predictionId);
    } catch {
      toast.error("Could not download the report.");
    } finally {
      setDownloading(false);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const res = await uploadImage(imageType, file);
      setImagePath(res.data.image_path);
      toast.success("Image uploaded.");
    } catch (err) {
      setError(err.response?.data?.detail || "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handlePredict = async () => {
    setPredicting(true);
    setError("");
    try {
      const res = await runPrediction({
        patient_id: Number(patientId),
        image_path: imagePath || undefined,
      });
      setResult(res.data);
      toast.success("Prediction complete.");
    } catch (err) {
      setError(err.response?.data?.detail || "Prediction failed.");
      toast.error("Prediction failed.");
    } finally {
      setPredicting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex items-center gap-3 mb-1">
        <h1 className="font-serif text-2xl font-semibold text-ink">Run {cfg.title}</h1>
        {assessmentType && <TypeBadge type={assessmentType} />}
      </div>
      <p className="text-sm text-ink-soft mb-6">
        {imagePath ? "Image attached from assessment intake." : "Optionally attach an image, then generate the AI prediction."}
      </p>

      {error && (
        <div className="mb-4 text-sm text-coral-dark bg-coral-tint border border-coral/20 rounded px-3 py-2">
          {error}
        </div>
      )}

      {!imagePath && (
        <div className="bg-surface rounded-lg border border-line p-6 mb-6">
          <h2 className="font-medium text-ink mb-4">Image Upload (optional)</h2>
          <UploadImage
            imageType={imageType}
            onImageTypeChange={setImageType}
            file={file}
            onFileChange={setFile}
            allowedTypes={cfg.imageTypes}
          />
          {file && (
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="mt-4 bg-ink hover:bg-ink/90 disabled:opacity-50 text-white text-sm font-medium rounded px-4 py-2"
            >
              {uploading ? "Uploading..." : "Upload image"}
            </button>
          )}
        </div>
      )}
      {imagePath && (
        <div className="mb-6 text-sm text-deep bg-deep-tint rounded px-3 py-2 inline-block">
          Image attached
        </div>
      )}

      <div>
        <button
          onClick={handlePredict}
          disabled={predicting}
          className="bg-deep hover:bg-deep-dark disabled:opacity-50 text-white text-sm font-medium rounded px-6 py-2.5 mb-8"
        >
          {predicting ? "Running AI models..." : "Run Prediction"}
        </button>
      </div>

      {result && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <RiskMeter score={result.fused_score} label={result.outcome_label} />
            <div className="bg-surface rounded-lg border border-line p-6">
              <h3 className="text-sm font-medium text-ink-soft mb-3">Individual Model Scores</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-ink-soft">Random Forest</span>
                  <span className="font-medium text-ink">{(result.rf_score * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-soft">XGBoost</span>
                  <span className="font-medium text-ink">{(result.xgb_score * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-soft">CNN (image)</span>
                  <span className="font-medium text-ink">
                    {result.cnn_score != null ? `${(result.cnn_score * 100).toFixed(1)}%` : "N/A"}
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-surface rounded-lg border border-line p-6 flex flex-col justify-between gap-3">
              <h3 className="text-sm font-medium text-ink-soft">Report & Explanation</h3>
              <button
                onClick={() => handleDownloadPdf(result.prediction_id)}
                disabled={downloading}
                className="inline-block text-center bg-coral hover:bg-coral-dark disabled:opacity-50 text-white text-sm font-medium rounded px-4 py-2"
              >
                {downloading ? "Preparing PDF..." : "Download PDF report"}
              </button>
              <Link
                to={`/dashboard/explainable/${result.prediction_id}`}
                className="inline-block text-center border border-line text-ink text-sm font-medium rounded px-4 py-2 hover:bg-deep-tint"
              >
                Full explainability view
              </Link>
            </div>
          </div>

          <PartnerBreakdown breakdown={result.breakdown} coupleScore={result.fused_score} />

          <ShapChart shapValues={result.shap_values} />
          <LimeExplanation limeData={result.lime_explanation} />
        </div>
      )}

      <div className="mt-8">
        <Link to="/dashboard" className="text-sm text-ink-soft hover:underline">
          Back to dashboard
        </Link>
      </div>
    </DashboardLayout>
  );
}
