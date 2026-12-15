"""
CNN wrapper for ultrasound/embryo/semen image scoring.

Training a real CNN needs a labeled image dataset (from your base paper),
which isn't available in this scaffold. This module:
  1. Loads cnn_model.h5 (Keras) if present and TensorFlow is installed.
  2. Otherwise falls back to a deterministic image-heuristic score so the
     full pipeline (upload -> predict -> fuse -> explain -> report) still
     runs end-to-end for demoing/dev.

To use a real model: train and save a Keras model to models/cnn_model.h5
with `model.save(...)`, matching the input_shape below.
"""
import os
import numpy as np
from PIL import Image

MODEL_DIR = os.path.dirname(os.path.abspath(__file__))
CNN_PATH = os.path.join(MODEL_DIR, "cnn_model.h5")
INPUT_SHAPE = (128, 128, 3)

_keras_model = None
_tried_load = False


def _try_load_keras_model():
    global _keras_model, _tried_load
    if _tried_load:
        return _keras_model
    _tried_load = True
    if not os.path.exists(CNN_PATH):
        return None
    try:
        from tensorflow.keras.models import load_model
        _keras_model = load_model(CNN_PATH)
    except Exception as e:
        print(f"[image_model] Could not load CNN model, using fallback. Reason: {e}")
        _keras_model = None
    return _keras_model


def _load_and_prep_image(image_path: str) -> np.ndarray:
    img = Image.open(image_path).convert("RGB").resize(INPUT_SHAPE[:2])
    arr = np.array(img, dtype=np.float32) / 255.0
    return arr


def _heuristic_score(arr: np.ndarray) -> float:
    """
    Deterministic stand-in "score" based on simple image statistics
    (mean intensity + contrast), scaled into a plausible probability.
    This is ONLY a placeholder until a trained CNN is plugged in.
    """
    mean_intensity = float(arr.mean())
    contrast = float(arr.std())
    raw = 0.5 + 0.4 * (contrast - 0.2) - 0.2 * (mean_intensity - 0.5)
    return float(np.clip(raw, 0.01, 0.99))


def predict_image(image_path: str) -> dict:
    """Returns {"cnn_score": float, "source": "model"|"heuristic_fallback"}."""
    arr = _load_and_prep_image(image_path)
    model = _try_load_keras_model()

    if model is not None:
        batch = np.expand_dims(arr, axis=0)
        pred = model.predict(batch, verbose=0)
        score = float(np.ravel(pred)[0])
        return {"cnn_score": score, "source": "model"}

    return {"cnn_score": _heuristic_score(arr), "source": "heuristic_fallback"}


def generate_gradcam_placeholder(image_path: str, output_path: str) -> str:
    """
    Without a loaded Keras model, a true Grad-CAM can't be computed.
    Produces a simple heatmap-style overlay as a visual placeholder so the
    report/UI pipeline has something to display; swap for real Grad-CAM
    once cnn_model.h5 is trained and loaded.
    """
    import matplotlib.cm as cm
    img = Image.open(image_path).convert("L").resize(INPUT_SHAPE[:2])
    arr = np.array(img, dtype=np.float32) / 255.0
    heatmap = cm.jet(arr)[:, :, :3]
    overlay = (0.5 * np.stack([arr] * 3, axis=-1) + 0.5 * heatmap)
    overlay = (overlay * 255).astype(np.uint8)
    Image.fromarray(overlay).save(output_path)
    return output_path
