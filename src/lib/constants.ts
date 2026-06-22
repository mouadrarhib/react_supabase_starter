export const APP_NAME = import.meta.env.VITE_APP_NAME ?? 'App'
export const APP_URL  = import.meta.env.VITE_APP_URL  ?? 'http://localhost:5173'

/** Centralised React Query cache keys — one per domain, add as you build */
export const QUERY_KEYS = {
  user: ['user'] as const,
} as const
