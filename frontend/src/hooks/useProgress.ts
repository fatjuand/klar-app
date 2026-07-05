'use client'

import { useEffect, useCallback, useRef } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useLocalStorage, useLocalStorageSet } from '@/hooks/useLocalStorage'
import { loadProgress, saveRoadmapProgress, saveChecklistProgress, saveVisaResult } from '@/services/progress'
import type { VisaEvaluationResponse } from '@/services/api'

/**
 * Hook that syncs progress between localStorage and Supabase.
 * - Always reads/writes localStorage (instant, offline-capable)
 * - When user is logged in, also syncs to Supabase (cloud backup)
 * - On login, merges cloud data with local data (local wins if newer)
 */
export function useVisaProgress() {
  const { user } = useAuth()
  const [result, setResult] = useLocalStorage<VisaEvaluationResponse | null>('klar_visa_result', null)
  const synced = useRef(false)

  // Sync from cloud on login
  useEffect(() => {
    if (!user || synced.current) return
    synced.current = true

    loadProgress().then((cloud) => {
      if (cloud?.visa_result && !result) {
        setResult(cloud.visa_result)
      }
    })
  }, [user])

  const saveResult = useCallback((newResult: VisaEvaluationResponse) => {
    setResult(newResult)
    if (user) {
      saveVisaResult(newResult)
    }
  }, [user, setResult])

  return { result, saveResult }
}

export function useRoadmapProgress() {
  const { user } = useAuth()
  const [completedSteps, updateCompletedSteps] = useLocalStorageSet<number>('klar_roadmap_completed')
  const synced = useRef(false)

  // Sync from cloud on login
  useEffect(() => {
    if (!user || synced.current) return
    synced.current = true

    loadProgress().then((cloud) => {
      if (cloud && cloud.roadmap_completed.length > 0 && completedSteps.size === 0) {
        updateCompletedSteps(() => new Set(cloud.roadmap_completed))
      }
    })
  }, [user])

  const toggleStep = useCallback((stepId: number) => {
    updateCompletedSteps((prev) => {
      const next = new Set(prev)
      if (next.has(stepId)) {
        next.delete(stepId)
      } else {
        next.add(stepId)
      }
      // Sync to cloud
      if (user) {
        saveRoadmapProgress(Array.from(next))
      }
      return next
    })
  }, [user, updateCompletedSteps])

  return { completedSteps, toggleStep }
}

export function useChecklistProgress() {
  const { user } = useAuth()
  const [checkedItems, updateCheckedItems] = useLocalStorageSet<string>('klar_checklist_checked')
  const synced = useRef(false)

  // Sync from cloud on login
  useEffect(() => {
    if (!user || synced.current) return
    synced.current = true

    loadProgress().then((cloud) => {
      if (cloud && cloud.checklist_checked.length > 0 && checkedItems.size === 0) {
        updateCheckedItems(() => new Set(cloud.checklist_checked))
      }
    })
  }, [user])

  const toggleItem = useCallback((itemId: string) => {
    updateCheckedItems((prev) => {
      const next = new Set(prev)
      if (next.has(itemId)) {
        next.delete(itemId)
      } else {
        next.add(itemId)
      }
      // Sync to cloud
      if (user) {
        saveChecklistProgress(Array.from(next))
      }
      return next
    })
  }, [user, updateCheckedItems])

  return { checkedItems, toggleItem }
}
