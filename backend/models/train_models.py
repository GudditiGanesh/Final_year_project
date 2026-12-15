"""
Trains SEPARATE Random Forest + XGBoost models for each assessment type
(female, male, both) on synthetic clinical data, so the project runs
end-to-end out of the box. Also fits/saves one StandardScaler per type.

  female -> female-partner features only
  male   -> male-partner features only
  both   -> couple (all features)

Replace `generate_synthetic_dataset()` with a loader for your real dataset
(the one from your base paper) when you have it — everything downstream
(API, SHAP, LIME) keeps working as long as column names match
preprocessing/encode.py:FEATURE_SETS.

Run with:  python models/train_models.py
"""
import os
import sys
import numpy as np
import pandas as pd
import joblib
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
from xgboost import XGBClassifier

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import config
from preprocessing.encode import FEATURE_SETS, ASSESSMENT_TYPES

RANDOM_STATE = 42


def generate_synthetic_dataset(n=2500, seed=RANDOM_STATE):
    """
    Synthetic but clinically-plausible fertility dataset.
    Returns (features_df, labels) where labels is a dict with one binary
    target per assessment type: 1 = likely successful conception/treatment.
    """
    rng = np.random.default_rng(seed)

    age = rng.normal(32, 5, n).clip(18, 48)
    bmi = rng.normal(25, 4, n).clip(16, 45)
    duration = rng.exponential(2.5, n).clip(0, 15)
    amh = rng.normal(2.5, 1.5, n).clip(0.05, 10)
    fsh = rng.normal(7, 3, n).clip(1, 25)
    lh = rng.normal(6, 2.5, n).clip(0.5, 20)
    estradiol = rng.normal(50, 25, n).clip(5, 300)
    follicle_count = rng.normal(12, 6, n).clip(0, 35)
    sperm_count = rng.normal(45, 25, n).clip(0, 150)
    sperm_motility = rng.normal(45, 15, n).clip(0, 100)
    smoking = rng.integers(0, 3, n)
    pcos = rng.binomial(1, 0.22, n)
    endometriosis = rng.binomial(1, 0.15, n)
    diabetes = rng.binomial(1, 0.10, n)
    previous_ivf = rng.binomial(1, 0.25, n)

    df = pd.DataFrame({
        "age": age, "bmi": bmi, "duration_infertility_years": duration,
        "amh_level": amh, "fsh_level": fsh, "lh_level": lh,
        "estradiol_level": estradiol, "follicle_count": follicle_count,
        "sperm_count": sperm_count, "sperm_motility": sperm_motility,
        "smoking_status": smoking, "pcos": pcos, "endometriosis": endometriosis,
        "diabetes": diabetes, "previous_ivf": previous_ivf,
    })

    # Latent "fertility" scores drive the labels, so each model learns a
    # signal that broadly matches known clinical risk factors.
    female_score = (
        -0.05 * (age - 30)
        - 0.03 * (bmi - 24).clip(0, None)
        - 0.15 * duration
        + 0.35 * amh
        - 0.08 * fsh
        + 0.02 * follicle_count
        - 0.6 * pcos
        - 0.5 * endometriosis
        - 0.4 * diabetes
        - 0.3 * previous_ivf
        - 0.2 * smoking
        + rng.normal(0, 0.6, n)
    )
    male_score = (
        -0.04 * (age - 30)
        - 0.03 * (bmi - 24).clip(0, None)
        - 0.12 * duration
        + 0.03 * sperm_count
        + 0.04 * sperm_motility
        - 0.3 * diabetes
        - 0.4 * smoking
        + rng.normal(0, 0.6, n)
    )
    # A couple's outcome depends on both partners.
    both_score = female_score + male_score

    def to_label(score):
        return (score > np.median(score)).astype(int)

    labels = {
        "female": to_label(female_score),
        "male": to_label(male_score),
        "both": to_label(both_score),
    }
    return df, labels


def train_for_type(assessment_type, df, y):
    columns = FEATURE_SETS[assessment_type]
    X = df[columns].values

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=RANDOM_STATE, stratify=y
    )

    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)

    rf = RandomForestClassifier(
        n_estimators=300, max_depth=8, random_state=RANDOM_STATE, n_jobs=-1
    )
    rf.fit(X_train_scaled, y_train)
    rf_acc = accuracy_score(y_test, rf.predict(X_test_scaled))

    xgb = XGBClassifier(
        n_estimators=300, max_depth=5, learning_rate=0.05,
        random_state=RANDOM_STATE, eval_metric="logloss",
    )
    xgb.fit(X_train_scaled, y_train)
    xgb_acc = accuracy_score(y_test, xgb.predict(X_test_scaled))

    joblib.dump(scaler, config.model_artifact("scaler", assessment_type))
    joblib.dump(rf, config.model_artifact("random_forest", assessment_type))
    joblib.dump(xgb, config.model_artifact("xgboost", assessment_type))
    # Small background sample for the SHAP/LIME explainers.
    joblib.dump(X_train_scaled[:100], config.model_artifact("shap_background", assessment_type))

    print(f"  [{assessment_type:>6}] {len(columns):>2} features | "
          f"RF acc {rf_acc:.3f} | XGBoost acc {xgb_acc:.3f}")


def main():
    print("Generating synthetic training data...")
    df, labels = generate_synthetic_dataset()

    print("Training models per assessment type...")
    for assessment_type in ASSESSMENT_TYPES:
        train_for_type(assessment_type, df, labels[assessment_type])

    print("Saved per-type artifacts: scaler_*.pkl, random_forest_*.pkl, "
          "xgboost_*.pkl, shap_background_*.pkl")
    print("Done.")


if __name__ == "__main__":
    main()
