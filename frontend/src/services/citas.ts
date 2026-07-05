'use client'

import { createClient } from '@/lib/supabase/client'

export interface CitaReport {
  id: string
  embajada: string
  message: string
  author: string
  created_at: string
}

/**
 * Load reports for a specific embassy from Supabase.
 */
export async function loadReports(embajada: string): Promise<CitaReport[]> {
  const supabase = createClient()
  if (!supabase) return []

  const { data, error } = await supabase
    .from('cita_reports')
    .select('id, embajada, message, author, created_at')
    .eq('embajada', embajada)
    .order('created_at', { ascending: false })
    .limit(30)

  if (error || !data) return []
  return data as CitaReport[]
}

/**
 * Submit a new report. Works for both authenticated and anonymous users.
 */
export async function submitReport(embajada: string, message: string): Promise<boolean> {
  const supabase = createClient()
  if (!supabase) return false

  const { data: { user } } = await supabase.auth.getUser()

  const { error } = await supabase
    .from('cita_reports')
    .insert({
      embajada,
      message,
      author: user?.email?.split('@')[0] || 'Anónimo',
      user_id: user?.id || null,
    })

  return !error
}
