const PLACEHOLDER_SUPABASE_URL = 'https://your-project.supabase.co'
const PLACEHOLDER_SUPABASE_ANON_KEY = 'your-anon-key'

export function isSupabaseConfigured() {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

  return Boolean(
    supabaseUrl &&
      supabaseAnonKey &&
      supabaseUrl !== PLACEHOLDER_SUPABASE_URL &&
      supabaseAnonKey !== PLACEHOLDER_SUPABASE_ANON_KEY
  )
}

export const SAMPLE_VIDEO_URL = '/sample-preview.mp4'

export const SAMPLE_VIDEO_POSTER = '/sample-preview.jpg'
