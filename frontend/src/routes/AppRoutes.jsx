import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";

import Home from "../pages/Home.jsx";
import About from "../pages/About.jsx";
import Features from "../pages/Features.jsx";
import AITechnology from "../pages/AITechnology.jsx";
import HowItWorks from "../pages/HowItWorks.jsx";
import Contact from "../pages/Contact.jsx";
import NotFound from "../pages/NotFound.jsx";

import Dashboard from "../pages/Dashboard.jsx";
import PatientAssessment from "../pages/PatientAssessment.jsx";
import Prediction from "../pages/Prediction.jsx";
import ExplainableAI from "../pages/ExplainableAI.jsx";
import Reports from "../pages/Reports.jsx";
import History from "../pages/History.jsx";
import Settings from "../pages/Settings.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public marketing site */}
      <Route path="/" element={<MainLayout><Home /></MainLayout>} />
      <Route path="/about" element={<MainLayout><About /></MainLayout>} />
      <Route path="/features" element={<MainLayout><Features /></MainLayout>} />
      <Route path="/ai-technology" element={<MainLayout><AITechnology /></MainLayout>} />
      <Route path="/how-it-works" element={<MainLayout><HowItWorks /></MainLayout>} />
      <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />

      {/* Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/dashboard/assessment" element={<PatientAssessment />} />
      <Route path="/dashboard/assessment/:type" element={<PatientAssessment />} />
      <Route path="/dashboard/predict/:patientId" element={<Prediction />} />
      <Route path="/dashboard/explainable/:predictionId" element={<ExplainableAI />} />
      <Route path="/dashboard/reports" element={<Reports />} />
      <Route path="/dashboard/history" element={<History />} />
      <Route path="/dashboard/settings" element={<Settings />} />

      <Route path="*" element={<MainLayout><NotFound /></MainLayout>} />
    </Routes>
  );
}
