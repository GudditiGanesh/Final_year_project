import json
import os
import sys

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import joblib
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional

import config
from database.mysql import get_db, Patient, Prediction
from preprocessing.clean import clean_clinical_data
from preprocessing.encode import (
    encode_categorical, to_feature_vector, normalize_assessment_type,
)
from preprocessing.scaler import scale_features
from explainability import shap_utils, lime_utils, gradcam
from models.image_model import predict_image

router = APIRouter(prefix="/api/predict", tags=["prediction"])

# {assessment_type: (rf_model, xgb_model)}
_model_cache = {}


def _load_models(assessment_type: str):
    if assessment_type not in _model_cache:
        rf_path = config.model_artifact("random_forest", assessment_type)
        xgb_path = config.model_artifact("xgboost", assessment_type)
        if not (os.path.exists(rf_path) and os.path.exists(xgb_path)):
            raise HTTPException(
                status_code=503,
                detail=(
                    f"Models for '{assessment_type}' assessments are not trained yet. "
                    "Run `python models/train_models.py` in the backend folder."
                ),
            )
        _model_cache[assessment_type] = (joblib.load(rf_path), joblib.load(xgb_path))
    return _model_cache[assessment_type]


class PredictionRequest(BaseModel):
    patient_id: int
    image_path: Optional[str] = None


class PredictionResponse(BaseModel):
    prediction_id: int
    assessment_type: str = "both"
    rf_score: float
    xgb_score: float
    cnn_score: Optional[float]
    fused_score: float
    outcome_label: str
    shap_values: dict
    lime_explanation: dict
    gradcam_path: Optional[str] = None
    # Only for "both": {"female": 0.0-1.0, "male": 0.0-1.0}
    breakdown: Optional[dict] = None


def fuse_scores(rf_score: float, xgb_score: float, cnn_score: Optional[float]) -> float:
    """Simple weighted average fusion; adjust weights to match your base paper."""
    if cnn_score is not None:
        return round(0.35 * rf_score + 0.35 * xgb_score + 0.30 * cnn_score, 4)
    return round(0.5 * rf_score + 0.5 * xgb_score, 4)


def _clinical_score(encoded: dict, assessment_type: str):
    """Runs RF + XGBoost for one assessment type on the encoded payload."""
    vector = to_feature_vector(encoded, assessment_type)
    scaled = scale_features(vector, assessment_type)
    rf_model, xgb_model = _load_models(assessment_type)
    rf_score = float(rf_model.predict_proba(scaled)[0][1])
    xgb_score = float(xgb_model.predict_proba(scaled)[0][1])
    return scaled, rf_model, xgb_model, rf_score, xgb_score


@router.post("", response_model=PredictionResponse)
def run_prediction(
    payload: PredictionRequest,
    db: Session = Depends(get_db),
):
    patient = db.query(Patient).filter(Patient.id == payload.patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    clinical_raw = json.loads(patient.clinical_data_json or "{}")
    clinical_raw["age"] = clinical_raw.get("age", patient.age)
    assessment_type = normalize_assessment_type(clinical_raw.get("assessment_type"))

    cleaned = clean_clinical_data(clinical_raw)
    encoded = encode_categorical(cleaned)

    scaled, rf_model, xgb_model, rf_score, xgb_score = _clinical_score(encoded, assessment_type)

    # Couple assessment: also report each partner's own score.
    breakdown = None
    if assessment_type == "both":
        breakdown = {}
        for part in ("female", "male"):
            _, _, _, part_rf, part_xgb = _clinical_score(encoded, part)
            breakdown[part] = fuse_scores(part_rf, part_xgb, None)

    cnn_score = None
    gradcam_path = None
    if payload.image_path and os.path.exists(payload.image_path):
        cnn_result = predict_image(payload.image_path)
        cnn_score = cnn_result["cnn_score"]
        prefix = os.path.splitext(os.path.basename(payload.image_path))[0]
        gradcam_path = gradcam.generate_gradcam(payload.image_path, config.REPORT_DIR, prefix)

    fused = fuse_scores(rf_score, xgb_score, cnn_score)
    label = "High probability" if fused >= 0.5 else "Low probability"

    shap_values = shap_utils.explain_prediction(xgb_model, "xgboost", scaled, assessment_type)
    lime_result = lime_utils.explain_prediction(xgb_model, scaled, assessment_type=assessment_type)

    prediction = Prediction(
        patient_id=patient.id,
        assessment_type=assessment_type,
        rf_score=rf_score,
        xgb_score=xgb_score,
        cnn_score=cnn_score,
        fused_score=fused,
        outcome_label=label,
        breakdown_json=json.dumps(breakdown) if breakdown else None,
        shap_json=json.dumps(shap_values),
        lime_json=json.dumps(lime_result),
        image_path=payload.image_path,
        gradcam_path=gradcam_path,
    )
    db.add(prediction)
    db.commit()
    db.refresh(prediction)

    return PredictionResponse(
        prediction_id=prediction.id,
        assessment_type=assessment_type,
        rf_score=rf_score,
        xgb_score=xgb_score,
        cnn_score=cnn_score,
        fused_score=fused,
        outcome_label=label,
        shap_values=shap_values,
        lime_explanation=lime_result,
        gradcam_path=gradcam_path,
        breakdown=breakdown,
    )


@router.get("/{prediction_id}", response_model=PredictionResponse)
def get_prediction(
    prediction_id: int,
    db: Session = Depends(get_db),
):
    prediction = (
        db.query(Prediction)
        .filter(Prediction.id == prediction_id)
        .first()
    )
    if not prediction:
        raise HTTPException(status_code=404, detail="Prediction not found")

    return PredictionResponse(
        prediction_id=prediction.id,
        assessment_type=normalize_assessment_type(prediction.assessment_type),
        rf_score=prediction.rf_score,
        xgb_score=prediction.xgb_score,
        cnn_score=prediction.cnn_score,
        fused_score=prediction.fused_score,
        outcome_label=prediction.outcome_label,
        shap_values=json.loads(prediction.shap_json or "{}"),
        lime_explanation=json.loads(prediction.lime_json or "{}"),
        gradcam_path=prediction.gradcam_path,
        breakdown=json.loads(prediction.breakdown_json) if prediction.breakdown_json else None,
    )
