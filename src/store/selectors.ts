import { createSelector } from '@reduxjs/toolkit'
import { WorkoutSession, WorkoutSet, WorkoutSessionWithSets, PersonalRecord, Exercise } from '../domain/types'
import { WorkoutTemplate } from './workoutSlice'
import { ProgressPhoto } from './profileSlice'
import { MeasurementEntry } from './measurementsSlice'
import type { RootState } from './index'

// --- Workout sessions ---

export const selectSessionsMap = (state: RootState) => state.workout.sessions
export const selectSessionById = (state: RootState, id: string) => state.workout.sessions[id]

export const selectSessionsArray = createSelector(
  [selectSessionsMap],
  (sessions): WorkoutSession[] => Object.values(sessions)
)

// --- Workout sets ---

export const selectSetsMap = (state: RootState) => state.workout.sets

export const selectSetsArray = createSelector(
  [selectSetsMap],
  (sets): WorkoutSet[] => Object.values(sets)
)

export const selectSetsBySessionId = (state: RootState, sessionId: string): WorkoutSet[] =>
  Object.values(state.workout.sets).filter((s) => s.sessionId === sessionId)

// --- Joined sessions + sets (memoized with O(n) grouping instead of O(n*m) filter) ---

export const selectSessionsWithSets = createSelector(
  [selectSessionsArray, selectSetsArray],
  (sessions, sets): WorkoutSessionWithSets[] => {
    const setsBySession = new Map<string, WorkoutSet[]>()
    for (const set of sets) {
      const existing = setsBySession.get(set.sessionId)
      if (existing) {
        existing.push(set)
      } else {
        setsBySession.set(set.sessionId, [set])
      }
    }
    return sessions.map((session) => ({
      ...session,
      sets: setsBySession.get(session.id) || [],
    }))
  }
)

// --- Templates ---

export const selectTemplatesMap = (state: RootState) => state.workout.templates

export const selectTemplatesArray = createSelector(
  [selectTemplatesMap],
  (templates): WorkoutTemplate[] => Object.values(templates)
)

export const selectTemplateById = (state: RootState, id: string) => state.workout.templates[id]

// --- Custom exercises ---

export const selectCustomExercisesMap = (state: RootState) => state.workout.customExercises

export const selectCustomExercisesArray = createSelector(
  [selectCustomExercisesMap],
  (exercises): Exercise[] => Object.values(exercises)
)

// --- Personal records ---

export const selectPRsMap = (state: RootState) => state.personalRecords.records

export const selectPRsArray = createSelector(
  [selectPRsMap],
  (records): PersonalRecord[] => Object.values(records)
)

// --- Progress photos ---

export const selectProgressPhotosMap = (state: RootState) => state.profile.progressPhotos

export const selectProgressPhotosArray = createSelector(
  [selectProgressPhotosMap],
  (photos): ProgressPhoto[] => Object.values(photos)
)

// --- Measurements ---

export const selectMeasurementsMap = (state: RootState) => state.measurements.entries

export const selectMeasurementsArray = createSelector(
  [selectMeasurementsMap],
  (entries): MeasurementEntry[] => Object.values(entries)
)

// --- Deleted IDs ---

export const selectWorkoutDeletedIds = (state: RootState) => state.workout.deletedIds
export const selectProfileDeletedIds = (state: RootState) => state.profile.deletedIds
export const selectMeasurementDeletedIds = (state: RootState) => state.measurements.deletedIds

// --- Utility for joining sets to sessions outside Redux (for utils that receive data as params) ---

export function joinSetsToSessions(
  sessions: WorkoutSession[],
  sets: WorkoutSet[]
): WorkoutSessionWithSets[] {
  const setsBySession = new Map<string, WorkoutSet[]>()
  for (const set of sets) {
    const existing = setsBySession.get(set.sessionId) || []
    existing.push(set)
    setsBySession.set(set.sessionId, existing)
  }
  return sessions.map((session) => ({
    ...session,
    sets: setsBySession.get(session.id) || [],
  }))
}
