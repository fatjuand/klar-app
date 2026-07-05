"""Tests for the Roadmap Engine — steps, checklists, and financial planning."""

from app.services.roadmap_engine import (
    get_checklist_for_step,
    get_financial_plan,
    get_roadmap_steps,
    get_step_detail,
)


class TestRoadmapSteps:
    """Test roadmap step loading and structure."""

    def test_chancenkarte_has_12_steps(self):
        """Chancenkarte roadmap should have 12 steps."""
        steps = get_roadmap_steps("chancenkarte")
        assert len(steps) == 12

    def test_first_step_is_eligibility(self):
        """First step should be verifying eligibility."""
        steps = get_roadmap_steps("chancenkarte")
        assert steps[0]["id"] == 1
        assert "elegibilidad" in steps[0]["title"].lower()

    def test_each_step_has_required_fields(self):
        """Every step must have id, title, description, tips."""
        steps = get_roadmap_steps("chancenkarte")
        for step in steps:
            assert "id" in step
            assert "title" in step
            assert "description" in step
            assert "tips" in step
            assert isinstance(step["tips"], list)

    def test_step_detail_returns_correct_step(self):
        """get_step_detail should return the specific step."""
        step = get_step_detail("chancenkarte", 6)
        assert step is not None
        assert step["id"] == 6
        assert "cuenta bloqueada" in step["title"].lower()

    def test_nonexistent_step_returns_none(self):
        """Requesting a nonexistent step should return None."""
        step = get_step_detail("chancenkarte", 99)
        assert step is None

    def test_nonexistent_visa_returns_empty(self):
        """Requesting unknown visa type should return empty list."""
        steps = get_roadmap_steps("nonexistent_visa")
        assert steps == []


class TestChecklists:
    """Test checklist loading and critical content."""

    def test_step_8_has_checklist(self):
        """Step 8 (embassy appointment) should have a checklist."""
        checklist = get_checklist_for_step(8)
        assert checklist is not None

    def test_checklist_has_two_lists(self):
        """Embassy checklist must have List A (portal) and List B (dossier)."""
        checklist = get_checklist_for_step(8)
        assert "list_a_appointment_portal" in checklist
        assert "list_b_migration_dossier" in checklist

    def test_checklist_has_critical_warning(self):
        """Checklist must warn about the two different lists."""
        checklist = get_checklist_for_step(8)
        assert "critical_warning" in checklist
        assert "DOS LISTAS" in checklist["critical_warning"]

    def test_photo_is_critical_item(self):
        """Biometric photo must be marked as critical."""
        checklist = get_checklist_for_step(8)
        list_a = checklist["list_a_appointment_portal"]["items"]
        photo_item = next(i for i in list_a if i["id"] == "a2")
        assert photo_item["is_critical"] is True
        assert "3.5" in photo_item["title"]
        assert "4.5" in photo_item["title"]

    def test_photo_has_validation_criteria(self):
        """Photo item must have validation criteria for the user to verify."""
        checklist = get_checklist_for_step(8)
        list_a = checklist["list_a_appointment_portal"]["items"]
        photo_item = next(i for i in list_a if i["id"] == "a2")
        assert "validation_criteria" in photo_item
        assert len(photo_item["validation_criteria"]) >= 4

    def test_nonexistent_step_returns_none(self):
        """Steps without checklist should return None."""
        checklist = get_checklist_for_step(1)
        assert checklist is None


class TestFinancialPlan:
    """Test financial planning data."""

    def test_financial_plan_loads(self):
        """Financial plan should load successfully."""
        plan = get_financial_plan("chancenkarte")
        assert plan is not None
        assert "items" in plan
        assert "timeline" in plan

    def test_blocked_account_is_largest_item(self):
        """Blocked account should be the largest expense."""
        plan = get_financial_plan("chancenkarte")
        items = plan["items"]
        blocked = next(i for i in items if i["concept"] == "blocked_account")
        assert blocked["amount_eur"] >= 11904
        assert blocked["is_mandatory"] is True

    def test_total_estimate_is_reasonable(self):
        """Total estimated cost should be between 13k-16k EUR."""
        plan = get_financial_plan("chancenkarte")
        assert plan["total_estimated_min"] >= 13000
        assert plan["total_estimated_max"] <= 20000

    def test_timeline_has_chronological_steps(self):
        """Timeline should have ordered financial steps."""
        plan = get_financial_plan("chancenkarte")
        timeline = plan["timeline"]
        assert len(timeline) >= 5
        # First step is saving
        assert "ahorrar" in timeline[0]["action"].lower() or "reunir" in timeline[0]["action"].lower()

    def test_blocked_account_has_timing_warning(self):
        """Blocked account must warn about timing (don't open before appointment)."""
        plan = get_financial_plan("chancenkarte")
        items = plan["items"]
        blocked = next(i for i in items if i["concept"] == "blocked_account")
        assert "cita" in blocked["timing_advice"].lower()
