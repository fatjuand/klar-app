"""Document validation router — upload diploma, get Anabin recognition status."""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.config import settings
from app.services.document_validator import validate_diploma

router = APIRouter()


class DiplomaUpload(BaseModel):
    """Request body for diploma validation."""
    image_base64: str  # Base64-encoded image


@router.post("/validate-diploma")
async def validate(upload: DiplomaUpload) -> dict:
    """Upload a diploma image and check if the university is recognized in Germany."""
    import os
    api_key = os.environ.get("OPENAI_API_KEY", "") or settings.openai_api_key
    if not api_key:
        return {
            "success": False,
            "error": "El servicio de validación no está configurado. Contacta al administrador.",
            "debug_hint": "OPENAI_API_KEY not found in environment",
        }

    result = await validate_diploma(upload.image_base64, api_key)
    return result
