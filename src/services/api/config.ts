export const API_CONFIG = {
  baseUrl: __DEV__ ? 'http://localhost:3000/api' : 'https://api.musclemap.app/api',
  timeout: 10000,
  retries: 3,
} as const

export const ENDPOINTS = {
  auth: {
    register: '/auth/register',
    login: '/auth/login',
    social: '/auth/social',
    refresh: '/auth/refresh',
    logout: '/auth/logout',
    deleteAccount: '/auth/account',
  },
  user: {
    profile: '/user/profile',
    subscription: '/user/subscription',
    verifySubscription: '/user/subscription/verify',
  },
  sync: {
    status: '/sync/status',
    push: '/sync/push',
    pull: '/sync/pull',
    full: '/sync/full',
  },
  exercises: {
    list: '/exercises',
    detail: (id: string) => `/exercises/${id}`,
  },
  templates: {
    featured: '/templates/featured',
  },
  programs: {
    list: '/programs',
  },
  media: {
    upload: '/media/upload',
    delete: (id: string) => `/media/${id}`,
  },
  analytics: {
    events: '/analytics/events',
  },
} as const
