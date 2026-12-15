import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import TypeTabs from "../components/AssessmentType/TypeTabs.jsx";
import TypeBadge from "../components/AssessmentType/TypeBadge.jsx";
import { normalizeType } from "../constants/assessmentTypes.js";
import { getAllReports } from "../services/api.js";

export default function History() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState("all");

  useEffect(() => {
    getAllReports()
      .then((res) => setReports(res.data))
      .finally(() => setLoading(false));
  }, []);

  const shown =
    typeFilter === "all" ? reports : reports.filter((r) => normalizeType(r.assessment_type) === typeFilter);

  return (
    <DashboardLayout>
      <h1 className="font-serif text-2xl font-semibold text-ink mb-1">Assessment History</h1>
      <p className="text-sm text-ink-soft mb-6">A timeline of every prediction you've run</p>
      <div className="mb-8">
        <TypeTabs value={typeFilter} onChange={setTypeFilter} />
      </div>

      {loading && <p className="text-sm text-ink-soft">Loading...</p>}

      {!loading && shown.length === 0 && (
        <div className="bg-surface rounded-lg border border-dashed border-line p-12 text-center">
          <p className="text-ink-soft">No assessment history yet.</p>
        </div>
      )}

      {!loading && shown.length > 0 && (
        <ol className="relative border-l border-line ml-3 space-y-8">
          {shown.map((r) => (
            <li key={r.prediction_id} className="pl-8 relative">
              <span
                className="absolute -left-[9px] top-1 w-4 h-4 rounded-full"
                style={{ backgroundColor: r.fused_score >= 0.5 ? "#0b4f6c" : "#e8734a" }}
              />
              <p className="text-xs text-ink-soft">{new Date(r.created_at).toLocaleString()}</p>
              <p className="font-medium text-ink mt-0.5">
                {r.patient_name} <TypeBadge type={r.assessment_type} className="mx-1" /> {r.outcome_label} ({(r.fused_score * 100).toFixed(0)}%)
              </p>
              <Link
                to={`/dashboard/explainable/${r.prediction_id}`}
                className="text-sm text-deep hover:underline"
              >
                View explanation
              </Link>
            </li>
          ))}
        </ol>
      )}
    </DashboardLayout>
  );
}
