"""Timeline router — personalized countdown and alerts based on appointment date."""

from datetime import date

from fastapi import APIRouter, Query

from app.services.timeline_engine import generate_timeline

router = APIRouter()


@router.get("/")
async def get_timeline(
    appointment_date: str = Query(
        ...,
        description="Embassy appointment date in ISO format (YYYY-MM-DD)",
        examples=["2026-09-15"],
    ),
) -> dict:
    """Generate personalized timeline with milestones and alerts."""
    parsed_date = date.fromisoformat(appointment_date)
    return generate_timeline(parsed_date)
