import { Exercise } from '@/types'
import { getAllExercises, searchAllExercises, getExerciseByIdFromAll, canCreateCustomExercise, FREE_CUSTOM_EXERCISE_LIMIT } from '../customExercises'

const mockCustomExercise: Exercise = {
  id: 'custom-test-exercise',
  name: 'Test Custom Exercise',
  category: 'compound',
  primaryMuscles: ['chest'],
  secondaryMuscles: ['triceps'],
}

describe('customExercises', () => {
  describe('getAllExercises', () => {
    it('returns built-in exercises when no custom exercises', () => {
      const result = getAllExercises([])
      expect(result.length).toBeGreaterThan(0)
      expect(result.every((e) => !e.id.startsWith('custom-'))).toBe(true)
    })

    it('includes custom exercises', () => {
      const result = getAllExercises([mockCustomExercise])
      expect(result.find((e) => e.id === 'custom-test-exercise')).toBeTruthy()
    })
  })

  describe('searchAllExercises', () => {
    it('finds built-in exercises', () => {
      const result = searchAllExercises('bench press', [])
      expect(result.length).toBeGreaterThan(0)
    })

    it('finds custom exercises by name', () => {
      const result = searchAllExercises('Test Custom', [mockCustomExercise])
      expect(result.find((e) => e.id === 'custom-test-exercise')).toBeTruthy()
    })

    it('returns empty for no match', () => {
      const result = searchAllExercises('zzzznonexistent', [])
      expect(result.length).toBe(0)
    })
  })

  describe('getExerciseByIdFromAll', () => {
    it('finds built-in exercise', () => {
      const result = getExerciseByIdFromAll('barbell-bench-press', [])
      expect(result).toBeTruthy()
      expect(result?.name).toBe('Barbell Bench Press')
    })

    it('finds custom exercise', () => {
      const result = getExerciseByIdFromAll('custom-test-exercise', [mockCustomExercise])
      expect(result).toBeTruthy()
      expect(result?.name).toBe('Test Custom Exercise')
    })

    it('returns undefined for missing id', () => {
      const result = getExerciseByIdFromAll('nonexistent', [])
      expect(result).toBeUndefined()
    })
  })

  describe('canCreateCustomExercise', () => {
    it('allows creation when under limit', () => {
      expect(canCreateCustomExercise(0)).toBe(true)
      expect(canCreateCustomExercise(4)).toBe(true)
    })

    it('disallows creation at limit', () => {
      expect(canCreateCustomExercise(FREE_CUSTOM_EXERCISE_LIMIT)).toBe(false)
    })

    it('disallows creation over limit', () => {
      expect(canCreateCustomExercise(FREE_CUSTOM_EXERCISE_LIMIT + 1)).toBe(false)
    })
  })
})
