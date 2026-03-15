// Public API for the progress feature

// Components
export { AnatomyMuscleMap } from './components/anatomy/AnatomyMuscleMap'
export { MuscleInfoSheet } from './components/anatomy/MuscleInfoSheet'
export { MuscleBreakdown } from './components/MuscleBreakdown'
export { XPProgressBar } from './components/XPProgressBar'
export { TrainingInsights } from './components/TrainingInsights'
export { WeeklyVolumeChart } from './components/charts/WeeklyVolumeChart'
export { VolumeOverTimeChart } from './components/charts/VolumeOverTimeChart'
export { MuscleDistributionChart } from './components/charts/MuscleDistributionChart'
export { AchievementToast } from './components/achievements/AchievementToast'
export { AchievementBadge } from './components/achievements/AchievementBadge'

// Hooks
export { useStats } from './hooks/useStats'
export { useMuscleIntensity } from './hooks/useMuscleIntensity'
export { useMuscleRecoveryMap } from './hooks/useMuscleRecoveryMap'
export { useAnalytics } from './hooks/useAnalytics'
export { useAchievementChecker } from './hooks/useAchievementChecker'

// Utils (re-exported from domain)
export type { AchievementStats } from './utils/achievementChecker'
export { checkNewAchievements, getProgress } from './utils/achievementChecker'
export type { IntensityColors } from './utils/intensity'
export { INTENSITY_GRADIENT, getIntensityColor } from './utils/intensity'
export type { MuscleState, MuscleTarget, MuscleRecoveryInfo } from './utils/muscleVolume'
export { MUSCLE_RECOVERY_HOURS, MUSCLE_WEEKLY_TARGETS, calculateEffectiveVolume, getLastTrainedDate, getMuscleState, getMuscleRecoveryInfo } from './utils/muscleVolume'
export { getAnatomyMuscleIds, getSVGIdsForMuscle, getAllSVGIdsForMuscle } from './utils/muscleMappings'
