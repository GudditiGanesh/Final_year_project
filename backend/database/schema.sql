-- Reference schema for MySQL production deployment.
-- (SQLAlchemy creates this automatically for SQLite/local dev via init_db().)

CREATE DATABASE IF NOT EXISTS fertility_ai;
USE fertility_ai;

CREATE TABLE IF NOT EXISTS patients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255),
    age INT,
    clinical_data_json TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS predictions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT,
    rf_score FLOAT,
    xgb_score FLOAT,
    cnn_score FLOAT,
    fused_score FLOAT,
    outcome_label VARCHAR(50),
    assessment_type VARCHAR(20) DEFAULT 'both',  -- female | male | both
    breakdown_json TEXT,                         -- 'both': per-partner scores
    shap_json TEXT,
    lime_json TEXT,
    image_path VARCHAR(500),
    gradcam_path VARCHAR(500),
    report_path VARCHAR(500),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id)
);
