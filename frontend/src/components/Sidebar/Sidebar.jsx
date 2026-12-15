import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard, FileBarChart, History, Settings, ArrowLeft,
} from "lucide-react";
import { TYPE_KEYS, ASSESSMENT_TYPES } from "../../constants/assessmentTypes.js";

const TOP_LINKS = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
];

const PREDICT_LINKS = TYPE_KEYS.map((key) => ({
  to: `/dashboard/assessment/${key}`,
  label: ASSESSMENT_TYPES[key].title,
  icon: ASSESSMENT_TYPES[key].icon,
}));

const BOTTOM_LINKS = [
  { to: "/dashboard/reports", label: "Reports", icon: FileBarChart },
  { to: "/dashboard/history", label: "History", icon: History },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ onNavigate }) {
  const renderLink = ({ to, label, icon: Icon, end }) => (
    <NavLink
      key={to}
      to={to}
      end={end}
      onClick={onNavigate}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium transition-colors ${
          isActive
            ? "bg-deep text-white"
            : "text-ink-soft hover:bg-deep-tint hover:text-deep"
        }`
      }
    >
      <Icon size={17} />
      {label}
    </NavLink>
  );

  return (
    <div className="h-full flex flex-col bg-surface border-r border-line">
      <div className="px-5 py-5 border-b border-line">
        <span className="font-serif text-lg font-semibold text-deep">Fertility AI</span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {TOP_LINKS.map(renderLink)}

        <p className="px-3 pt-5 pb-1 text-xs font-semibold uppercase tracking-wide text-ink-soft/70">
          Predict
        </p>
        {PREDICT_LINKS.map(renderLink)}

        <p className="px-3 pt-5 pb-1 text-xs font-semibold uppercase tracking-wide text-ink-soft/70">
          Records
        </p>
        {BOTTOM_LINKS.map(renderLink)}
      </nav>
      <div className="px-3 py-4 border-t border-line">
        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium text-ink-soft hover:bg-deep-tint hover:text-deep transition-colors"
        >
          <ArrowLeft size={17} />
          Back to Website
        </Link>
      </div>
    </div>
  );
}
