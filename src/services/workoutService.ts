import { store } from '@/store'
import { addSet, removeSet, deleteSession, startActiveWorkout, clearActiveWorkout, ActiveWorkoutExercise } from '@/store/workoutSlice'
import { captureException } from '@/services/sentry'
import { joinSetsToSessions } from '@/store/selectors'
import type { WorkoutSessionWithSets } from '@/domain/types'

export function logSet(params: { exerciseId: string; weight: number; reps: number; rpe?: number; date?: string }): void {
  try {
    const { date, ...setData } = params
    store.dispatch(addSet({ ...setData, date }))
  } catch (error) {
    captureException(error instanceof Error ? error : new Error(String(error)), { context: 'workoutService.logSet' })
  }
}

export function removeSetById(setId: string): void {
  try {
    store.dispatch(removeSet(setId))
  } catch (error) {
    captureException(error instanceof Error ? error : new Error(String(error)), { context: 'workoutService.removeSetById' })
  }
}

export function deleteWorkout(sessionId: string): void {
  try {
    store.dispatch(deleteSession(sessionId))
  } catch (error) {
    captureException(error instanceof Error ? error : new Error(String(error)), { context: 'workoutService.deleteWorkout' })
  }
}

export function startWorkout(title: string, exercises: ActiveWorkoutExercise[]): void {
  try {
    store.dispatch(startActiveWorkout({ title, exercises }))
  } catch (error) {
    captureException(error instanceof Error ? error : new Error(String(error)), { context: 'workoutService.startWorkout' })
  }
}

export function discardWorkout(): void {
  try {
    store.dispatch(clearActiveWorkout())
  } catch (error) {
    captureException(error instanceof Error ? error : new Error(String(error)), { context: 'workoutService.discardWorkout' })
  }
}

export function getSessionsWithSets(): WorkoutSessionWithSets[] {
  const state = store.getState()
  const sessions = Object.values(state.workout.sessions)
  const sets = Object.values(state.workout.sets)
  return joinSetsToSessions(sessions, sets)
}
