import { WorkoutSessionWithSets } from '@/types'

export interface ExerciseHistoryEntry {
  date: string
  sessionId: string
  sets: Array<{
    weight: number
    reps: number
    rpe?: number
  }>
}

export function getExerciseHistory(
  exerciseId: string,
  sessions: WorkoutSessionWithSets[],
  limit: number = 5
): ExerciseHistoryEntry[] {
  const entries: ExerciseHistoryEntry[] = []

  // Iterate from most recent sessions first
  for (let i = sessions.length - 1; i >= 0 && entries.length < limit; i--) {
    const session = sessions[i]
    const exerciseSets = session.sets.filter((s) => s.exerciseId === exerciseId)

    if (exerciseSets.length > 0) {
      entries.push({
        date: session.date,
        sessionId: session.id,
        sets: exerciseSets.map((s) => ({
          weight: s.weight,
          reps: s.reps,
          rpe: s.rpe,
        })),
      })
    }
  }

  return entries
}
