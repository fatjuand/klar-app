/**
 * Klar API Client
 * Handles all communication with the FastAPI backend.
 */

const API_BASE = '/api'

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

// Visa Selector
export async function getVisaQuestions() {
  return fetchApi<VisaQuestion[]>('/visa/questions')
}

export async function evaluateVisa(answers: VisaQuestionAnswer[]) {
  return fetchApi<VisaEvaluationResponse>('/visa/evaluate', {
    method: 'POST',
    body: JSON.stringify({
      country_target: 'DE',
      answers,
    }),
  })
}

// Roadmap
export async function getRoadmapSteps(visaType: string = 'chancenkarte') {
  return fetchApi<RoadmapResponse>(`/roadmap/steps/${visaType}`)
}

export async function getStepDetail(visaType: string, stepId: number) {
  return fetchApi<Step>(`/roadmap/steps/${visaType}/${stepId}`)
}

export async function getChecklist(stepId: number) {
  return fetchApi<Checklist>(`/roadmap/checklist/${stepId}`)
}

export async function getFinancePlan(visaType: string = 'chancenkarte') {
  return fetchApi<FinancePlan>(`/roadmap/finance/${visaType}`)
}

// FAQ
export async function getFaqs(category?: string, visaType?: string) {
  const params = new URLSearchParams()
  if (category) params.set('category', category)
  if (visaType) params.set('visa_type', visaType)
  const query = params.toString() ? `?${params.toString()}` : ''
  return fetchApi<FaqResponse>(`/faq/${query}`)
}

export async function searchFaqs(query: string) {
  return fetchApi<FaqSearchResponse>(`/faq/search?q=${encodeURIComponent(query)}`)
}

// Types
export interface VisaQuestion {
  id: string
  text: string
  description: string | null
  question_type: string
  options: { value: string | number | boolean; label: string }[] | null
  order: number
}

export interface VisaQuestionAnswer {
  question_id: string
  answer: string | number | boolean
}

export interface VisaRecommendation {
  visa_type: string
  visa_name: string
  score: number
  min_score_required: number
  is_eligible: boolean
  reasoning: string[]
  estimated_processing_weeks: number
  estimated_cost_eur: number
}

export interface VisaEvaluationResponse {
  primary: VisaRecommendation
  alternatives: VisaRecommendation[]
  total_points: number
  country_target: string
}

export interface Step {
  id: number
  title: string
  description: string
  estimated_days: number
  depends_on: number | number[] | null
  tips: string[]
  common_mistakes: string[]
  critical_warning?: string
}

export interface RoadmapResponse {
  visa_type: string
  total_steps: number
  steps: Step[]
}

export interface ChecklistItem {
  id: string
  title: string
  description: string
  is_critical: boolean
  warning: string
  validation_criteria: string[]
}

export interface Checklist {
  critical_warning: string
  list_a_appointment_portal: {
    title: string
    items: ChecklistItem[]
  }
  list_b_migration_dossier: {
    title: string
    items: ChecklistItem[]
  }
}

export interface FinanceItem {
  concept: string
  name: string
  amount_eur: number
  is_mandatory: boolean
  timing_advice: string
  tips: string[]
}

export interface FinancePlan {
  total_estimated_min: number
  total_estimated_max: number
  items: FinanceItem[]
  timeline: { month: string; action: string }[]
}

export interface Faq {
  id: string
  question: string
  answer: string
  category: string
  tips: string[]
  common_error: string
}

export interface FaqResponse {
  total: number
  faqs: Faq[]
}

export interface FaqSearchResponse {
  query: string
  total: number
  results: Faq[]
}
