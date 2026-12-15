"""
Grad-CAM generation for uploaded images.

Delegates to models/image_model.py, which uses a real Grad-CAM when
cnn_model.h5 is loaded, or a visual placeholder heatmap otherwise so the
end-to-end pipeline keeps working before a real CNN is trained.
"""
import os
import sys

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from models.image_model import generate_gradcam_placeholder


def generate_gradcam(image_path: str, output_dir: str, filename_prefix: str) -> str:
    output_path = os.path.join(output_dir, f"{filename_prefix}_gradcam.png")
    return generate_gradcam_placeholder(image_path, output_path)
