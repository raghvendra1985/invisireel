import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase'
import { isSupabaseConfigured } from '../lib/config'
import { SessionContext } from './session-context'
import {
  DEMO_USER,
  endDemoSession,
  hasDemoSession,
  startDemoSession,
} from '../lib/demoStore'

export function SessionProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const authAvailable = isSupabaseConfigured()

  useEffect(() => {
    if (!authAvailable) {
      if (hasDemoSession()) {
        setUser(DEMO_USER)
      }
      setLoading(false)
      return undefined
    }

    supabase.auth
      .getSession()
      .then(({ data: { session } }) => {
        setUser(session?.user ?? null)
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [authAvailable])

  const value = useMemo(
    () => ({
      user,
      loading,
      authAvailable,
      isDemo: Boolean(user?.isDemo),
      startDemo() {
        startDemoSession()
        setUser(DEMO_USER)
      },
      async logout() {
        if (user?.isDemo || !authAvailable) {
          endDemoSession()
          setUser(null)
          return
        }
        await supabase.auth.signOut()
      },
    }),
    [authAvailable, loading, user]
  )

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}
