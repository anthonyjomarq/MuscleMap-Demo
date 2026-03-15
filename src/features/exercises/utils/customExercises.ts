import { Exercise } from '@/types'
import { EXERCISES } from '@/data/exercises'

export const FREE_CUSTOM_EXERCISE_LIMIT = 5

export function getAllExercises(customExercises: Exercise[]): Exercise[] {
  return [...EXERCISES, ...customExercises]
}

export function searchAllExercises(query: string, customExercises: Exercise[]): Exercise[] {
  const lower = query.toLowerCase()
  return getAllExercises(customExercises).filter((e) => e.name.toLowerCase().includes(lower))
}

export function getExerciseByIdFromAll(id: string, customExercises: Exercise[]): Exercise | undefined {
  return EXERCISES.find((e) => e.id === id) || customExercises.find((e) => e.id === id)
}

export function canCreateCustomExercise(currentCount: number): boolean {
  return currentCount < FREE_CUSTOM_EXERCISE_LIMIT
}
