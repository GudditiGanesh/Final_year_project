import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# --- Database ---
# Default: local SQLite so the project runs out of the box.
# For production, set DATABASE_URL, e.g.:
#   mysql+pymysql://user:password@localhost:3306/fertility_ai
DATABASE_URL = os.environ.get(
    "DATABASE_URL", f"sqlite:///{os.path.join(BASE_DIR, 'database', 'fertility_ai.db')}"
)

# --- Storage ---
UPLOAD_DIR = os.path.join(BASE_DIR, "uploads")
REPORT_DIR = os.path.join(BASE_DIR, "reports")
MODEL_DIR = os.path.join(BASE_DIR, "models")

os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(REPORT_DIR, exist_ok=True)
os.makedirs(MODEL_DIR, exist_ok=True)


def model_artifact(name: str, assessment_type: str) -> str:
    """Path of a trained artifact for one assessment type,
    e.g. model_artifact("xgboost", "female") -> models/xgboost_female.pkl"""
    return os.path.join(MODEL_DIR, f"{name}_{assessment_type}.pkl")

# --- CORS ---
FRONTEND_ORIGINS = os.environ.get(
    "FRONTEND_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174"
).split(",")
