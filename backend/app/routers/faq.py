"""FAQ router — frequently asked questions with search and filtering."""

from fastapi import APIRouter

from app.services.faq_service import get_all_faqs, get_categories, get_faq_by_id, search_faqs

router = APIRouter()


@router.get("/")
async def list_faqs(category: str | None = None, visa_type: str | None = None) -> dict:
    """Get FAQs, optionally filtered by category or visa type."""
    faqs = get_all_faqs(category=category, visa_type=visa_type)
    return {
        "total": len(faqs),
        "category": category,
        "visa_type": visa_type,
        "faqs": faqs,
    }


@router.get("/categories")
async def list_categories() -> dict:
    """Get all available FAQ categories."""
    categories = get_categories()
    return {"categories": categories}


@router.get("/search")
async def search(q: str) -> dict:
    """Search FAQs by text query."""
    results = search_faqs(q)
    return {
        "query": q,
        "total": len(results),
        "results": results,
    }


@router.get("/{faq_id}")
async def get_faq(faq_id: str) -> dict:
    """Get a single FAQ by ID."""
    faq = get_faq_by_id(faq_id)
    if not faq:
        return {"error": f"FAQ {faq_id} not found"}
    return faq
