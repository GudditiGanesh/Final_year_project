import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from "recharts";
import { Users, Activity, TrendingUp, FileCheck, ArrowRight } from "lucide-react";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import StatCard from "../components/DashboardCards/StatCard.jsx";
import TypeTabs from "../components/AssessmentType/TypeTabs.jsx";
import TypeBadge from "../components/AssessmentType/TypeBadge.jsx";
import { listPatients, getAllReports } from "../services/api.js";
import { ASSESSMENT_TYPES, TYPE_KEYS, normalizeType } from "../constants/assessmentTypes.js";

const avgPct = (rows) =>
  rows.length ? Math.round((rows.reduce((sum, r) => sum + r.fused_score, 0) / rows.length) * 100) : 0;

export default function Dashboard() {
  const [patients, setPatients] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    Promise.all([listPatients(), getAllReports()])
      .then(([p, r]) => {
        setPatients(p.data);
        setReports(r.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const reportsOf = (type) => reports.filter((r) => normalizeType(r.assessment_type) === type);

  const counts = {
    all: reports.length,
    female: reportsOf("female").length,
    male: reportsOf("male").length,
    both: reportsOf("both").length,
  };

  // Everything below the type cards respects the All / Female / Male / Both filter.
  const shownReports = filter === "all" ? reports : reportsOf(filter);
  const shownPatients =
    filter === "all"
      ? patients
      : patients.filter((p) => normalizeType(p.clinical_data?.assessment_type) === filter);

  const avgScore = avgPct(shownReports);
  const highCount = shownReports.filter((r) => r.fused_score >= 0.5).length;

  const distributionData = [
    { bucket: "0-20%", count: shownReports.filter((r) => r.fused_score < 0.2).length },
    { bucket: "20-40%", count: shownReports.filter((r) => r.fused_score >= 0.2 && r.fused_score < 0.4).length },
    { bucket: "40-60%", count: shownReports.filter((r) => r.fused_score >= 0.4 && r.fused_score < 0.6).length },
    { bucket: "60-80%", count: shownReports.filter((r) => r.fused_score >= 0.6 && r.fused_score < 0.8).length },
    { bucket: "80-100%", count: shownReports.filter((r) => r.fused_score >= 0.8).length },
  ];

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-ink">Overview</h1>
          <p className="text-sm text-ink-soft">Your patients and assessments at a glance</p>
        </div>
        <Link
          to="/dashboard/assessment"
          className="bg-deep hover:bg-deep-dark text-white text-sm font-medium rounded px-4 py-2.5"
        >
          New assessment
        </Link>
      </div>

      {/* Separate prediction flows: Female / Male / Both */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {TYPE_KEYS.map((key) => {
          const { icon: Icon, title, description } = ASSESSMENT_TYPES[key];
          const rows = reportsOf(key);
          return (
            <div key={key} className="bg-surface rounded-lg border border-line p-5 flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-deep-tint text-deep flex items-center justify-center">
                  <Icon size={20} />
                </div>
                <h2 className="font-medium text-ink">{title}</h2>
              </div>
              <p className="text-sm text-ink-soft mb-4 flex-1">{description}</p>
              <div className="flex items-center justify-between text-sm mb-4">
                <span className="text-ink-soft">
                  <strong className="text-ink font-semibold">{loading ? "–" : rows.length}</strong> {rows.length === 1 ? "prediction" : "predictions"}
                </span>
                <span className="text-ink-soft">
                  avg <strong className="text-ink font-semibold">{loading || !rows.length ? "–" : `${avgPct(rows)}%`}</strong>
                </span>
              </div>
              <Link
                to={`/dashboard/assessment/${key}`}
                className="inline-flex items-center justify-center gap-1.5 border border-deep text-deep hover:bg-deep hover:text-white text-sm font-medium rounded px-4 py-2 transition-colors"
              >
                Start {title.toLowerCase()} <ArrowRight size={14} />
              </Link>
            </div>
          );
        })}
      </div>

      <div className="mb-6">
        <TypeTabs value={filter} onChange={setFilter} counts={counts} />
      </div>

      {loading ? (
        <p className="text-sm text-ink-soft">Loading...</p>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard icon={Users} label="Patients" value={shownPatients.length} />
            <StatCard icon={Activity} label="Predictions run" value={shownReports.length} />
            <StatCard icon={TrendingUp} label="Avg. fused score" value={`${avgScore}%`} />
            <StatCard icon={FileCheck} label="High probability" value={highCount} accent />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-surface rounded-lg border border-line p-6">
              <h3 className="text-sm font-medium text-ink-soft mb-4">Risk Distribution</h3>
              {shownReports.length === 0 ? (
                <p className="text-sm text-ink-soft">No predictions yet.</p>
              ) : (
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={distributionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#dde1dd" vertical={false} />
                    <XAxis dataKey="bucket" tick={{ fontSize: 11, fill: "#4b5a58" }} />
                    <YAxis tick={{ fontSize: 11, fill: "#4b5a58" }} allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                      {distributionData.map((_, i) => (
                        <Cell key={i} fill="#0b4f6c" />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            <div className="bg-surface rounded-lg border border-line p-6">
              <h3 className="text-sm font-medium text-ink-soft mb-4">Recent Predictions</h3>
              {shownReports.length === 0 ? (
                <p className="text-sm text-ink-soft">
                  No predictions yet.{" "}
                  <Link
                    to={filter === "all" ? "/dashboard/assessment" : `/dashboard/assessment/${filter}`}
                    className="text-deep hover:underline"
                  >
                    Start an assessment
                  </Link>
                  .
                </p>
              ) : (
                <ul className="divide-y divide-line">
                  {shownReports.slice(0, 5).map((r) => (
                    <li key={r.prediction_id} className="py-2.5 flex items-center justify-between text-sm">
                      <div>
                        <p className="text-ink font-medium flex items-center gap-2">
                          {r.patient_name} <TypeBadge type={r.assessment_type} />
                        </p>
                        <p className="text-xs text-ink-soft">{new Date(r.created_at).toLocaleString()}</p>
                      </div>
                      <Link
                        to={`/dashboard/explainable/${r.prediction_id}`}
                        className="text-deep font-medium hover:underline text-xs"
                      >
                        {(r.fused_score * 100).toFixed(0)}% - view
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {patients.length === 0 && (
            <div className="bg-surface rounded-lg border border-dashed border-line p-12 text-center">
              <p className="text-ink-soft mb-4">No patients yet. Start your first assessment to see it here.</p>
              <Link to="/dashboard/assessment" className="text-deep font-medium hover:underline text-sm">
                Start your first assessment
              </Link>
            </div>
          )}
        </>
      )}
    </DashboardLayout>
  );
}
