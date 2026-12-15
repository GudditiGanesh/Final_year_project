import os
import sys
import uuid

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from fastapi import APIRouter, UploadFile, File, HTTPException

import config

router = APIRouter(prefix="/api/upload", tags=["upload"])

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp"}
ALLOWED_IMAGE_TYPES = {"ultrasound", "embryo", "semen"}


@router.post("/image")
async def upload_image(
    image_type: str,
    file: UploadFile = File(...),
):
    if image_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(status_code=400, detail=f"image_type must be one of {ALLOWED_IMAGE_TYPES}")

    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail="Unsupported file type")

    unique_name = f"{image_type}_{uuid.uuid4().hex}{ext}"
    save_path = os.path.join(config.UPLOAD_DIR, unique_name)

    contents = await file.read()
    with open(save_path, "wb") as f:
        f.write(contents)

    return {"image_path": save_path, "image_type": image_type, "filename": unique_name}
