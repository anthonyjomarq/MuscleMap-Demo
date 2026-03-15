import { WorkoutExercise } from '../components/ActiveWorkout/types'
import { generateId } from '@/lib/uuid'

interface CreateSupersetResult {
  groupId: string
  updatedExercises: WorkoutExercise[]
}

interface ValidationResult {
  valid: boolean
  error?: string
}

export function createSupersetGroup(
  exercises: WorkoutExercise[],
  indexA: number,
  indexB: number
): CreateSupersetResult {
  const groupId = generateId()
  const updated = exercises.map((ex) => ({ ...ex }))

  // Assign group ID to both
  updated[indexA].supersetGroupId = groupId
  updated[indexB].supersetGroupId = groupId

  // Move B to be adjacent to A (right after A)
  const [exerciseB] = updated.splice(indexB, 1)
  const insertAt = updated.indexOf(updated.find((ex) => ex.id === exercises[indexA].id)!) + 1
  updated.splice(insertAt, 0, exerciseB)

  return { groupId, updatedExercises: updated }
}

export function removeSupersetGroup(
  exercises: WorkoutExercise[],
  groupId: string
): WorkoutExercise[] {
  return exercises.map((ex) => {
    if (ex.supersetGroupId === groupId) {
      const { supersetGroupId, ...rest } = ex
      return rest as WorkoutExercise
    }
    return ex
  })
}

export function getSupersetPartner(
  exercises: WorkoutExercise[],
  exercise: WorkoutExercise
): WorkoutExercise | null {
  if (!exercise.supersetGroupId) return null

  const partner = exercises.find(
    (ex) => ex.supersetGroupId === exercise.supersetGroupId && ex.id !== exercise.id
  )
  return partner || null
}

export function validateSupersetSelection(
  selectedIndices: number[],
  exercises: WorkoutExercise[]
): ValidationResult {
  if (selectedIndices.length < 2) {
    return { valid: false, error: 'Select exactly 2 exercises to create a superset.' }
  }

  if (selectedIndices.length > 2) {
    return { valid: false, error: 'Supersets are limited to 2 exercises.' }
  }

  for (const index of selectedIndices) {
    if (exercises[index].supersetGroupId) {
      return {
        valid: false,
        error: `${exercises[index].exerciseName} is already in a superset.`,
      }
    }
  }

  return { valid: true }
}
