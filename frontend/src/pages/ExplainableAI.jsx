import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import RiskMeter from "../components/RiskMeter.jsx";
import ShapChart from "../components/ShapChart.jsx";
import LimeExplanation from "../components/LimeExplanation.jsx";
import PartnerBreakdown from "../components/PartnerBreakdown.jsx";
import TypeBadge from "../components/AssessmentType/TypeBadge.jsx";
import { getPrediction, downloadReportPdf } from "../services/api.js";

export default function ExplainableAI() {
  const { predictionId } = useParams();
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    getPrediction(predictionId)
      .then((res) => setPrediction(res.data))
      .catch(() => setError("Could not load this prediction."))
      .finally(() => setLoading(false));
  }, [predictionId]);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadReportPdf(predictionId);
    } catch {
      toast.error("Could not download the report.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <h1 className="font-serif text-2xl font-semibold text-ink">Explainable AI</h1>
          {prediction && <TypeBadge type={prediction.assessment_type} />}
        </div>
        <p className="text-sm text-ink-soft">
          Full SHAP and LIME breakdown for prediction #{predictionId}
        </p>
      </div>

      {loading && <p className="text-sm text-ink-soft">Loading...</p>}
      {error && <p className="text-sm text-coral-dark">{error}</p>}

      {prediction && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <RiskMeter score={prediction.fused_score} label={prediction.outcome_label} />
            <div className="bg-surface rounded-lg border border-line p-6 flex flex-col justify-between">
              <h3 className="text-sm font-medium text-ink-soft mb-2">Report</h3>
              <button
                onClick={handleDownload}
                disabled={downloading}
                className="inline-block text-center bg-coral hover:bg-coral-dark disabled:opacity-50 text-white text-sm font-medium rounded px-4 py-2"
              >
                {downloading ? "Preparing PDF..." : "Download PDF report"}
              </button>
            </div>
          </div>

          <PartnerBreakdown breakdown={prediction.breakdown} coupleScore={prediction.fused_score} />

          <ShapChart shapValues={prediction.shap_values} />
          <LimeExplanation limeData={prediction.lime_explanation} />

          {prediction.gradcam_path && (
            <div className="bg-surface rounded-lg border border-line p-6">
              <h3 className="text-sm font-medium text-ink-soft mb-2">Image Explanation (Grad-CAM)</h3>
              <p className="text-xs text-ink-soft">
                Grad-CAM overlay generated for the attached image is included in the PDF report.
              </p>
            </div>
          )}
        </div>
      )}

      <div className="mt-8">
        <Link to="/dashboard/reports" className="text-sm text-ink-soft hover:underline">
          Back to reports
        </Link>
      </div>
    </DashboardLayout>
  );
}
