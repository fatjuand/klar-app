"""Anabin router — university recognition lookup."""

from fastapi import APIRouter, Query

from app.services.anabin_service import get_available_countries, search_university

router = APIRouter()


@router.get("/search")
async def search(
    q: str = Query(..., min_length=2, description="University name to search"),
    country: str | None = Query(None, description="Country code filter (e.g., CO, MX)"),
) -> dict:
    """Search for a university and get its Anabin recognition status."""
    results = search_university(q, country_code=country)
    return {
        "query": q,
        "country": country,
        "total": len(results),
        "results": results,
        "disclaimer": "Información de referencia basada en anabin.kmk.org. Verifica siempre en la fuente oficial.",
    }


@router.get("/countries")
async def countries() -> dict:
    """Get available countries with university data."""
    return {
        "countries": get_available_countries(),
    }
