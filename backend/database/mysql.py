"""
Database layer. Named mysql.py to match the architecture spec, but uses
SQLAlchemy so it works with MySQL (production) or SQLite (local dev) via
the DATABASE_URL setting in config.py — no code changes needed to switch.
"""
import datetime
import json
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy import (
    create_engine, Column, Integer, String, Float, DateTime, Text, ForeignKey, inspect, text
)
from sqlalchemy.orm import declarative_base, relationship, sessionmaker

import config

connect_args = {"check_same_thread": False} if config.DATABASE_URL.startswith("sqlite") else {}
engine = create_engine(config.DATABASE_URL, connect_args=connect_args)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class Patient(Base):
    __tablename__ = "patients"
    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(255))
    age = Column(Integer)
    clinical_data_json = Column(Text)  # raw form payload (male/female/history)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    predictions = relationship("Prediction", back_populates="patient")


class Prediction(Base):
    __tablename__ = "predictions"
    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"))
    rf_score = Column(Float)
    xgb_score = Column(Float)
    cnn_score = Column(Float)
    fused_score = Column(Float)
    outcome_label = Column(String(50))
    assessment_type = Column(String(20), default="both")  # female | male | both
    breakdown_json = Column(Text, nullable=True)  # for "both": per-partner scores
    shap_json = Column(Text)      # serialized SHAP values
    lime_json = Column(Text)      # serialized LIME explanation
    image_path = Column(String(500), nullable=True)
    gradcam_path = Column(String(500), nullable=True)
    report_path = Column(String(500), nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    patient = relationship("Patient", back_populates="predictions")


# Columns added after the first release. create_all() never alters existing
# tables, so add any that are missing (keeps old databases working).
_MIGRATIONS = {
    "predictions": [
        ("assessment_type", "VARCHAR(20) DEFAULT 'both'"),
        ("breakdown_json", "TEXT"),
    ],
}


def _migrate():
    inspector = inspect(engine)
    for table, columns in _MIGRATIONS.items():
        if not inspector.has_table(table):
            continue
        existing = {c["name"] for c in inspector.get_columns(table)}
        with engine.begin() as conn:
            for name, ddl in columns:
                if name not in existing:
                    conn.execute(text(f"ALTER TABLE {table} ADD COLUMN {name} {ddl}"))


def init_db():
    Base.metadata.create_all(bind=engine)
    _migrate()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
