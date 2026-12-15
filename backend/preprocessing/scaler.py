"""Loads/holds the fitted StandardScaler (one per assessment type)."""
import os
import joblib
import numpy as np

import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import config
from preprocessing.encode import normalize_assessment_type

_scalers = {}


def get_scaler(assessment_type: str = "both"):
    assessment_type = normalize_assessment_type(assessment_type)
    if assessment_type not in _scalers:
        path = config.model_artifact("scaler", assessment_type)
        if not os.path.exists(path):
            raise FileNotFoundError(
                f"Scaler not found at {path}. Run `python models/train_models.py` first."
            )
        _scalers[assessment_type] = joblib.load(path)
    return _scalers[assessment_type]


def scale_features(feature_vector: list, assessment_type: str = "both") -> np.ndarray:
    scaler = get_scaler(assessment_type)
    arr = np.array(feature_vector, dtype=float).reshape(1, -1)
    return scaler.transform(arr)
