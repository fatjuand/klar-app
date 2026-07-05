"""Visa Selector schemas — request/response validation."""

from pydantic import BaseModel


class VisaQuestionAnswer(BaseModel):
    """A single answer to a visa questionnaire question."""

    question_id: str
    answer: str | int | bool


class VisaEvaluationRequest(BaseModel):
    """Request body for visa evaluation."""

    country_target: str = "DE"  # ISO country code (Germany default)
    answers: list[VisaQuestionAnswer]


class VisaRecommendation(BaseModel):
    """A single visa recommendation with score and reasoning."""

    visa_type: str
    visa_name: str
    score: int
    min_score_required: int
    is_eligible: bool
    reasoning: list[str]
    estimated_processing_weeks: int
    estimated_cost_eur: int


class VisaEvaluationResponse(BaseModel):
    """Response with primary recommendation and alternatives."""

    primary: VisaRecommendation
    alternatives: list[VisaRecommendation]
    total_points: int
    country_target: str


class VisaQuestion(BaseModel):
    """A question for the visa selector questionnaire."""

    id: str
    text: str
    description: str | None = None
    question_type: str  # single_choice, number, yes_no
    options: list[dict] | None = None
    order: int
