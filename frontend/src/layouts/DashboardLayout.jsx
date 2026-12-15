import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, Sun, Moon, Bell, ArrowLeft } from "lucide-react";
import Sidebar from "../components/Sidebar/Sidebar.jsx";
import { useTheme } from "../context/useTheme.js";

export default function DashboardLayout({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  // On the dashboard overview, "back" returns to the website home page.
  // On any other dashboard page it goes to the previous page (or the overview
  // if the page was opened directly).
  const isOverview = location.pathname.replace(/\/$/, "") === "/dashboard";
  const goBack = () => {
    if (isOverview) navigate("/");
    else if (window.history.state && window.history.state.idx > 0) navigate(-1);
    else navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex bg-canvas">
      {/* Desktop sidebar */}
      <aside className="hidden md:block w-64 shrink-0">
        <div className="fixed w-64 h-screen">
          <Sidebar />
        </div>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink/40 md:hidden"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="absolute left-0 top-0 h-full w-64"
              onClick={(e) => e.stopPropagation()}
            >
              <Sidebar onNavigate={() => setDrawerOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <header className="sticky top-0 z-30 bg-surface border-b border-line h-16 flex items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden text-ink"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
            <button
              onClick={goBack}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-deep border border-line rounded px-3 py-1.5 hover:bg-deep-tint transition-colors"
            >
              <ArrowLeft size={16} />
              {isOverview ? "Back to website" : "Back"}
            </button>
            <span className="hidden lg:block text-sm text-ink-soft">
              <span className="text-ink font-medium">Fertility AI</span> Dashboard
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              className="p-2 rounded-full text-ink-soft hover:bg-deep-tint hover:text-deep"
              aria-label="Notifications"
            >
              <Bell size={18} />
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-ink-soft hover:bg-deep-tint hover:text-deep"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-8 max-w-6xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
