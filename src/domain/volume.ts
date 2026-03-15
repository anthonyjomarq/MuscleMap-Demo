import { HeatLevel, MuscleGroup, MuscleVolume, WorkoutSessionWithSets, Exercise } from '../types'
import { isInCurrentWeek } from '@/lib/dates'

export function getHeatLevel(sets: number): HeatLevel {
  if (sets === 0) return 0
  if (sets <= 4) return 1
  if (sets <= 8) return 2
  if (sets <= 12) return 3
  if (sets <= 16) return 4
  return 5
}

export function calculateMuscleVolumes(
  sessions: WorkoutSessionWithSets[],
  exercises: Exercise[]
): MuscleVolume[] {
  const exerciseMap = new Map(exercises.map((e) => [e.id, e]))
  const volumeMap = new Map<MuscleGroup, number>()

  const weeklySessions = sessions.filter((s) => isInCurrentWeek(s.date))

  for (const session of weeklySessions) {
    for (const set of session.sets) {
      const exercise = exerciseMap.get(set.exerciseId)
      if (!exercise) continue

      for (const muscle of exercise.primaryMuscles) {
        volumeMap.set(muscle, (volumeMap.get(muscle) ?? 0) + 1)
      }
      for (const muscle of exercise.secondaryMuscles) {
        volumeMap.set(muscle, (volumeMap.get(muscle) ?? 0) + 0.4)
      }
    }
  }

  return Array.from(volumeMap.entries()).map(([muscle, sets]) => ({
    muscle,
    sets: Math.round(sets),
    heatLevel: getHeatLevel(Math.round(sets)),
  }))
}

export function calculateBalanceScore(volumes: MuscleVolume[]): number {
  if (volumes.length === 0) return 0

  const sets = volumes.map((v) => v.sets)
  const mean = sets.reduce((a, b) => a + b, 0) / sets.length
  if (mean === 0) return 0

  const variance = sets.reduce((sum, s) => sum + Math.pow(s - mean, 2), 0) / sets.length
  const stdDev = Math.sqrt(variance)
  const cv = stdDev / mean

  const score = (1 - cv / 2) * 100
  return Math.max(0, Math.min(100, Math.round(score)))
}

export function getWeeklySessionCount(sessions: WorkoutSessionWithSets[]): number {
  const uniqueDays = new Set(
    sessions.filter((s) => isInCurrentWeek(s.date)).map((s) => s.date)
  )
  return uniqueDays.size
}

export function getWeeklySets(sessions: WorkoutSessionWithSets[]): number {
  return sessions
    .filter((s) => isInCurrentWeek(s.date))
    .reduce((total, s) => total + s.sets.length, 0)
}
