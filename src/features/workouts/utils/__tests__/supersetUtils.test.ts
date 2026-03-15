jest.mock('@/lib/uuid', () => ({
  generateId: () => 'mock-uuid-' + Math.random().toString(36).slice(2, 8),
}))

import {
  createSupersetGroup,
  removeSupersetGroup,
  getSupersetPartner,
  validateSupersetSelection,
} from '../supersetUtils'
import { WorkoutExercise } from '../../components/ActiveWorkout/types'

function makeExercise(overrides: Partial<WorkoutExercise> = {}): WorkoutExercise {
  return {
    id: 'ex-1',
    exerciseId: 'bench-press',
    exerciseName: 'Bench Press',
    restTimerEnabled: false,
    restSeconds: 60,
    sets: [{ id: 'set-1', weight: '100', reps: '10', completed: false }],
    ...overrides,
  }
}

describe('createSupersetGroup', () => {
  it('returns a non-empty group ID', () => {
    const exercises = [
      makeExercise({ id: 'ex-1' }),
      makeExercise({ id: 'ex-2' }),
    ]
    const { groupId, updatedExercises } = createSupersetGroup(exercises, 0, 1)
    expect(groupId).toBeTruthy()
    expect(typeof groupId).toBe('string')
    expect(updatedExercises).toHaveLength(2)
  })

  it('assigns the same supersetGroupId to both exercises', () => {
    const exercises = [
      makeExercise({ id: 'ex-1' }),
      makeExercise({ id: 'ex-2' }),
    ]
    const { groupId, updatedExercises } = createSupersetGroup(exercises, 0, 1)
    expect(updatedExercises[0].supersetGroupId).toBe(groupId)
    expect(updatedExercises[1].supersetGroupId).toBe(groupId)
  })

  it('does not mutate the original array', () => {
    const exercises = [
      makeExercise({ id: 'ex-1' }),
      makeExercise({ id: 'ex-2' }),
    ]
    createSupersetGroup(exercises, 0, 1)
    expect(exercises[0].supersetGroupId).toBeUndefined()
    expect(exercises[1].supersetGroupId).toBeUndefined()
  })

  it('places the exercises adjacently with A before B', () => {
    const exercises = [
      makeExercise({ id: 'ex-1' }),
      makeExercise({ id: 'ex-2' }),
      makeExercise({ id: 'ex-3' }),
    ]
    // Link ex-1 (index 0) and ex-3 (index 2) -> ex-3 should move next to ex-1
    const { updatedExercises } = createSupersetGroup(exercises, 0, 2)
    expect(updatedExercises[0].id).toBe('ex-1')
    expect(updatedExercises[1].id).toBe('ex-3')
    expect(updatedExercises[2].id).toBe('ex-2')
  })
})

describe('removeSupersetGroup', () => {
  it('clears supersetGroupId from all exercises in the group', () => {
    const exercises = [
      makeExercise({ id: 'ex-1', supersetGroupId: 'group-1' }),
      makeExercise({ id: 'ex-2', supersetGroupId: 'group-1' }),
    ]
    const result = removeSupersetGroup(exercises, 'group-1')
    expect(result[0].supersetGroupId).toBeUndefined()
    expect(result[1].supersetGroupId).toBeUndefined()
  })

  it('does not affect exercises in other groups', () => {
    const exercises = [
      makeExercise({ id: 'ex-1', supersetGroupId: 'group-1' }),
      makeExercise({ id: 'ex-2', supersetGroupId: 'group-1' }),
      makeExercise({ id: 'ex-3', supersetGroupId: 'group-2' }),
    ]
    const result = removeSupersetGroup(exercises, 'group-1')
    expect(result[2].supersetGroupId).toBe('group-2')
  })

  it('does not mutate the original array', () => {
    const exercises = [
      makeExercise({ id: 'ex-1', supersetGroupId: 'group-1' }),
      makeExercise({ id: 'ex-2', supersetGroupId: 'group-1' }),
    ]
    removeSupersetGroup(exercises, 'group-1')
    expect(exercises[0].supersetGroupId).toBe('group-1')
  })
})

describe('getSupersetPartner', () => {
  it('returns the partner exercise', () => {
    const exercises = [
      makeExercise({ id: 'ex-1', supersetGroupId: 'group-1' }),
      makeExercise({ id: 'ex-2', supersetGroupId: 'group-1' }),
    ]
    const partner = getSupersetPartner(exercises, exercises[0])
    expect(partner?.id).toBe('ex-2')
  })

  it('returns null when exercise has no superset group', () => {
    const exercises = [
      makeExercise({ id: 'ex-1' }),
      makeExercise({ id: 'ex-2' }),
    ]
    const partner = getSupersetPartner(exercises, exercises[0])
    expect(partner).toBeNull()
  })

  it('returns null when no partner found', () => {
    const exercises = [
      makeExercise({ id: 'ex-1', supersetGroupId: 'group-orphan' }),
    ]
    const partner = getSupersetPartner(exercises, exercises[0])
    expect(partner).toBeNull()
  })
})

describe('validateSupersetSelection', () => {
  it('returns valid for two non-superseted exercises', () => {
    const exercises = [
      makeExercise({ id: 'ex-1' }),
      makeExercise({ id: 'ex-2' }),
    ]
    const result = validateSupersetSelection([0, 1], exercises)
    expect(result.valid).toBe(true)
  })

  it('returns invalid when less than 2 selected', () => {
    const exercises = [makeExercise({ id: 'ex-1' })]
    const result = validateSupersetSelection([0], exercises)
    expect(result.valid).toBe(false)
    expect(result.error).toBeDefined()
  })

  it('returns invalid when more than 2 selected', () => {
    const exercises = [
      makeExercise({ id: 'ex-1' }),
      makeExercise({ id: 'ex-2' }),
      makeExercise({ id: 'ex-3' }),
    ]
    const result = validateSupersetSelection([0, 1, 2], exercises)
    expect(result.valid).toBe(false)
    expect(result.error).toBeDefined()
  })

  it('returns invalid when an exercise is already in a superset', () => {
    const exercises = [
      makeExercise({ id: 'ex-1', supersetGroupId: 'group-1' }),
      makeExercise({ id: 'ex-2' }),
    ]
    const result = validateSupersetSelection([0, 1], exercises)
    expect(result.valid).toBe(false)
    expect(result.error).toContain('already')
  })
})
