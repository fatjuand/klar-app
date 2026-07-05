'use client'

import { createClient } from '@/lib/supabase/client'
import type { VisaEvaluationResponse } from '@/services/api'

export interface UserProgress {
  visa_result: VisaEvaluationResponse | null
  roadmap_completed: number[]
  checklist_checked: string[]
}

const DEFAULT_PROGRESS: UserProgress = {
  visa_result: null,
  roadmap_completed: [],
  checklist_checked: [],
}

/**
 * Load user progress from Supabase.
 * Returns null if user is not authenticated or Supabase is not configured.
 */
export async function loadProgress(): Promise<UserProgress | null> {
  const supabase = createClient()
  if (!supabase) return null

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data, error } = await supabase
    .from('user_progress')
    .select('visa_result, roadmap_completed, checklist_checked')
    .eq('user_id', user.id)
    .single()

  if (error || !data) return DEFAULT_PROGRESS

  return {
    visa_result: data.visa_result as VisaEvaluationResponse | null,
    roadmap_completed: data.roadmap_completed ?? [],
    checklist_checked: data.checklist_checked ?? [],
  }
}

/**
 * Save user progress to Supabase (upsert).
 * Silently fails if user is not authenticated.
 */
export async function saveProgress(progress: Partial<UserProgress>): Promise<void> {
  const supabase = createClient()
  if (!supabase) return

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return

  await supabase
    .from('user_progress')
    .upsert(
      {
        user_id: user.id,
        ...progress,
      },
      { onConflict: 'user_id' }
    )
}

/**
 * Save only the visa result.
 */
export async function saveVisaResult(result: VisaEvaluationResponse): Promise<void> {
  await saveProgress({ visa_result: result })
}

/**
 * Save roadmap completed steps.
 */
export async function saveRoadmapProgress(completed: number[]): Promise<void> {
  await saveProgress({ roadmap_completed: completed })
}

/**
 * Save checklist checked items.
 */
export async function saveChecklistProgress(checked: string[]): Promise<void> {
  await saveProgress({ checklist_checked: checked })
}
