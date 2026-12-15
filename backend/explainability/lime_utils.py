"""LIME explanations for the clinical prediction models."""
import os
import sys
import joblib
import numpy as np
from lime.lime_tabular import LimeTabularExplainer

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import config
from preprocessing.encode import FEATURE_SETS, normalize_assessment_type

_explainers = {}


def _get_explainer(assessment_type: str):
    if assessment_type not in _explainers:
        background = joblib.load(config.model_artifact("shap_background", assessment_type))
        _explainers[assessment_type] = LimeTabularExplainer(
            training_data=np.array(background),
            feature_names=FEATURE_SETS[assessment_type],
            class_names=["low_probability", "high_probability"],
            mode="classification",
        )
    return _explainers[assessment_type]


def explain_prediction(model, scaled_features: np.ndarray, num_features: int = 8,
                       assessment_type: str = "both") -> dict:
    assessment_type = normalize_assessment_type(assessment_type)
    explainer = _get_explainer(assessment_type)
    exp = explainer.explain_instance(
        scaled_features[0],
        model.predict_proba,
        num_features=num_features,
    )
    return {"explanation": exp.as_list(), "predicted_proba": model.predict_proba(scaled_features)[0].tolist()}
