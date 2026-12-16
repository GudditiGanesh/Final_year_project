import axios from "axios";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://fertility-ai-backend-1.onrender.com";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// --- Patients ---
export const createPatient = (data) => api.post("/api/patients", data);
export const listPatients = () => api.get("/api/patients");
export const getPatient = (id) => api.get(`/api/patients/${id}`);

// --- Upload ---
export const uploadImage = (imageType, file) => {
  const formData = new FormData();
  formData.append("file", file);
  return api.post(`/api/upload/image?image_type=${imageType}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

// --- Prediction ---
export const runPrediction = (data) => api.post("/api/predict", data);
export const getPrediction = (id) => api.get(`/api/predict/${id}`);

// --- Reports ---
export const getReportHistory = (patientId) => api.get(`/api/report/history/${patientId}`);
export const getAllReports = () => api.get("/api/report/all");

// Fetch the PDF as a blob and trigger a save/open from it.
export const downloadReportPdf = async (predictionId, { openInNewTab = false } = {}) => {
  const response = await api.get(`/api/report/${predictionId}/pdf`, {
    responseType: "blob",
  });
  const blobUrl = window.URL.createObjectURL(
    new Blob([response.data], { type: "application/pdf" })
  );

  if (openInNewTab) {
    window.open(blobUrl, "_blank");
  } else {
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = `fertility_report_${predictionId}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  // Release the blob URL after a short delay so the new tab/download has
  // time to actually open it.
  setTimeout(() => window.URL.revokeObjectURL(blobUrl), 10000);
};

export default api;
