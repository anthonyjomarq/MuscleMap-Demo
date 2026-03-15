// Re-export domain logic — consumers can import from here or directly from @/domain/streak
export type { WorkoutDayData, WeekTier, WeeklyStreakInfo } from '@/domain/streak'
export { getWeekTier, getConsecutiveSuccessfulWeeks, getWeeklyStreakInfo, getWorkoutDaysMap, getCalendarDates } from '@/domain/streak'
