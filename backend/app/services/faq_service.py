"""FAQ Service — Loads and searches frequently asked questions.

Provides search, filtering by category and visa type,
and related FAQ suggestions.
"""

import json
from pathlib import Path

DATA_DIR = Path(__file__).parent.parent / "data" / "countries" / "germany"


def _load_faqs() -> list[dict]:
    """Load all FAQs from the data file."""
    faq_file = DATA_DIR / "faq.json"
    with open(faq_file, encoding="utf-8") as f:
        data = json.load(f)
    return data.get("faqs", [])


def get_all_faqs(category: str | None = None, visa_type: str | None = None) -> list[dict]:
    """Get FAQs filtered by category and/or visa type.

    Args:
        category: Filter by category (documentos, finanzas, embajada, etc.)
        visa_type: Filter by visa type (chancenkarte, eu_blue_card, etc.)

    Returns:
        Filtered list of FAQs.
    """
    faqs = _load_faqs()

    if category:
        faqs = [f for f in faqs if f.get("category") == category]

    if visa_type:
        faqs = [f for f in faqs if f.get("visa_type") in (visa_type, None)]

    return faqs


def search_faqs(query: str) -> list[dict]:
    """Search FAQs by text query (matches question and answer).

    Args:
        query: Search text (case-insensitive).

    Returns:
        FAQs that match the query, sorted by relevance.
    """
    faqs = _load_faqs()
    query_lower = query.lower()
    results = []

    for faq in faqs:
        question_match = query_lower in faq.get("question", "").lower()
        answer_match = query_lower in faq.get("answer", "").lower()
        tip_match = any(query_lower in tip.lower() for tip in faq.get("tips", []))

        if question_match or answer_match or tip_match:
            # Score: question match is most relevant
            score = 0
            if question_match:
                score += 3
            if answer_match:
                score += 2
            if tip_match:
                score += 1
            results.append({"faq": faq, "score": score})

    results.sort(key=lambda r: r["score"], reverse=True)
    return [r["faq"] for r in results]


def get_faq_by_id(faq_id: str) -> dict | None:
    """Get a single FAQ by its ID.

    Args:
        faq_id: The FAQ identifier.

    Returns:
        FAQ dict or None if not found.
    """
    faqs = _load_faqs()
    for faq in faqs:
        if faq.get("id") == faq_id:
            return faq
    return None


def get_categories() -> list[str]:
    """Get all available FAQ categories."""
    faq_file = DATA_DIR / "faq.json"
    with open(faq_file, encoding="utf-8") as f:
        data = json.load(f)
    return data.get("categories", [])
