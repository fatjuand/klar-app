"""Roadmap Engine — Provides step-by-step guidance for each visa type.

Loads steps from JSON data files and returns them organized
with dependencies and progress tracking support.
"""

import json
from pathlib import Path

DATA_DIR = Path(__file__).parent.parent / "data" / "countries" / "germany"


def get_roadmap_steps(visa_type: str = "chancenkarte") -> list[dict]:
    """Get all steps for a specific visa type.

    Args:
        visa_type: The visa type code (e.g., "chancenkarte").

    Returns:
        List of steps with their details, tips, and common mistakes.
    """
    steps_file = DATA_DIR / "steps.json"
    with open(steps_file, encoding="utf-8") as f:
        data = json.load(f)

    if data.get("visa_type") != visa_type:
        return []

    return data.get("steps", [])


def get_step_detail(visa_type: str, step_id: int) -> dict | None:
    """Get detailed information for a specific step.

    Args:
        visa_type: The visa type code.
        step_id: The step number.

    Returns:
        Step details or None if not found.
    """
    steps = get_roadmap_steps(visa_type)
    for step in steps:
        if step.get("id") == step_id:
            return step
    return None


def get_checklist_for_step(step_id: int) -> dict | None:
    """Get the checklist items for a specific step.

    Currently supports step 8 (embassy appointment) with the
    critical List A / List B separation.

    Args:
        step_id: The step number.

    Returns:
        Checklist data or None if no checklist exists for this step.
    """
    checklists_file = DATA_DIR / "checklists.json"
    with open(checklists_file, encoding="utf-8") as f:
        data = json.load(f)

    checklists = data.get("checklists", {})

    # Map step IDs to checklist keys
    step_checklist_map = {
        8: "step_8_embassy_appointment",
    }

    checklist_key = step_checklist_map.get(step_id)
    if checklist_key and checklist_key in checklists:
        return checklists[checklist_key]

    return None


def get_financial_plan(visa_type: str = "chancenkarte") -> dict:
    """Get the financial planning data for a visa type.

    Args:
        visa_type: The visa type code.

    Returns:
        Financial plan with items, timeline, and totals.
    """
    finance_file = DATA_DIR / "finance.json"
    with open(finance_file, encoding="utf-8") as f:
        data = json.load(f)

    return data
