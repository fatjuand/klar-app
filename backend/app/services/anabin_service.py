"""Anabin university lookup service.

Searches our compiled database of Latin American universities
and their recognition status in Germany (Anabin).
"""

import json
from pathlib import Path

DATA_DIR = Path(__file__).parent.parent / "data" / "anabin"


def _load_universities(country_code: str) -> list[dict]:
    """Load university data for a country."""
    file_path = DATA_DIR / f"universities_{country_code.lower()}.json"
    if not file_path.exists():
        return []
    with open(file_path, encoding="utf-8") as f:
        data = json.load(f)
    return data.get("universities", [])


def search_university(query: str, country_code: str | None = None) -> list[dict]:
    """Search universities by name.

    Args:
        query: Search text (university name or partial).
        country_code: Optional country filter (e.g., 'CO', 'MX').

    Returns:
        List of matching universities with their Anabin status.
    """
    query_lower = query.lower().strip()
    if len(query_lower) < 2:
        return []

    results = []

    # Determine which countries to search
    if country_code:
        countries = [country_code.lower()]
    else:
        # Search all available country files
        countries = [f.stem.replace("universities_", "") for f in DATA_DIR.glob("universities_*.json")]

    for country in countries:
        universities = _load_universities(country)
        for uni in universities:
            name_lower = uni["name"].lower()
            city_lower = uni.get("city", "").lower()
            if query_lower in name_lower or query_lower in city_lower:
                results.append({
                    **uni,
                    "country_code": country.upper(),
                })

    # Sort: exact matches first, then by status (H+ first)
    status_order = {"H+": 0, "H+/-": 1, "H-": 2}
    results.sort(key=lambda r: (
        0 if query_lower in r["name"].lower()[:len(query_lower) + 5] else 1,
        status_order.get(r["status"], 3),
    ))

    return results[:10]


def get_available_countries() -> list[dict]:
    """Get list of countries with university data available."""
    countries = []
    for f in DATA_DIR.glob("universities_*.json"):
        with open(f, encoding="utf-8") as fh:
            data = json.load(fh)
        countries.append({
            "code": data["country"],
            "name": data["country_name"],
            "total_universities": len(data["universities"]),
        })
    return countries
