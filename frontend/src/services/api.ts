/**
 * Klar API Client
 * Handles all communication with the FastAPI backend.
 * Falls back to static bundled data when the backend is unavailable.
 */

import {
  fallbackRoadmap,
  fallbackChecklist,
  fallbackFinance,
  fallbackFaqs,
  fallbackVisaQuestions,
  fallbackSearchFaqs,
} from '@/data/fallback'

/**
 * API routing strategy:
 * - In production (Vercel): calls Railway backend directly from browser (CORS enabled)
 * - In development: uses /api proxy rewrite → localhost:8000
 * - If backend is down: falls back to bundled static data instantly
 *
 * NEXT_PUBLIC_API_URL must be set in Vercel env vars to the Railway URL.
 * e.g. https://klar-app-production-f43c.up.railway.app
 *
 * Set NEXT_PUBLIC_OFFLINE_MODE=true to skip all API calls and use bundled data.
 */
const RAILWAY_URL = process.env.NEXT_PUBLIC_API_URL || ''
const IS_PRODUCTION = RAILWAY_URL.includes('railway.app') || RAILWAY_URL.includes('https://')
// Always use offline mode when Railway URL is the backend (it's dead) or when explicitly set
const OFFLINE_MODE = process.env.NEXT_PUBLIC_OFFLINE_MODE === 'true' || RAILWAY_URL.includes('railway.app') || RAILWAY_URL === ''

// In production: call backend directly. In dev: use the proxy rewrite.
const API_BASE = IS_PRODUCTION ? `${RAILWAY_URL}/api` : '/api'

/** Timeout in ms — short enough to fail fast */
const API_TIMEOUT = 4000

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), API_TIMEOUT)

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
      ...options,
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }

    return response.json()
  } finally {
    clearTimeout(timeout)
  }
}

/**
 * Fetch with retry — single retry after 2s for cold start recovery.
 * Uses AbortController for reliable timeout (works client-side).
 */
async function fetchWithRetry<T>(endpoint: string, options?: RequestInit): Promise<T> {
  try {
    return await fetchApi<T>(endpoint, options)
  } catch (error) {
    // If it was a timeout (AbortError), don't retry — backend is probably dead
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error
    }
    // For other errors (network, 5xx), retry once after 2s
    await new Promise(resolve => setTimeout(resolve, 2000))
    return await fetchApi<T>(endpoint, options)
  }
}

/**
 * Fetch with fallback — tries backend, falls back to static data on failure.
 * In offline mode, skips API call entirely for instant loading.
 */
async function fetchWithFallback<T>(
  endpoint: string,
  fallbackData: T,
  options?: RequestInit
): Promise<T> {
  if (OFFLINE_MODE) {
    return fallbackData
  }
  try {
    return await fetchWithRetry<T>(endpoint, options)
  } catch {
    console.warn(`[Klar] Backend unavailable for ${endpoint} — using offline data`)
    return fallbackData
  }
}

// Visa Selector
export async function getVisaQuestions() {
  return fetchWithFallback<VisaQuestion[]>('/visa/questions', fallbackVisaQuestions)
}

export async function evaluateVisa(answers: VisaQuestionAnswer[]) {
  try {
    return await fetchWithRetry<VisaEvaluationResponse>('/visa/evaluate', {
      method: 'POST',
      body: JSON.stringify({
        country_target: 'DE',
        answers,
      }),
    })
  } catch {
    return calculateVisaLocally(answers)
  }
}

// Roadmap
export async function getRoadmapSteps(visaType: string = 'chancenkarte') {
  return fetchWithFallback<RoadmapResponse>(`/roadmap/steps/${visaType}`, fallbackRoadmap)
}

export async function getStepDetail(visaType: string, stepId: number) {
  const roadmap = await getRoadmapSteps(visaType)
  const step = roadmap.steps.find(s => s.id === stepId)
  if (!step) throw new Error(`Step ${stepId} not found`)
  return step
}

export async function getChecklist(stepId: number) {
  return fetchWithFallback<Checklist>(`/roadmap/checklist/${stepId}`, fallbackChecklist)
}

export async function getFinancePlan(visaType: string = 'chancenkarte') {
  return fetchWithFallback<FinancePlan>(`/roadmap/finance/${visaType}`, fallbackFinance)
}

// FAQ
export async function getFaqs(category?: string, visaType?: string) {
  const params = new URLSearchParams()
  if (category) params.set('category', category)
  if (visaType) params.set('visa_type', visaType)
  const query = params.toString() ? `?${params.toString()}` : ''

  let fallback = fallbackFaqs
  if (category) {
    const filtered = fallbackFaqs.faqs.filter(f => f.category === category)
    fallback = { total: filtered.length, faqs: filtered }
  }

  return fetchWithFallback<FaqResponse>(`/faq/${query}`, fallback)
}

export async function searchFaqs(query: string) {
  return fetchWithFallback<FaqSearchResponse>(
    `/faq/search?q=${encodeURIComponent(query)}`,
    fallbackSearchFaqs(query)
  )
}

// --- Local visa evaluation fallback ---
function calculateVisaLocally(answers: VisaQuestionAnswer[]): VisaEvaluationResponse {
  const getAnswer = (id: string) => answers.find(a => a.question_id === id)?.answer

  let points = 0
  const reasoning: string[] = []

  // Degree
  const degree = getAnswer('has_degree')
  if (degree === 'university_recognized') { points += 4; reasoning.push('+4 pts: Título universitario reconocido') }
  else if (degree === 'university_unrecognized') { points += 3; reasoning.push('+3 pts: Título universitario (pendiente reconocimiento)') }
  else if (degree === 'vocational') { points += 3; reasoning.push('+3 pts: Formación técnica/tecnológica') }
  else { reasoning.push('+0 pts: Sin título reconocido') }

  // Experience
  const exp = getAnswer('years_experience')
  if (exp !== undefined) {
    const years = Number(exp)
    if (years >= 5) { points += 3; reasoning.push(`+3 pts: ${years} años de experiencia`) }
    else if (years >= 2) { points += 2; reasoning.push(`+2 pts: ${years} años de experiencia`) }
    else { reasoning.push('+0 pts: Menos de 2 años de experiencia') }
  }

  // German
  const german = getAnswer('german_level')
  if (german === 'C1' || german === 'C2') { points += 3; reasoning.push(`+3 pts: Alemán ${german}`) }
  else if (german === 'B1' || german === 'B2') { points += 2; reasoning.push(`+2 pts: Alemán ${german}`) }
  else if (german === 'A1' || german === 'A2') { points += 1; reasoning.push(`+1 pt: Alemán ${german}`) }
  else { reasoning.push('+0 pts: Sin certificado de alemán') }

  // English
  const english = getAnswer('english_level')
  if (english === 'B2' || english === 'C1' || english === 'C2') { points += 1; reasoning.push(`+1 pt: Inglés ${english}`) }

  // Age
  const age = getAnswer('age')
  if (age !== undefined) {
    const ageVal = Number(age)
    if (ageVal < 35) { points += 2; reasoning.push(`+2 pts: Edad ${ageVal} (menor de 35)`) }
    else if (ageVal <= 40) { points += 1; reasoning.push(`+1 pt: Edad ${ageVal} (35-40)`) }
    else { reasoning.push('+0 pts: Mayor de 40') }
  }

  // Previous stay
  const prevStay = getAnswer('previous_stay_germany')
  if (prevStay === true) { points += 1; reasoning.push('+1 pt: Estancia previa en Alemania') }

  const isEligible = points >= 6

  return {
    primary: {
      visa_type: 'chancenkarte',
      visa_name: 'Chancenkarte (Tarjeta de Oportunidad)',
      score: points,
      min_score_required: 6,
      is_eligible: isEligible,
      reasoning,
      estimated_processing_weeks: 12,
      estimated_cost_eur: 9000,
    },
    alternatives: [],
    total_points: points,
    country_target: 'DE',
  }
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

export interface ArrivalStep {
  order: number
  task: string
  deadline: string
  what: string
  requires?: string[]
  unlocks?: string[]
  options?: Record<string, string | string[]>
  tip: string
}

export interface NationalityGuide {
  country: string
  specific_notes: string[]
  social_security: string
  tax_implications: string
}

export interface ArrivalGuide {
  intro: string
  universal_steps: ArrivalStep[]
  by_nationality: NationalityGuide[]
}

export interface BlockedAccountProvider {
  name: string
  description: string
  url: string
  fee: string
}

export interface BlockedAccountCountryGuide {
  country: string
  transfer_method: string
  steps: string[]
  warnings: string[]
  tip: string
}

export interface BlockedAccountGuide {
  intro: string
  providers: BlockedAccountProvider[]
  by_country: BlockedAccountCountryGuide[]
}

export interface AppointmentPortal {
  country: string
  platform: string
  steps: string[]
  tip: string
}

export interface AppointmentGuide {
  intro: string
  portals: AppointmentPortal[]
}

export interface SubItem {
  id: string
  label: string
  critical: boolean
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
  sub_items?: SubItem[]
  appointment_guide?: AppointmentGuide
  blocked_account_guide?: BlockedAccountGuide
  arrival_guide?: ArrivalGuide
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
