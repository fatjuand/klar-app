/**
 * Static fallback data — used when the backend (Railway) is unavailable.
 * This ensures the app is always usable, even during cold starts or outages.
 */

import roadmapData from './roadmap.json'
import checklistData from './checklist.json'
import financeData from './finance.json'
import faqData from './faq.json'
import visaQuestionsData from './visa-questions.json'

import type {
  RoadmapResponse,
  Checklist,
  FinancePlan,
  FaqResponse,
  FaqSearchResponse,
  VisaQuestion,
} from '@/services/api'

export const fallbackRoadmap: RoadmapResponse = roadmapData as RoadmapResponse

export const fallbackChecklist: Checklist = checklistData as Checklist

export const fallbackFinance: FinancePlan = financeData as FinancePlan

export const fallbackFaqs: FaqResponse = faqData as FaqResponse

export const fallbackVisaQuestions: VisaQuestion[] = visaQuestionsData as VisaQuestion[]

export function fallbackSearchFaqs(query: string): FaqSearchResponse {
  const q = query.toLowerCase()
  const results = faqData.faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(q) ||
      faq.answer.toLowerCase().includes(q)
  )
  return {
    query,
    total: results.length,
    results: results as FaqSearchResponse['results'],
  }
}
