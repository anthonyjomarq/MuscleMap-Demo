import { useMemo } from 'react'
import { useAppSelector } from '@/store'
import { selectSessionsWithSets, selectCustomExercisesArray } from '@/store/selectors'
import { EXERCISES } from '@/data/exercises'
import { MuscleIntensityData } from '@/types/muscleGroups'
import { getAnatomyMuscleIds } from '../utils/muscleMappings'
import { parseLocalDate } from '@/lib/dates'

export function useMuscleIntensity(period: 'week' | 'month' | 'all' = 'week'): MuscleIntensityData {
  const sessions = useAppSelector(selectSessionsWithSets)
  const customExercises = useAppSelector(selectCustomExercisesArray)

  return useMemo(() => {
    const allExercises = [...EXERCISES, ...customExercises]
    const now = Date.now()
    const weekMs = 7 * 24 * 60 * 60 * 1000
    const monthMs = 30 * 24 * 60 * 60 * 1000

    const filteredSessions = sessions.filter((session) => {
      const sessionDate = parseLocalDate(session.date).getTime()
      if (period === 'week') return now - sessionDate <= weekMs
      if (period === 'month') return now - sessionDate <= monthMs
      return true
    })

    const muscleVolume: Record<string, number> = {}
    let maxVolume = 0
    const exerciseMap = new Map(allExercises.map((e) => [e.id, e]))

    filteredSessions.forEach((session) => {
      session.sets.forEach((set) => {
        const exercise = exerciseMap.get(set.exerciseId)
        if (!exercise) return

        const weight = set.weight ?? 0
        const reps = set.reps ?? 0
        const volume = weight * reps
        if (!isFinite(volume) || volume <= 0) return

        const processMusclesToAnatomy = (exerciseMuscles: string[], multiplier: number) => {
          exerciseMuscles.forEach((exerciseMuscle) => {
            const anatomyMuscles = getAnatomyMuscleIds(exerciseMuscle)
            anatomyMuscles.forEach((anatomyMuscleId) => {
              const adjustedVolume = volume * multiplier
              muscleVolume[anatomyMuscleId] = (muscleVolume[anatomyMuscleId] || 0) + adjustedVolume
              maxVolume = Math.max(maxVolume, muscleVolume[anatomyMuscleId])
            })
          })
        }

        processMusclesToAnatomy(exercise.primaryMuscles, 1.0)
        processMusclesToAnatomy(exercise.secondaryMuscles, 0.4)
      })
    })

    const muscleIntensity: MuscleIntensityData = {}
    Object.entries(muscleVolume).forEach(([muscleId, volume]) => {
      const intensity = maxVolume > 0 ? (volume / maxVolume) * 100 : 0
      muscleIntensity[muscleId as keyof MuscleIntensityData] = intensity
    })

    return muscleIntensity
  }, [sessions, customExercises, period])
}
