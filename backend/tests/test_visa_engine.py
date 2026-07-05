"""Tests for the Visa Engine — core business logic.

Like ZCL_SD_STOCK_QUERY_TEST in ABAP: tests the orchestrator
with no database access, pure logic verification.
"""

from app.schemas.visa import VisaEvaluationRequest, VisaQuestionAnswer
from app.services.visa_engine import evaluate_visa


def _build_request(answers: list[tuple[str, str | int | bool]]) -> VisaEvaluationRequest:
    """Helper to build evaluation request from tuples."""
    return VisaEvaluationRequest(
        country_target="DE",
        answers=[VisaQuestionAnswer(question_id=q, answer=a) for q, a in answers],
    )


class TestChancenkarteEligibility:
    """Test Chancenkarte point calculation and eligibility."""

    def test_eligible_with_high_score(self):
        """User with degree + experience + German B1 + age <35 = eligible."""
        request = _build_request([
            ("has_degree", "university_recognized"),
            ("years_experience", "6"),
            ("german_level", "B1"),
            ("english_level", "B2"),
            ("age", "28"),
            ("has_job_offer", False),
            ("is_freelance", False),
            ("previous_stay_germany", False),
        ])

        result = evaluate_visa(request)

        assert result.primary.visa_type == "chancenkarte"
        assert result.primary.is_eligible is True
        assert result.primary.score >= 6
        # 4 (degree) + 3 (exp) + 2 (german) + 1 (english) + 2 (age) = 12
        assert result.primary.score == 12

    def test_not_eligible_low_score(self):
        """User without degree, no experience, no language = not eligible."""
        request = _build_request([
            ("has_degree", "none"),
            ("years_experience", "0"),
            ("german_level", "none"),
            ("english_level", "none"),
            ("age", "45"),
            ("has_job_offer", False),
            ("is_freelance", False),
            ("previous_stay_germany", False),
        ])

        result = evaluate_visa(request)

        chancenkarte = next(
            r for r in [result.primary] + result.alternatives
            if r.visa_type == "chancenkarte"
        )
        assert chancenkarte.is_eligible is False
        assert chancenkarte.score < 6

    def test_minimum_eligible_6_points(self):
        """User with exactly 6 points = eligible (minimum threshold)."""
        request = _build_request([
            ("has_degree", "vocational"),         # +3
            ("years_experience", "3"),            # +2
            ("german_level", "A1"),              # +1
            ("english_level", "none"),           # +0
            ("age", "45"),                       # +0
            ("has_job_offer", False),
            ("is_freelance", False),
            ("previous_stay_germany", False),
        ])

        result = evaluate_visa(request)

        chancenkarte = next(
            r for r in [result.primary] + result.alternatives
            if r.visa_type == "chancenkarte"
        )
        assert chancenkarte.score == 6
        assert chancenkarte.is_eligible is True


class TestEUBlueCard:
    """Test EU Blue Card eligibility."""

    def test_eligible_with_degree_and_job_offer(self):
        """User with recognized degree + job offer = Blue Card eligible."""
        request = _build_request([
            ("has_degree", "university_recognized"),
            ("years_experience", "6"),
            ("german_level", "B2"),
            ("english_level", "C1"),
            ("age", "28"),
            ("has_job_offer", True),
            ("is_freelance", False),
            ("previous_stay_germany", False),
        ])

        result = evaluate_visa(request)

        blue_card = next(
            r for r in [result.primary] + result.alternatives
            if r.visa_type == "eu_blue_card"
        )
        assert blue_card.is_eligible is True

    def test_not_eligible_without_job_offer(self):
        """User without job offer = Blue Card not eligible."""
        request = _build_request([
            ("has_degree", "university_recognized"),
            ("years_experience", "6"),
            ("german_level", "B2"),
            ("english_level", "C1"),
            ("age", "28"),
            ("has_job_offer", False),
            ("is_freelance", False),
            ("previous_stay_germany", False),
        ])

        result = evaluate_visa(request)

        # Blue Card should not be the primary (Chancenkarte wins)
        assert result.primary.visa_type == "chancenkarte"
        # Blue Card should NOT appear in alternatives (not eligible)
        blue_cards = [r for r in result.alternatives if r.visa_type == "eu_blue_card"]
        assert len(blue_cards) == 0


class TestJuanDavidCase:
    """Test based on Juan David's real situation.

    - ABAP developer (IT professional)
    - University degree (likely recognized)
    - 5+ years experience
    - German A1 (studying for 1 year)
    - English B2+
    - Age: around 30
    - No job offer yet
    - No freelance
    - No previous stay in Germany
    """

    def test_juan_david_gets_chancenkarte(self):
        """Juan David's profile should recommend Chancenkarte with high score."""
        request = _build_request([
            ("has_degree", "university_recognized"),
            ("years_experience", "6"),
            ("german_level", "A1"),
            ("english_level", "B2"),
            ("age", "28"),
            ("has_job_offer", False),
            ("is_freelance", False),
            ("previous_stay_germany", False),
        ])

        result = evaluate_visa(request)

        assert result.primary.visa_type == "chancenkarte"
        assert result.primary.is_eligible is True
        # 4 (degree) + 3 (exp) + 1 (german A1) + 1 (english B2) + 2 (age) = 11
        assert result.primary.score == 11
        assert result.total_points == 11
