"""Categorical encoding + per-assessment-type feature sets."""

CATEGORY_MAPS = {
    "gender_factor": {"male": 0, "female": 1, "combined": 2, "unexplained": 3},
    "smoking_status": {"never": 0, "former": 1, "current": 2},
    "pcos": {"no": 0, "yes": 1},
    "endometriosis": {"no": 0, "yes": 1},
    "diabetes": {"no": 0, "yes": 1},
    "previous_ivf": {"no": 0, "yes": 1},
}

# --- Assessment types --------------------------------------------------
# "female" -> female-partner prediction only
# "male"   -> male-partner prediction only
# "both"   -> couple prediction (all clinical features)
ASSESSMENT_TYPES = ("female", "male", "both")

FEMALE_FEATURES = [
    "age", "bmi", "duration_infertility_years",
    "amh_level", "fsh_level", "lh_level", "estradiol_level", "follicle_count",
    "pcos", "endometriosis", "previous_ivf", "diabetes", "smoking_status",
]

MALE_FEATURES = [
    "age", "bmi", "duration_infertility_years",
    "sperm_count", "sperm_motility", "diabetes", "smoking_status",
]

BOTH_FEATURES = [
    "age", "bmi", "duration_infertility_years",
    "amh_level", "fsh_level", "lh_level", "estradiol_level", "follicle_count",
    "sperm_count", "sperm_motility",
    "smoking_status", "pcos", "endometriosis", "diabetes", "previous_ivf",
]

# The exact column order each trained model set expects.
FEATURE_SETS = {
    "female": FEMALE_FEATURES,
    "male": MALE_FEATURES,
    "both": BOTH_FEATURES,
}

# Kept for backwards compatibility with older imports.
FEATURE_ORDER = BOTH_FEATURES


def normalize_assessment_type(value) -> str:
    """Returns 'female' | 'male' | 'both'. Unknown/missing values -> 'both'."""
    v = str(value or "").strip().lower()
    if v in ("combined", "couple"):
        v = "both"
    return v if v in ASSESSMENT_TYPES else "both"


def encode_categorical(cleaned_payload: dict) -> dict:
    encoded = dict(cleaned_payload)
    for field, mapping in CATEGORY_MAPS.items():
        raw = str(encoded.get(field, "")).strip().lower()
        encoded[field] = mapping.get(raw, 0)
    return encoded


def to_feature_vector(encoded_payload: dict, assessment_type: str = "both") -> list:
    """Returns a list of floats in the feature order for `assessment_type`."""
    columns = FEATURE_SETS[normalize_assessment_type(assessment_type)]
    return [float(encoded_payload.get(col, 0.0) or 0.0) for col in columns]
