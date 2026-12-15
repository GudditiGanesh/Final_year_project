"""SHAP explanations for the RF/XGBoost clinical prediction models."""
import os
import sys
import joblib
import numpy as np
import shap

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import config
from preprocessing.encode import FEATURE_SETS, normalize_assessment_type

_explainer_cache = {}


def _get_background(assessment_type: str):
    return joblib.load(config.model_artifact("shap_background", assessment_type))


def _get_explainer(model, model_key: str, assessment_type: str):
    cache_key = f"{model_key}_{assessment_type}"
    if cache_key not in _explainer_cache:
        background = _get_background(assessment_type)
        _explainer_cache[cache_key] = shap.TreeExplainer(model, background)
    return _explainer_cache[cache_key]


def explain_prediction(model, model_key: str, scaled_features: np.ndarray,
                       assessment_type: str = "both") -> dict:
    """
    Returns a JSON-serializable dict: feature name -> SHAP contribution,
    for a single prediction, sorted by absolute magnitude.
    """
    assessment_type = normalize_assessment_type(assessment_type)
    explainer = _get_explainer(model, model_key, assessment_type)
    shap_values = explainer.shap_values(scaled_features)

    # shap_values may be a list (per-class) for classifiers; take positive class.
    if isinstance(shap_values, list):
        values = shap_values[1][0] if len(shap_values) > 1 else shap_values[0][0]
    else:
        values = shap_values[0]

    contributions = {
        feature: float(val)
        for feature, val in zip(FEATURE_SETS[assessment_type], values)
    }
    return dict(sorted(contributions.items(), key=lambda kv: abs(kv[1]), reverse=True))
