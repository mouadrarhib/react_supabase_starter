/**
 * Single source of truth for all route paths.
 *
 * Usage:
 *   import { PATHS } from '@/routes/paths'
 *   navigate(PATHS.home)
 *   <Link to={PATHS.detail(id)}>...</Link>
 *
 * Never hardcode path strings in components or hooks.
 */
export const PATHS = {
  // Auth
  login:    '/login',
  signup:   '/signup',

  // App — add a route here and to Sidebar's NAV_ITEMS as you build pages.
  home:     '/',
  settings: '/settings',

  // Example dynamic route — copy this pattern for entity detail pages.
  detail: (id: string) => `/items/${id}`,
} as const
