import { WorkoutSession, WorkoutSessionWithSets, Exercise, MuscleGroup } from '@/types'
import { getWeekStart, parseLocalDate } from '@/lib/dates'
import { colors } from '@/constants/theme'

export interface WeeklyComparison {
  currentWeekVolume: number
  previousWeekVolume: number
  /** null when there is no previous-week data to compare against */
  volumeChangePercent: number | null
  currentWeekWorkouts: number
  previousWeekWorkouts: number
  /** Always computed as current - previous (no guard for previous === 0) */
  workoutChange: number
}

export interface WeeklyTotal {
  weekStart: string
  weekLabel: string
  totalSets: number
  volumeLoad: number
}

export interface MuscleGroupData {
  group: 'push' | 'pull' | 'legs' | 'core'
  sets: number
  percentage: number
  color: string
}

const MUSCLE_CATEGORIES = {
  push: ['chest', 'frontDelts', 'sideDelts', 'triceps'] as MuscleGroup[],
  pull: ['lats', 'rhomboids', 'traps', 'rearDelts', 'biceps', 'forearms'] as MuscleGroup[],
  legs: ['quads', 'hamstrings', 'glutes', 'calves'] as MuscleGroup[],
  core: ['abs', 'obliques', 'lowerBack'] as MuscleGroup[],
}

const GROUP_COLORS = {
  push: colors.split.push,
  pull: colors.split.pull,
  legs: colors.split.legs,
  core: colors.split.core,
}

export function getWeeklyTotals(sessions: WorkoutSessionWithSets[], weekCount: number): WeeklyTotal[] {
  const weeks: WeeklyTotal[] = []
  const today = new Date()

  for (let i = weekCount - 1; i >= 0; i--) {
    const weekDate = new Date(today)
    weekDate.setDate(weekDate.getDate() - i * 7)
    const weekStart = getWeekStart(weekDate)

    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekEnd.getDate() + 7)

    const weekSessions = sessions.filter((s) => {
      const sessionDate = parseLocalDate(s.date)
      return sessionDate >= weekStart && sessionDate < weekEnd
    })

    const totalSets = weekSessions.reduce((sum, s) => sum + s.sets.length, 0)
    const volumeLoad = weekSessions.reduce((sum, s) =>
      sum + s.sets.reduce((setSum, set) => setSum + set.weight * set.reps, 0), 0
    )

    const weekLabel = weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

    weeks.push({
      weekStart: weekStart.toISOString(),
      weekLabel,
      totalSets,
      volumeLoad,
    })
  }

  return weeks
}

export function getMuscleGroupDistribution(
  sessions: WorkoutSessionWithSets[],
  exercises: Exercise[]
): MuscleGroupData[] {
  const exerciseMap = new Map(exercises.map((e) => [e.id, e]))
  const groupSets: Record<string, number> = {
    push: 0,
    pull: 0,
    legs: 0,
    core: 0,
  }

  for (const session of sessions) {
    for (const set of session.sets) {
      const exercise = exerciseMap.get(set.exerciseId)
      if (!exercise) continue

      // Accumulate weighted muscle contributions per category for this exercise.
      // Primary muscles contribute 1.0, secondary muscles contribute 0.4 —
      // consistent with effective-volume weighting used throughout analytics.
      const contrib: Record<string, number> = { push: 0, pull: 0, legs: 0, core: 0 }
      for (const [groupName, muscles] of Object.entries(MUSCLE_CATEGORIES)) {
        for (const m of exercise.primaryMuscles) {
          if (muscles.includes(m)) contrib[groupName] += 1.0
        }
        for (const m of exercise.secondaryMuscles) {
          if (muscles.includes(m)) contrib[groupName] += 0.4
        }
      }

      // Assign the set to whichever category has the highest weighted contribution.
      // Each set is counted exactly once so percentages always sum to ~100%.
      const dominant = Object.entries(contrib).reduce<[string, number]>(
        (best, curr) => (curr[1] > best[1] ? curr : best),
        ['', 0]
      )
      if (dominant[1] > 0) {
        groupSets[dominant[0]]++
      }
    }
  }

  const totalSets = Object.values(groupSets).reduce((sum, count) => sum + count, 0)

  return Object.entries(groupSets).map(([group, sets]) => ({
    group: group as 'push' | 'pull' | 'legs' | 'core',
    sets,
    percentage: totalSets > 0 ? Math.round((sets / totalSets) * 100) : 0,
    color: GROUP_COLORS[group as keyof typeof GROUP_COLORS],
  }))
}

export function getWeeklyComparison(sessions: WorkoutSessionWithSets[]): WeeklyComparison {
  const thisWeekStart = getWeekStart(new Date())
  const lastWeekStart = new Date(thisWeekStart)
  lastWeekStart.setDate(lastWeekStart.getDate() - 7)

  const currentWeekSessions = sessions.filter(
    (s) => parseLocalDate(s.date) >= thisWeekStart
  )
  const previousWeekSessions = sessions.filter((s) => {
    const d = parseLocalDate(s.date)
    return d >= lastWeekStart && d < thisWeekStart
  })

  const sumVolume = (ss: WorkoutSessionWithSets[]) =>
    ss.reduce((sum, s) => sum + s.sets.reduce((t, set) => t + set.weight * set.reps, 0), 0)

  const currentWeekVolume = sumVolume(currentWeekSessions)
  const previousWeekVolume = sumVolume(previousWeekSessions)

  const volumeChangePercent =
    previousWeekVolume > 0
      ? Math.round(((currentWeekVolume - previousWeekVolume) / previousWeekVolume) * 100)
      : null

  return {
    currentWeekVolume,
    previousWeekVolume,
    volumeChangePercent,
    currentWeekWorkouts: currentWeekSessions.length,
    previousWeekWorkouts: previousWeekSessions.length,
    workoutChange: currentWeekSessions.length - previousWeekSessions.length,
  }
}

export function getVolumeLoad(sessions: WorkoutSessionWithSets[]): number {
  return sessions.reduce((total, session) =>
    total + session.sets.reduce((setTotal, set) =>
      setTotal + set.weight * set.reps, 0
    ), 0
  )
}

// Muscle groups considered for "Areas to Focus".
// Each group maps to the individual muscle IDs that can appear in muscleSetCount.
const WEAK_POINT_GROUPS: Record<string, string[]> = {
  chest: ['chest', 'chestUpper', 'chestMid', 'chestLower'],
  shoulders: ['shoulders', 'frontDelts', 'sideDelts', 'rearDelts'],
  biceps: ['biceps'],
  triceps: ['triceps'],
  forearms: ['forearms'],
  back: ['lats', 'rhomboids', 'traps'],
  lowerBack: ['lowerBack'],
  abs: ['abs', 'obliques'],
  quads: ['quads'],
  hamstrings: ['hamstrings'],
  glutes: ['glutes'],
  calves: ['calves'],
}

// Set-count thresholds below which a muscle group is considered undertrained.
// null means the section should be hidden entirely for that period.
const WEAK_POINT_THRESHOLD: Record<'week' | 'month' | 'all', number | null> = {
  week: 2,
  month: 8,
  all: null,
}

/**
 * Returns up to 3 muscle group keys that fall below the period-appropriate
 * set threshold, sorted by ascending set count (most neglected first).
 *
 * Returns an empty array for period === 'all' so callers can hide the section.
 */
export function getWeakPoints(
  muscleSetCount: Record<string, number>,
  period: 'week' | 'month' | 'all'
): string[] {
  const threshold = WEAK_POINT_THRESHOLD[period]
  if (threshold === null) return []

  const groupSetCount: Record<string, number> = {}
  for (const [group, muscles] of Object.entries(WEAK_POINT_GROUPS)) {
    groupSetCount[group] = muscles.reduce((sum, m) => sum + (muscleSetCount[m] || 0), 0)
  }

  return Object.entries(groupSetCount)
    .filter(([, sets]) => sets < threshold)
    .sort(([, a], [, b]) => a - b)   // ascending: 0 sets before 1 set
    .slice(0, 3)
    .map(([group]) => group)
}

export function filterSessionsByPeriod(
  sessions: WorkoutSessionWithSets[],
  period: 'week' | 'month' | 'all'
): WorkoutSessionWithSets[] {
  if (period === 'all') return sessions

  const now = new Date()
  const cutoffDate = new Date(now)

  if (period === 'week') {
    const weekStart = getWeekStart(now)
    return sessions.filter((s) => parseLocalDate(s.date) >= weekStart)
  }

  cutoffDate.setDate(cutoffDate.getDate() - 30)
  return sessions.filter((s) => parseLocalDate(s.date) >= cutoffDate)
}
