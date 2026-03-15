import { EXERCISES } from '@/data/exercises'
import { EXERCISE_CONTENT, getExerciseContent } from '@/data/exerciseContent'

describe('exerciseContent', () => {
  it('has content for every exercise in the database', () => {
    const missingIds: string[] = []
    for (const exercise of EXERCISES) {
      if (!EXERCISE_CONTENT[exercise.id]) {
        missingIds.push(exercise.id)
      }
    }
    expect(missingIds).toEqual([])
  })

  it('every entry has a non-empty description', () => {
    for (const [id, content] of Object.entries(EXERCISE_CONTENT)) {
      expect(content.description.length).toBeGreaterThan(0)
    }
  })

  it('every entry has at least 2 instructions', () => {
    const tooFew: string[] = []
    for (const [id, content] of Object.entries(EXERCISE_CONTENT)) {
      if (content.instructions.length < 2) {
        tooFew.push(id)
      }
    }
    expect(tooFew).toEqual([])
  })

  it('every entry has at least 1 tip', () => {
    const tooFew: string[] = []
    for (const [id, content] of Object.entries(EXERCISE_CONTENT)) {
      if (content.tips.length < 1) {
        tooFew.push(id)
      }
    }
    expect(tooFew).toEqual([])
  })

  it('getExerciseContent returns content for a known exercise', () => {
    const content = getExerciseContent('barbell-bench-press')
    expect(content).not.toBeNull()
    expect(content!.description).toBeTruthy()
    expect(content!.instructions.length).toBeGreaterThanOrEqual(2)
    expect(content!.tips.length).toBeGreaterThanOrEqual(1)
  })

  it('getExerciseContent returns null for unknown exercise', () => {
    expect(getExerciseContent('nonexistent-exercise')).toBeNull()
  })
})
