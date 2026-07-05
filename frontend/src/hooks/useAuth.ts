'use client'

import { useEffect, useState, useCallback, useMemo } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { User, AuthError } from '@supabase/supabase-js'

interface AuthState {
  user: User | null
  loading: boolean
  error: AuthError | null
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
    error: null,
  })

  const supabase = useMemo(() => createClient(), [])

  useEffect(() => {
    if (!supabase) {
      // Supabase not configured — skip auth entirely
      setState({ user: null, loading: false, error: null })
      return
    }

    // Get initial session
    supabase.auth.getUser().then(({ data: { user } }) => {
      setState({ user, loading: false, error: null })
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setState({ user: session?.user ?? null, loading: false, error: null })
      }
    )

    return () => subscription.unsubscribe()
  }, [supabase])

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    if (!supabase) return { error: { message: 'Auth not configured' } as AuthError }
    setState(prev => ({ ...prev, loading: true, error: null }))
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setState(prev => ({ ...prev, loading: false, error }))
    }
    return { error }
  }, [supabase])

  const signUpWithEmail = useCallback(async (email: string, password: string) => {
    if (!supabase) return { error: { message: 'Auth not configured' } as AuthError }
    setState(prev => ({ ...prev, loading: true, error: null }))
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) {
      setState(prev => ({ ...prev, loading: false, error }))
    }
    return { error }
  }, [supabase])

  const signInWithGoogle = useCallback(async () => {
    if (!supabase) return { error: { message: 'Auth not configured' } as AuthError }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    return { error }
  }, [supabase])

  const signOut = useCallback(async () => {
    if (!supabase) return
    await supabase.auth.signOut()
    setState({ user: null, loading: false, error: null })
  }, [supabase])

  return {
    user: state.user,
    loading: state.loading,
    error: state.error,
    isConfigured: !!supabase,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    signOut,
  }
}
