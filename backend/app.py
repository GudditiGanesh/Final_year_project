from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import config
from database.mysql import init_db
from routes import patient, upload, prediction, report

app = FastAPI(
    title="Fertility Assessment AI API",
    description="Clinical + imaging fertility prediction with explainable AI (SHAP/LIME/Grad-CAM).",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://final-year-project-indol-ten.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def add_cors_on_errors(request, call_next):
    response = await call_next(request)
    response.headers["Access-Control-Allow-Origin"] = "https://final-year-project-indol-ten.vercel.app"
    response.headers["Access-Control-Allow-Credentials"] = "true"
    return response


app.include_router(patient.router)
app.include_router(upload.router)
app.include_router(prediction.router)
app.include_router(report.router)


@app.on_event("startup")
def on_startup():
    init_db()


@app.get("/")
def root():
    return {"status": "ok", "service": "Fertility Assessment AI API"}


@app.get("/api/health")
def health_check():
    return {"status": "healthy"}
