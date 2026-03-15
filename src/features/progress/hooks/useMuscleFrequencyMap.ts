import { useMemo } from 'react'
import { useAppSelector } from '@/store'
import { selectSessionsWithSets, selectCustomExercisesArray } from '@/store/selectors'
import { EXERCISES } from '@/data/exercises'
import { MuscleIntensityData } from '@/types/muscleGroups'
import { getAnatomyMuscleIds } from '../utils/muscleMappings'

export function useMuscleFrequencyMap(): MuscleIntensityData {
  const sessions = useAppSelector(selectSessionsWithSets)
  const customExercises = useAppSelector(selectCustomExercisesArray)

  return useMemo(() => {
    if (sessions.length === 0) return {}

    const allExercises = [...EXERCISES, ...customExercises]
    const exerciseMap = new Map(allExercises.map((e) => [e.id, e]))

    // Count sessions per muscle (unique session per muscle, not per set)
    const muscleSessionCount: Record<string, Set<string>> = {}

    sessions.forEach((session) => {
      const musclesThisSession = new Set<string>()
      session.sets.forEach((set) => {
        const exercise = exerciseMap.get(set.exerciseId)
        if (!exercise) return
        const allMuscles = [
          ...exercise.primaryMuscles.flatMap(getAnatomyMuscleIds),
          ...exercise.secondaryMuscles.flatMap(getAnatomyMuscleIds),
        ]
        allMuscles.forEach((m) => musclesThisSession.add(m))
      })
      musclesThisSession.forEach((muscleId) => {
        if (!muscleSessionCount[muscleId]) muscleSessionCount[muscleId] = new Set()
        muscleSessionCount[muscleId].add(session.id)
      })
    })

    // Normalize to 0–100 based on max session count
    const counts = Object.values(muscleSessionCount).map((s) => s.size)
    const maxCount = Math.max(...counts, 1)

    const result: MuscleIntensityData = {}
    Object.entries(muscleSessionCount).forEach(([muscleId, sessionSet]) => {
      result[muscleId as keyof MuscleIntensityData] = (sessionSet.size / maxCount) * 100
    })

    return result
  }, [sessions, customExercises])
}
