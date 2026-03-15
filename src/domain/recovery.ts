import { WorkoutSessionWithSets, Exercise, MuscleGroup } from '../types'

export type MuscleState = 'undertrained' | 'ready' | 'recovering' | 'fatigued' | 'overreached'

export type MuscleTarget = { min: number; max: number }

export interface MuscleRecoveryInfo {
  muscle: MuscleGroup
  state: MuscleState
  effectiveSets: number
  target: MuscleTarget
  lastTrainedDate: string | null
  recoveryHours: number
}

const PRIMARY_WEIGHT = 1.0
const SECONDARY_WEIGHT = 0.4

const ALL_MUSCLES: MuscleGroup[] = [
  'chest', 'lats', 'rhomboids', 'traps', 'lowerBack',
  'frontDelts', 'sideDelts', 'rearDelts',
  'biceps', 'triceps', 'forearms',
  'abs', 'obliques', 'glutes', 'quads', 'hamstrings', 'calves',
]

export const MUSCLE_RECOVERY_HOURS: Record<MuscleGroup, number> = {
  chest: 72,
  lats: 72,
  rhomboids: 72,
  traps: 72,
  lowerBack: 72,
  frontDelts: 48,
  sideDelts: 48,
  rearDelts: 48,
  biceps: 48,
  triceps: 48,
  forearms: 48,
  abs: 48,
  obliques: 48,
  glutes: 72,
  quads: 72,
  hamstrings: 72,
  calves: 48,
}

export const MUSCLE_WEEKLY_TARGETS: Record<MuscleGroup, MuscleTarget> = {
  chest: { min: 10, max: 16 },
  lats: { min: 12, max: 20 },
  rhomboids: { min: 8, max: 14 },
  traps: { min: 6, max: 12 },
  lowerBack: { min: 6, max: 10 },
  frontDelts: { min: 8, max: 14 },
  sideDelts: { min: 8, max: 14 },
  rearDelts: { min: 8, max: 14 },
  biceps: { min: 6, max: 12 },
  triceps: { min: 6, max: 12 },
  forearms: { min: 4, max: 8 },
  abs: { min: 6, max: 10 },
  obliques: { min: 4, max: 8 },
  glutes: { min: 8, max: 14 },
  quads: { min: 10, max: 16 },
  hamstrings: { min: 8, max: 14 },
  calves: { min: 6, max: 12 },
}

function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function isWithinDays(dateStr: string, days: number): boolean {
  const sessionDate = parseLocalDate(dateStr)
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const diffMs = now.getTime() - sessionDate.getTime()
  return diffMs >= 0 && diffMs <= days * 24 * 60 * 60 * 1000
}

export function calculateEffectiveVolume(
  sessions: WorkoutSessionWithSets[],
  exercises: Exercise[],
  windowDays: number
): Map<MuscleGroup, number> {
  const volumeMap = new Map<MuscleGroup, number>()
  const exerciseMap = new Map(exercises.map((e) => [e.id, e]))

  const filteredSessions = sessions.filter((s) => isWithinDays(s.date, windowDays))

  for (const session of filteredSessions) {
    for (const set of session.sets) {
      const exercise = exerciseMap.get(set.exerciseId)
      if (!exercise) continue

      for (const muscle of exercise.primaryMuscles) {
        volumeMap.set(muscle, (volumeMap.get(muscle) || 0) + PRIMARY_WEIGHT)
      }
      for (const muscle of exercise.secondaryMuscles) {
        volumeMap.set(muscle, (volumeMap.get(muscle) || 0) + SECONDARY_WEIGHT)
      }
    }
  }

  return volumeMap
}

export function getLastTrainedDate(
  muscle: MuscleGroup,
  sessions: WorkoutSessionWithSets[],
  exercises: Exercise[]
): string | null {
  const exerciseMap = new Map(exercises.map((e) => [e.id, e]))
  let latestDate: string | null = null

  for (const session of sessions) {
    for (const set of session.sets) {
      const exercise = exerciseMap.get(set.exerciseId)
      if (!exercise) continue

      const targetsMuscle =
        exercise.primaryMuscles.includes(muscle) ||
        exercise.secondaryMuscles.includes(muscle)

      if (targetsMuscle) {
        if (latestDate === null || session.date > latestDate) {
          latestDate = session.date
        }
        break
      }
    }
  }

  return latestDate
}

function getHoursSinceDate(dateStr: string | null): number | null {
  if (dateStr === null) return null
  const sessionDate = parseLocalDate(dateStr)
  sessionDate.setHours(12, 0, 0, 0)
  const now = new Date()
  const diffMs = now.getTime() - sessionDate.getTime()
  return diffMs / (1000 * 60 * 60)
}

export function getMuscleState(
  effectiveSets: number,
  target: MuscleTarget,
  hoursSinceLastTrained: number | null,
  recoveryHours: number
): MuscleState {
  const withinRecoveryWindow =
    hoursSinceLastTrained !== null && hoursSinceLastTrained < recoveryHours

  if (withinRecoveryWindow) {
    if (effectiveSets > target.max * 1.3) return 'overreached'
    if (effectiveSets > target.max) return 'fatigued'
    return 'recovering'
  }

  if (effectiveSets < target.min) return 'undertrained'
  return 'ready'
}

export function getMuscleRecoveryInfo(
  sessions: WorkoutSessionWithSets[],
  exercises: Exercise[]
): MuscleRecoveryInfo[] {
  const volumeMap = calculateEffectiveVolume(sessions, exercises, 7)

  return ALL_MUSCLES.map((muscle) => {
    const effectiveSets = volumeMap.get(muscle) || 0
    const target = MUSCLE_WEEKLY_TARGETS[muscle]
    const lastTrainedDate = getLastTrainedDate(muscle, sessions, exercises)
    const recoveryHours = MUSCLE_RECOVERY_HOURS[muscle]
    const hoursSince = getHoursSinceDate(lastTrainedDate)

    const state = getMuscleState(effectiveSets, target, hoursSince, recoveryHours)

    return {
      muscle,
      state,
      effectiveSets,
      target,
      lastTrainedDate,
      recoveryHours,
    }
  })
}
