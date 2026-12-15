import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FileDown, Eye } from "lucide-react";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import TypeTabs from "../components/AssessmentType/TypeTabs.jsx";
import TypeBadge from "../components/AssessmentType/TypeBadge.jsx";
import { normalizeType } from "../constants/assessmentTypes.js";
import { getAllReports, downloadReportPdf } from "../services/api.js";

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [downloadingId, setDownloadingId] = useState(null);

  useEffect(() => {
    getAllReports()
      .then((res) => setReports(res.data))
      .finally(() => setLoading(false));
  }, []);

  const filtered = reports.filter(
    (r) =>
      r.patient_name.toLowerCase().includes(search.toLowerCase()) &&
      (typeFilter === "all" || normalizeType(r.assessment_type) === typeFilter)
  );

  const handleDownload = async (predictionId) => {
    setDownloadingId(predictionId);
    try {
      await downloadReportPdf(predictionId);
    } catch {
      toast.error("Could not download the report.");
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="font-serif text-2xl font-semibold text-ink mb-1">Report History</h1>
      <p className="text-sm text-ink-soft mb-6">Every generated assessment report, across all patients</p>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by patient name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-72 rounded border border-line px-3 py-2 text-sm bg-surface focus:outline-none focus:ring-2 focus:ring-deep/40 focus:border-deep"
        />
        <TypeTabs value={typeFilter} onChange={setTypeFilter} />
      </div>

      {loading && <p className="text-sm text-ink-soft">Loading...</p>}

      {!loading && filtered.length === 0 && (
        <div className="bg-surface rounded-lg border border-dashed border-line p-12 text-center">
          <p className="text-ink-soft mb-4">No reports match your search.</p>
        </div>
      )}

      {!loading && filtered.length > 0 && (
        <div className="bg-surface rounded-lg border border-line divide-y divide-line">
          {filtered.map((r) => (
            <div key={r.prediction_id} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
              <div>
                <p className="font-medium text-ink flex items-center gap-2">
                  {r.patient_name} <TypeBadge type={r.assessment_type} />
                </p>
                <p className="text-sm text-ink-soft">
                  {new Date(r.created_at).toLocaleString()} · {r.outcome_label} ({(r.fused_score * 100).toFixed(0)}%)
                </p>
              </div>
              <div className="flex gap-4">
                <Link
                  to={`/dashboard/explainable/${r.prediction_id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-deep hover:underline"
                >
                  <Eye size={15} /> View
                </Link>
                <button
                  onClick={() => handleDownload(r.prediction_id)}
                  disabled={downloadingId === r.prediction_id}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-coral-dark hover:underline disabled:opacity-50"
                >
                  <FileDown size={15} /> {downloadingId === r.prediction_id ? "Preparing..." : "PDF"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
