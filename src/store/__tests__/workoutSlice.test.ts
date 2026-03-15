import { configureStore } from '@reduxjs/toolkit'
import workoutReducer, { addSet, addSessionNote, addCustomExercise } from '../workoutSlice'

jest.mock('@/lib/uuid', () => ({
  generateId: (() => {
    let counter = 0
    return () => `test-id-${++counter}`
  })(),
}))

function createStore() {
  return configureStore({
    reducer: { workout: workoutReducer },
  })
}

describe('workoutSlice', () => {
  describe('addSet with date override', () => {
    it('creates session with the provided date instead of today', () => {
      const store = createStore()

      store.dispatch(addSet({
        exerciseId: 'bench-press',
        weight: 100,
        reps: 5,
        date: '2025-01-15',
      }))

      const sessions = Object.values(store.getState().workout.sessions)
      expect(sessions).toHaveLength(1)
      expect(sessions[0].date).toBe('2025-01-15')

      const sets = Object.values(store.getState().workout.sets)
      expect(sets).toHaveLength(1)
      expect(sets[0].exerciseId).toBe('bench-press')
      expect(sets[0].weight).toBe(100)
      expect(sets[0].reps).toBe(5)
      expect(sets[0].sessionId).toBe(sessions[0].id)
    })

    it('does not store the date field inside the set object', () => {
      const store = createStore()

      store.dispatch(addSet({
        exerciseId: 'bench-press',
        weight: 100,
        reps: 5,
        date: '2025-01-15',
      }))

      const sets = Object.values(store.getState().workout.sets)
      expect((sets[0] as unknown as Record<string, unknown>).date).toBeUndefined()
    })

    it('uses today when no date override provided', () => {
      const store = createStore()
      const today = new Date()
      const expectedDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

      store.dispatch(addSet({
        exerciseId: 'squat',
        weight: 200,
        reps: 3,
      }))

      const sessions = Object.values(store.getState().workout.sessions)
      expect(sessions[0].date).toBe(expectedDate)
    })
  })

  describe('addSessionNote after addSet', () => {
    it('attaches note to session created by addSet using store.getState()', () => {
      const store = createStore()

      // Simulate the handleFinishWorkout flow
      store.dispatch(addSet({ exerciseId: 'bench-press', weight: 135, reps: 8 }))

      // Use store.getState() to find the session
      const sessions = Object.values(store.getState().workout.sessions)
      const sets = Object.values(store.getState().workout.sets)
      const session = sessions.find((s) => sets.some((set) => set.sessionId === s.id))

      expect(session).toBeDefined()
      store.dispatch(addSessionNote({ sessionId: session!.id, note: 'Great workout!' }))

      const updatedSession = store.getState().workout.sessions[session!.id]
      expect(updatedSession?.note).toBe('Great workout!')
    })
  })

  describe('addCustomExercise limit enforcement', () => {
    it('allows adding up to 5 custom exercises', () => {
      const store = createStore()

      for (let i = 0; i < 5; i++) {
        store.dispatch(addCustomExercise({
          id: `custom-${i}`,
          name: `Custom Exercise ${i}`,
          category: 'compound',
          primaryMuscles: ['chest'],
          secondaryMuscles: [],
        }))
      }

      expect(Object.keys(store.getState().workout.customExercises)).toHaveLength(5)
    })

    it('rejects the 6th custom exercise', () => {
      const store = createStore()

      for (let i = 0; i < 6; i++) {
        store.dispatch(addCustomExercise({
          id: `custom-${i}`,
          name: `Custom Exercise ${i}`,
          category: 'compound',
          primaryMuscles: ['chest'],
          secondaryMuscles: [],
        }))
      }

      expect(Object.keys(store.getState().workout.customExercises)).toHaveLength(5)
    })
  })
})
