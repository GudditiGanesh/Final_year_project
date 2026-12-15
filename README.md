# Fertility Assessment AI

A full-stack fertility outcome prediction system combining clinical data and
medical images, with explainable AI (SHAP, LIME, Grad-CAM) surfaced directly
in the UI and in generated PDF reports.

```
fertility-ai/
├── backend/     FastAPI + RF/XGBoost/CNN + SHAP/LIME + PDF reports
└── frontend/    React + Tailwind + Recharts
```

## Architecture

**Public marketing site** (Home, About, Features, AI Technology, How It Works,
Contact) plus an **open dashboard** (Overview, New Assessment wizard,
Prediction, Explainable AI, Reports, History, Settings). There is no login or registration.

- **Clinical models**: Random Forest and XGBoost, trained on structured
  patient data (age, hormone levels, follicle count, semen parameters,
  medical history).
- **Image model**: CNN wrapper for ultrasound / embryo / semen images
  (see "Using a real CNN" below — ships with a placeholder fallback so the
  app runs without training data).
- **Fusion**: weighted average of RF, XGBoost, and CNN scores.
- **Explainability**: SHAP (global feature attribution) and LIME (local,
  per-prediction rules) on the clinical models; Grad-CAM-style overlay on
  images, surfaced in both the dashboard and generated PDF reports.
- **Reports**: PDF generation via ReportLab, downloadable per assessment,
  plus a searchable Reports page and a chronological History timeline
  across all patients.
- **Database**: SQLAlchemy — SQLite by default (zero setup), MySQL in one
  env var change.
- **UI**: React + Tailwind v4, with Framer Motion page/scroll animations,
  a dark/light theme toggle, and toast notifications (react-toastify).

## 1. Backend setup

```bash
cd backend
py -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Train RF/XGBoost + fit the scaler (synthetic data — see note below)
python models/train_models.py

# Run the API
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

The API is now live at `http://localhost:8000` (interactive docs at
`http://localhost:8000/docs`).

### Important: replace the synthetic training data

`models/train_models.py` generates a synthetic-but-plausible dataset because
no real dataset was provided. **Before using this for anything beyond a
demo**, replace `generate_synthetic_dataset()` with a loader for your actual
dataset (from your base paper). As long as your data has the same column
names as `preprocessing/encode.py:FEATURE_ORDER`, everything downstream
(API routes, SHAP, LIME) keeps working unchanged.

### Using MySQL instead of SQLite

By default the app uses a local SQLite file so it runs with zero setup.
To use MySQL:

```bash
export DATABASE_URL="mysql+pymysql://user:password@localhost:3306/fertility_ai"
```

Then either let SQLAlchemy create the tables automatically (happens on
startup via `init_db()`), or run `database/schema.sql` yourself.

### Using a real CNN for images

`models/image_model.py` falls back to a simple image-statistics heuristic
when no trained model is present, so uploads and Grad-CAM still work
end-to-end for demoing. To use a real model:

1. Train a Keras CNN on your labeled ultrasound/embryo/semen images.
2. Save it with `model.save("backend/models/cnn_model.h5")`.
3. Install TensorFlow: `pip install tensorflow`.

The app will automatically detect and load it — no other code changes
needed. For real Grad-CAM (not the placeholder heatmap), extend
`explainability/gradcam.py` to hook into the loaded Keras model's last
conv layer.

## 2. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The app is now live at `http://localhost:5173` and talks to the backend
at the URL set in `frontend/.env` (`VITE_API_BASE_URL`, defaults to
`http://localhost:8000`).

## 3. Using the app

**Public site**: Home, About, Features, AI Technology, How It Works, and
Contact are visible without an account.

1. Open the dashboard from the navbar (no account needed).
2. From the dashboard, start a **New Assessment** — a 6-step wizard covering
   patient details, female data, male data, medical history & lifestyle,
   an optional image upload, and a review step before submitting.
3. You'll land on the **Run Assessment** page — click **Run Prediction**.
4. Review the fused probability, individual model scores, SHAP feature
   contributions, and LIME's local explanation, or open the dedicated
   **Explainable AI** view for a full-page breakdown.
5. Download a PDF report, or revisit everything later under **Reports**
   (searchable by patient) or **History** (chronological timeline).
6. **Settings** lets you toggle dark/light mode.

## Deployment notes

- **Frontend**: any static host (Vercel, Netlify) — run `npm run build`
  and deploy the `dist/` folder. Set `VITE_API_BASE_URL` to your deployed
  backend URL at build time.
- **Backend**: any ASGI host (Render, Railway, Fly.io, a VM with
  `uvicorn`/`gunicorn`). Set `DATABASE_URL` and
  `FRONTEND_ORIGINS` (comma-separated) as environment variables in
  production.
- **Security**: the app has no authentication, so anyone who can reach it can
  see all patient data. Put it behind a VPN/reverse-proxy auth before exposing it publicly.

## What's included vs. what needs your data

| Component | Status |
|---|---|
| Patient records, uploads, reports, theme toggle | Fully functional |
| Reports & History (aggregate across patients) | Fully functional |
| RF / XGBoost models | Trained on synthetic data — swap in your dataset |
| CNN image scoring | Heuristic fallback — swap in a trained Keras model |
| SHAP / LIME | Fully functional against whichever clinical model is loaded |
| PDF report generation | Fully functional |
| Public contact form | UI only — no backend endpoint yet; wire up `/api/contact` to send for real |
| Notifications | UI placeholder only — no backend event system yet |
