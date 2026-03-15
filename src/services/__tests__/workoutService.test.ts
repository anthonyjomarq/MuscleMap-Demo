import { store } from '@/store'
import { logSet, removeSetById, getSessionsWithSets, deleteWorkout } from '@/services/workoutService'

describe('workoutService', () => {
  beforeEach(() => {
    // Reset store state between tests by replacing the reducer state
    store.dispatch({ type: 'workout/clearAll' })
  })

  it('logSet creates a session and set', () => {
    const beforeSessions = Object.values(store.getState().workout.sessions)
    const beforeSets = Object.values(store.getState().workout.sets)
    expect(beforeSessions).toHaveLength(0)
    expect(beforeSets).toHaveLength(0)

    logSet({ exerciseId: 'bench', weight: 100, reps: 5 })

    const afterSessions = Object.values(store.getState().workout.sessions)
    const afterSets = Object.values(store.getState().workout.sets)

    expect(afterSessions).toHaveLength(1)
    expect(afterSets).toHaveLength(1)
    expect(afterSets[0].exerciseId).toBe('bench')
    expect(afterSets[0].weight).toBe(100)
    expect(afterSets[0].reps).toBe(5)
  })

  it('removeSetById removes an existing set', () => {
    logSet({ exerciseId: 'squat', weight: 200, reps: 3 })
    const setId = Object.keys(store.getState().workout.sets)[0]
    expect(setId).toBeDefined()

    removeSetById(setId)

    const remainingSets = Object.values(store.getState().workout.sets)
    expect(remainingSets).toHaveLength(0)
  })

  it('getSessionsWithSets returns sessions joined with their sets', () => {
    logSet({ exerciseId: 'row', weight: 120, reps: 8 })
    logSet({ exerciseId: 'row', weight: 125, reps: 6 })

    const sessionsWithSets = getSessionsWithSets()
    expect(sessionsWithSets).toHaveLength(1)
    expect(sessionsWithSets[0].sets).toHaveLength(2)
    expect(sessionsWithSets[0].sets[0].exerciseId).toBe('row')
  })

  it('deleteWorkout removes session and its sets', () => {
    logSet({ exerciseId: 'deadlift', weight: 300, reps: 2 })
    const sessionId = Object.values(store.getState().workout.sessions)[0].id

    deleteWorkout(sessionId)

    const sessions = Object.values(store.getState().workout.sessions)
    const sets = Object.values(store.getState().workout.sets)
    expect(sessions).toHaveLength(0)
    expect(sets).toHaveLength(0)
  })
})

