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
 * Submit a new report. Requires Supabase to be configured and table to exist.
 */
export async function submitReport(embajada: string, message: string): Promise<boolean> {
  const supabase = createClient()
  if (!supabase) {
    console.error('Supabase client not available')
    return false
  }

  try {
    const { data: { user } } = await supabase.auth.getUser()

    const { error } = await supabase
      .from('cita_reports')
      .insert({
        embajada,
        message,
        author: user?.email?.split('@')[0] || 'Anónimo',
        user_id: user?.id || null,
      })

    if (error) {
      console.error('Error submitting report:', error.message)
      return false
    }
    return true
  } catch (err) {
    console.error('Unexpected error submitting report:', err)
    return false
  }
}
