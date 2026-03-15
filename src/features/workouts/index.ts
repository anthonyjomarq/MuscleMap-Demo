// Public API for the workouts feature

// Components
export { WeeklySummary } from './components/WeeklySummary'
export { WorkoutLogger } from './components/WorkoutLogger'
export { WorkoutCalendar } from './components/WorkoutCalendar'
export { StreakCounter } from './components/StreakCounter'
export { CalendarLegend } from './components/CalendarLegend'
export { WorkoutDayModal } from './components/WorkoutDayModal'
export { SubstitutionPicker } from './components/SubstitutionPicker'
export { TemplateDetail } from './components/templates/TemplateDetail'

// Utils (re-exported from domain)
export { getHeatLevel, calculateMuscleVolumes, calculateBalanceScore, getWeeklySessionCount, getWeeklySets } from './utils/calculations'
export { calculateRank } from './utils/calculations'
export { RANKS, getStreakMultiplier, calculateXP, getRankFromXP, getXPProgress, getNextRank } from './utils/xpSystem'
export { getExerciseHistory } from './utils/exerciseHistory'
export type { WorkoutDayData, WeekTier, WeeklyStreakInfo } from './utils/streakCalculations'
export { getWeekTier, getConsecutiveSuccessfulWeeks, getWeeklyStreakInfo, getWorkoutDaysMap, getCalendarDates } from './utils/streakCalculations'
