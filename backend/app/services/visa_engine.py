"""Visa Engine — Evaluates user answers and recommends the best visa type.

This is the core logic of the Visa Selector (Feature #1).
Uses a point-based system for Chancenkarte and requirement matching
for other visa types.

Architecture note (for Juan David):
This is like the ZCL_ orchestrator in ABAP OO — pure business logic,
no database access, no external calls. Fully testable.
"""

from app.schemas.visa import (
    VisaEvaluationRequest,
    VisaEvaluationResponse,
    VisaQuestionAnswer,
    VisaRecommendation,
)


def _get_answer(answers: list[VisaQuestionAnswer], question_id: str) -> str | int | bool | None:
    """Extract answer value for a specific question."""
    for answer in answers:
        if answer.question_id == question_id:
            return answer.answer
    return None


def _calculate_chancenkarte_points(answers: list[VisaQuestionAnswer]) -> tuple[int, list[str]]:
    """Calculate points for Chancenkarte (Opportunity Card).

    Point system (min 6 required):
    - Recognized degree: +4 pts (or +3 for vocational qualification)
    - Work experience 2-5 years: +2 pts / 5+ years: +3 pts
    - German A1-A2: +1 pt / B1-B2: +2 pts / C1+: +3 pts
    - English B2+: +1 pt
    - Age <35: +2 pts / 35-40: +1 pt
    - Previous stay in Germany: +1 pt
    """
    points = 0
    reasoning = []

    # Degree
    degree = _get_answer(answers, "has_degree")
    if degree == "university_recognized":
        points += 4
        reasoning.append("+4 pts: Recognized university degree")
    elif degree == "university_unrecognized":
        points += 3
        reasoning.append("+3 pts: University degree (recognition pending)")
    elif degree == "vocational":
        points += 3
        reasoning.append("+3 pts: Vocational qualification")
    else:
        reasoning.append("+0 pts: No recognized qualification")

    # Work experience
    experience = _get_answer(answers, "years_experience")
    if experience is not None:
        exp_years = int(experience)
        if exp_years >= 5:
            points += 3
            reasoning.append(f"+3 pts: {exp_years} years of work experience")
        elif exp_years >= 2:
            points += 2
            reasoning.append(f"+2 pts: {exp_years} years of work experience")
        else:
            reasoning.append("+0 pts: Less than 2 years experience")

    # German language
    german_level = _get_answer(answers, "german_level")
    if german_level in ("C1", "C2"):
        points += 3
        reasoning.append(f"+3 pts: German level {german_level}")
    elif german_level in ("B1", "B2"):
        points += 2
        reasoning.append(f"+2 pts: German level {german_level}")
    elif german_level in ("A1", "A2"):
        points += 1
        reasoning.append(f"+1 pt: German level {german_level}")
    else:
        reasoning.append("+0 pts: No German language certificate")

    # English language
    english_level = _get_answer(answers, "english_level")
    if english_level in ("B2", "C1", "C2"):
        points += 1
        reasoning.append(f"+1 pt: English level {english_level}")

    # Age
    age = _get_answer(answers, "age")
    if age is not None:
        age_val = int(age)
        if age_val < 35:
            points += 2
            reasoning.append(f"+2 pts: Age {age_val} (under 35)")
        elif age_val <= 40:
            points += 1
            reasoning.append(f"+1 pt: Age {age_val} (35-40)")
        else:
            reasoning.append("+0 pts: Over 40")

    # Previous stay in Germany
    previous_stay = _get_answer(answers, "previous_stay_germany")
    if previous_stay is True:
        points += 1
        reasoning.append("+1 pt: Previous stay in Germany")

    return points, reasoning


def evaluate_visa(request: VisaEvaluationRequest) -> VisaEvaluationResponse:
    """Evaluate all visa types and return the best recommendation.

    Args:
        request: User answers from the visa questionnaire.

    Returns:
        Primary recommendation + alternatives ranked by fit.
    """
    recommendations: list[VisaRecommendation] = []

    # --- Chancenkarte (Opportunity Card) ---
    points, reasoning = _calculate_chancenkarte_points(request.answers)
    chancenkarte = VisaRecommendation(
        visa_type="chancenkarte",
        visa_name="Chancenkarte (Opportunity Card)",
        score=points,
        min_score_required=6,
        is_eligible=points >= 6,
        reasoning=reasoning,
        estimated_processing_weeks=12,
        estimated_cost_eur=14500,
    )
    recommendations.append(chancenkarte)

    # --- EU Blue Card ---
    has_job_offer = _get_answer(request.answers, "has_job_offer")
    degree = _get_answer(request.answers, "has_degree")
    blue_card_eligible = (
        has_job_offer is True
        and degree in ("university_recognized", "university_unrecognized")
    )
    blue_card = VisaRecommendation(
        visa_type="eu_blue_card",
        visa_name="EU Blue Card",
        score=10 if blue_card_eligible else 0,
        min_score_required=1,
        is_eligible=blue_card_eligible,
        reasoning=[
            "Requires: recognized degree + job offer with minimum salary",
            "Job offer: " + ("Yes" if has_job_offer else "No"),
            "Degree: " + str(degree or "None"),
        ],
        estimated_processing_weeks=8,
        estimated_cost_eur=12000,
    )
    recommendations.append(blue_card)

    # --- Work Visa (with job offer, no degree required) ---
    work_visa_eligible = has_job_offer is True
    work_visa = VisaRecommendation(
        visa_type="work_visa",
        visa_name="Work Visa (Employment Visa)",
        score=8 if work_visa_eligible else 0,
        min_score_required=1,
        is_eligible=work_visa_eligible,
        reasoning=[
            "Requires: job offer from German employer",
            "Job offer: " + ("Yes" if has_job_offer else "No"),
        ],
        estimated_processing_weeks=10,
        estimated_cost_eur=13000,
    )
    recommendations.append(work_visa)

    # --- Freelance Visa ---
    is_freelance = _get_answer(request.answers, "is_freelance")
    freelance_eligible = is_freelance is True
    freelance_visa = VisaRecommendation(
        visa_type="freelance_visa",
        visa_name="Freelance / Self-Employment Visa",
        score=7 if freelance_eligible else 0,
        min_score_required=1,
        is_eligible=freelance_eligible,
        reasoning=[
            "Requires: proof of clients/contracts in Germany + business plan",
            "Freelance interest: " + ("Yes" if is_freelance else "No"),
        ],
        estimated_processing_weeks=14,
        estimated_cost_eur=15000,
    )
    recommendations.append(freelance_visa)

    # Sort by score descending, eligible first
    recommendations.sort(key=lambda r: (r.is_eligible, r.score), reverse=True)

    primary = recommendations[0]
    alternatives = [r for r in recommendations[1:] if r.is_eligible]

    return VisaEvaluationResponse(
        primary=primary,
        alternatives=alternatives,
        total_points=primary.score,
        country_target=request.country_target,
    )
