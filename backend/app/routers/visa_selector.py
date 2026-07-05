"""Visa Selector router — endpoints for the visa questionnaire and evaluation.

This is like the FM facade in ABAP: receives the request,
delegates to the service (visa_engine), returns the response.
"""

from fastapi import APIRouter

from app.schemas.visa import (
    VisaEvaluationRequest,
    VisaEvaluationResponse,
    VisaQuestion,
)
from app.services.visa_engine import evaluate_visa

router = APIRouter()

# Questionnaire questions for Germany (Chancenkarte focus)
GERMANY_QUESTIONS: list[dict] = [
    {
        "id": "has_degree",
        "text": "¿Tienes título universitario o formación profesional?",
        "description": "Selecciona la opción que mejor describe tu situación académica.",
        "question_type": "single_choice",
        "options": [
            {"value": "university_recognized", "label": "Título universitario reconocido en Alemania"},
            {"value": "university_unrecognized", "label": "Título universitario (no verificado en Anabin)"},
            {"value": "vocational", "label": "Formación profesional / técnica (2+ años)"},
            {"value": "none", "label": "Sin título ni formación formal"},
        ],
        "order": 1,
    },
    {
        "id": "years_experience",
        "text": "¿Cuántos años de experiencia laboral tienes en tu campo?",
        "description": "Experiencia comprobable con certificados o cartas laborales.",
        "question_type": "single_choice",
        "options": [
            {"value": "0", "label": "Menos de 2 años"},
            {"value": "3", "label": "2 a 5 años"},
            {"value": "6", "label": "Más de 5 años"},
        ],
        "order": 2,
    },
    {
        "id": "german_level",
        "text": "¿Qué nivel de alemán tienes certificado?",
        "description": "Nivel con certificado oficial (Goethe, TestDaF, telc).",
        "question_type": "single_choice",
        "options": [
            {"value": "none", "label": "No tengo certificado"},
            {"value": "A1", "label": "A1 (básico)"},
            {"value": "A2", "label": "A2"},
            {"value": "B1", "label": "B1 (intermedio)"},
            {"value": "B2", "label": "B2"},
            {"value": "C1", "label": "C1 (avanzado)"},
            {"value": "C2", "label": "C2 (nativo)"},
        ],
        "order": 3,
    },
    {
        "id": "english_level",
        "text": "¿Qué nivel de inglés tienes?",
        "description": "Nivel certificado o estimado.",
        "question_type": "single_choice",
        "options": [
            {"value": "none", "label": "Básico o ninguno"},
            {"value": "B1", "label": "B1 (intermedio)"},
            {"value": "B2", "label": "B2 (intermedio-alto)"},
            {"value": "C1", "label": "C1 (avanzado)"},
            {"value": "C2", "label": "C2 (nativo)"},
        ],
        "order": 4,
    },
    {
        "id": "age",
        "text": "¿Cuántos años tienes?",
        "description": "Tu edad actual.",
        "question_type": "single_choice",
        "options": [
            {"value": "28", "label": "Menor de 35"},
            {"value": "37", "label": "Entre 35 y 40"},
            {"value": "45", "label": "Mayor de 40"},
        ],
        "order": 5,
    },
    {
        "id": "has_job_offer",
        "text": "¿Tienes oferta de trabajo de una empresa en Alemania?",
        "description": "Contrato o carta de intención firmada.",
        "question_type": "single_choice",
        "options": [
            {"value": True, "label": "Sí, tengo oferta"},
            {"value": False, "label": "No, todavía no"},
        ],
        "order": 6,
    },
    {
        "id": "is_freelance",
        "text": "¿Trabajas como freelancer con clientes internacionales?",
        "description": "Tienes clientes o podrías conseguir clientes en Alemania.",
        "question_type": "single_choice",
        "options": [
            {"value": True, "label": "Sí, soy freelancer"},
            {"value": False, "label": "No"},
        ],
        "order": 7,
    },
    {
        "id": "previous_stay_germany",
        "text": "¿Has vivido o trabajado antes en Alemania?",
        "description": "Estancia de al menos 6 meses.",
        "question_type": "single_choice",
        "options": [
            {"value": True, "label": "Sí"},
            {"value": False, "label": "No"},
        ],
        "order": 8,
    },
]


@router.get("/questions", response_model=list[VisaQuestion])
async def get_visa_questions() -> list[dict]:
    """Get the visa selector questionnaire questions for Germany."""
    return GERMANY_QUESTIONS


@router.post("/evaluate", response_model=VisaEvaluationResponse)
async def evaluate_visa_eligibility(request: VisaEvaluationRequest) -> VisaEvaluationResponse:
    """Evaluate user answers and recommend the best visa type."""
    return evaluate_visa(request)
