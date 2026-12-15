"""Basic data cleaning for incoming clinical form payloads."""
import pandas as pd


def clean_clinical_data(payload: dict) -> dict:
    """
    Strips whitespace, coerces empty strings to None, and fills
    missing numeric fields with 0 so downstream encoding never breaks.
    """
    cleaned = {}
    for key, value in payload.items():
        if isinstance(value, str):
            value = value.strip()
            if value == "":
                value = None
        cleaned[key] = value

    numeric_fields = [
        "age", "bmi", "amh_level", "sperm_count", "sperm_motility",
        "follicle_count", "estradiol_level", "fsh_level", "lh_level",
        "duration_infertility_years",
    ]
    for field in numeric_fields:
        if cleaned.get(field) is None:
            cleaned[field] = 0.0
        else:
            try:
                cleaned[field] = float(cleaned[field])
            except (ValueError, TypeError):
                cleaned[field] = 0.0

    return cleaned


def to_dataframe(cleaned_payload: dict) -> pd.DataFrame:
    return pd.DataFrame([cleaned_payload])
