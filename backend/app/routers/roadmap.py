"""Roadmap router — step-by-step guidance for each visa type."""

from fastapi import APIRouter, HTTPException

from app.services.roadmap_engine import (
    get_checklist_for_step,
    get_financial_plan,
    get_roadmap_steps,
    get_step_detail,
)

router = APIRouter()


@router.get("/steps/{visa_type}")
async def get_steps(visa_type: str = "chancenkarte") -> dict:
    """Get all steps for a visa type roadmap."""
    steps = get_roadmap_steps(visa_type)
    if not steps:
        raise HTTPException(status_code=404, detail=f"No roadmap found for visa type: {visa_type}")
    return {
        "visa_type": visa_type,
        "total_steps": len(steps),
        "steps": steps,
    }


@router.get("/steps/{visa_type}/{step_id}")
async def get_step(visa_type: str, step_id: int) -> dict:
    """Get detailed information for a specific step."""
    step = get_step_detail(visa_type, step_id)
    if not step:
        raise HTTPException(status_code=404, detail=f"Step {step_id} not found")
    return step


@router.get("/checklist/{step_id}")
async def get_checklist(step_id: int) -> dict:
    """Get checklist items for a specific step."""
    checklist = get_checklist_for_step(step_id)
    if not checklist:
        raise HTTPException(
            status_code=404,
            detail=f"No checklist available for step {step_id}",
        )
    return checklist


@router.get("/finance/{visa_type}")
async def get_finance(visa_type: str = "chancenkarte") -> dict:
    """Get financial plan for a visa type."""
    plan = get_financial_plan(visa_type)
    return plan
