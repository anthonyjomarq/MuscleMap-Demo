import { WorkoutSessionWithSets } from '@/types'

export function exportWorkoutsJSON(sessions: WorkoutSessionWithSets[]): string {
  return JSON.stringify({
    exportedAt: new Date().toISOString(),
    version: 1,
    workouts: sessions,
  }, null, 2)
}

export function exportWorkoutsCSV(sessions: WorkoutSessionWithSets[]): string {
  const headers = ['Date', 'Exercise', 'Set', 'Weight', 'Reps', 'RPE']
  const rows: string[] = [headers.join(',')]

  for (const session of sessions) {
    const setsByExercise = new Map<string, typeof session.sets>()
    for (const set of session.sets) {
      const existing = setsByExercise.get(set.exerciseId) || []
      existing.push(set)
      setsByExercise.set(set.exerciseId, existing)
    }

    for (const [exerciseId, sets] of setsByExercise) {
      sets.forEach((set, index) => {
        rows.push([
          session.date,
          escapeCSV(exerciseId),
          String(index + 1),
          String(set.weight),
          String(set.reps),
          set.rpe !== undefined ? String(set.rpe) : '',
        ].join(','))
      })
    }
  }

  return rows.join('\n')
}

function escapeCSV(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`
  }
  return value
}
