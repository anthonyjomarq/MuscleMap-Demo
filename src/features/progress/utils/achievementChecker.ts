// Re-export domain logic — consumers can import from here or directly from @/domain/achievements
export type { AchievementStats } from '@/domain/achievements'
export { checkNewAchievements, getProgress } from '@/domain/achievements'
