import { Sun, Moon } from "lucide-react";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import { useTheme } from "../context/useTheme.js";

export default function Settings() {
  const { theme, toggleTheme } = useTheme();

  return (
    <DashboardLayout>
      <h1 className="font-serif text-2xl font-semibold text-ink mb-6">Settings</h1>

      <div className="bg-surface rounded-lg border border-line p-6 max-w-lg space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium text-ink">Appearance</h3>
            <p className="text-sm text-ink-soft">Switch between light and dark mode</p>
          </div>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 border border-line rounded-full px-4 py-2 text-sm font-medium text-ink hover:bg-deep-tint"
          >
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            {theme === "light" ? "Dark mode" : "Light mode"}
          </button>
        </div>

        <div className="border-t border-line pt-6">
          <h3 className="font-medium text-ink mb-1">Notifications</h3>
          <p className="text-sm text-ink-soft">
            In-app notifications are shown as toasts when an action completes.
            Email/SMS notification preferences would connect to a backend
            notification service — not yet implemented in this demo.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
