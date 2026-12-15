import json
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional

from database.mysql import get_db, Patient

router = APIRouter(prefix="/api/patients", tags=["patients"])


class PatientCreateRequest(BaseModel):
    full_name: str
    age: int
    # Free-form clinical payload: male details, female details, history, etc.
    clinical_data: dict


class PatientResponse(BaseModel):
    id: int
    full_name: str
    age: int
    clinical_data: dict

    class Config:
        from_attributes = True


@router.post("", response_model=PatientResponse)
def create_patient(
    payload: PatientCreateRequest,
    db: Session = Depends(get_db),
):
    patient = Patient(
        full_name=payload.full_name,
        age=payload.age,
        clinical_data_json=json.dumps(payload.clinical_data),
    )
    db.add(patient)
    db.commit()
    db.refresh(patient)
    return PatientResponse(
        id=patient.id, full_name=patient.full_name, age=patient.age,
        clinical_data=payload.clinical_data,
    )


@router.get("", response_model=list[PatientResponse])
def list_patients(
    db: Session = Depends(get_db),
):
    patients = db.query(Patient).order_by(Patient.id).all()
    return [
        PatientResponse(
            id=p.id, full_name=p.full_name, age=p.age,
            clinical_data=json.loads(p.clinical_data_json or "{}"),
        )
        for p in patients
    ]


@router.get("/{patient_id}", response_model=PatientResponse)
def get_patient(
    patient_id: int,
    db: Session = Depends(get_db),
):
    patient = db.query(Patient).filter(Patient.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    return PatientResponse(
        id=patient.id, full_name=patient.full_name, age=patient.age,
        clinical_data=json.loads(patient.clinical_data_json or "{}"),
    )
