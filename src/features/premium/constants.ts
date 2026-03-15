export type PremiumFeature =
  | 'cloudSync'
  | 'unlimitedHistory'
  | 'unlimitedCustomExercises'
  | 'dataExport'
  | 'advancedAnalytics'
  | 'progressPhotoTimeline'

export const FREE_LIMITS = {
  customExercises: 5,
  historyWeeks: 6,
  exerciseHistoryCount: 5,
} as const

export const PRODUCT_IDS = {
  PREMIUM_MONTHLY: 'com.musclemap.premium.monthly',
  PREMIUM_YEARLY: 'com.musclemap.premium.yearly',
} as const
