import { useEffect, useState } from 'react'
import { useAppDispatch } from '../store'
import { hydrate as hydrateWorkout, hydrateTemplates, hydrateActiveWorkout, hydrateSets, hydrateCustomExercises, hydrateDeletedIds, clearActiveWorkout, addSet, ActiveWorkout } from '../store/workoutSlice'
import { hydrate as hydrateSettings } from '../store/settingsSlice'
import { hydrateProfile } from '../store/profileSlice'
import { hydratePRs } from '../store/prSlice'
import { setUnlockedAchievements } from '../store/achievementSlice'
import { setMeasurements } from '../store/measurementsSlice'
import { workoutRepo, profileRepo, settingsRepo, prRepo, exerciseRepo, achievementRepo, measurementRepo, deletedIdsRepo } from '@/services/storage'
import { toast } from '@/lib/toast'
import { Sentry } from '@/services/sentry'
import { getExerciseById } from '../data/exercises'
import type { WorkoutSession, WorkoutSet } from '../domain/types'
import { SCHEMA_VERSION } from '@/services/storage'

const STALE_WORKOUT_THRESHOLD = 16 * 60 * 60 * 1000

function isWorkoutStale(activeWorkout: ActiveWorkout): boolean {
  const lastActivity = new Date(activeWorkout.lastActivityAt).getTime()
  return Date.now() - lastActivity > STALE_WORKOUT_THRESHOLD
}

function autoSaveStaleWorkout(activeWorkout: ActiveWorkout, dispatch: ReturnType<typeof useAppDispatch>) {
  // Use the original workout date, not today's date
  const workoutDate = activeWorkout.startedAt ? activeWorkout.startedAt.split('T')[0] : undefined
  let savedSets = 0
  activeWorkout.exercises.forEach((exercise) => {
    exercise.sets.forEach((set) => {
      if (set.completed && set.reps > 0) {
        const ex = getExerciseById(exercise.exerciseId)
        dispatch(addSet({
          exerciseId: ex?.id || exercise.exerciseId,
          weight: set.weight,
          reps: set.reps,
          date: workoutDate,
        }))
        savedSets++
      }
    })
  })
  dispatch(clearActiveWorkout())
  if (savedSets > 0) {
    toast.success(`Previous workout auto-saved (${savedSets} sets)`)
  }
}

/**
 * Migrate V1 sessions (with nested sets) into V2 format (sessions without sets + flat sets array).
 * Returns the separated sessions and sets arrays.
 */
function flattenV1Sessions(rawSessions: unknown[]): { sessions: WorkoutSession[]; sets: WorkoutSet[] } {
  const sessions: WorkoutSession[] = []
  const sets: WorkoutSet[] = []
  const now = new Date().toISOString()

  for (const raw of rawSessions) {
    if (!raw || typeof raw !== 'object') continue
    const s = raw as Record<string, unknown>

    const sessionId = s.id as string
    const date = s.date as string
    const createdAt = (s.createdAt as string) || (date ? new Date(date).toISOString() : now)
    const updatedAt = (s.updatedAt as string) || createdAt

    sessions.push({
      id: sessionId,
      date,
      duration: (s.duration as number) || 0,
      note: s.note as string | undefined,
      createdAt,
      updatedAt,
    })

    // Extract nested sets if present (V1 format)
    if (Array.isArray(s.sets)) {
      for (const rawSet of s.sets) {
        if (!rawSet || typeof rawSet !== 'object') continue
        const rs = rawSet as Record<string, unknown>
        sets.push({
          id: (rs.id as string) || '',
          exerciseId: rs.exerciseId as string,
          sessionId,
          weight: (rs.weight as number) || 0,
          reps: (rs.reps as number) || 0,
          rpe: rs.rpe as number | undefined,
          createdAt: (rs.createdAt as string) || createdAt,
          updatedAt: (rs.updatedAt as string) || createdAt,
        })
      }
    }
  }

  return { sessions, sets }
}

export function useHydrate() {
  const [isLoading, setIsLoading] = useState(true)
  const dispatch = useAppDispatch()

  useEffect(() => {
    async function hydrate() {
      try {
        const [workoutsResult, settings, templates, profile, activeWorkout, prs, customExercises, achievements, measurements, existingSets, deletedIds] = await Promise.all([
          workoutRepo.loadSessionsRaw(),
          settingsRepo.load(),
          workoutRepo.loadTemplates(),
          profileRepo.load(),
          workoutRepo.loadActiveWorkout(),
          prRepo.load(),
          exerciseRepo.loadCustom(),
          achievementRepo.load(),
          measurementRepo.load(),
          workoutRepo.loadSets(),
          deletedIdsRepo.load(),
        ])

        // Determine if we need to migrate (V1 sessions have nested sets)
        const needsFlatten = workoutsResult.schemaVersion < SCHEMA_VERSION && existingSets.length === 0
        let sessions: WorkoutSession[]
        let allSets: WorkoutSet[]

        if (needsFlatten && Array.isArray(workoutsResult.data)) {
          // V1→V2: Extract sets from sessions
          const result = flattenV1Sessions(workoutsResult.data)
          sessions = result.sessions
          allSets = result.sets

          // Persist the migrated data in V2 format
          await Promise.all([
            workoutRepo.saveSessions(sessions),
            workoutRepo.saveSets(allSets),
          ])
        } else {
          // Already V2 format — sessions and sets are separate
          sessions = workoutsResult.data as WorkoutSession[]
          allSets = existingSets
        }

        dispatch(hydrateWorkout(sessions))
        dispatch(hydrateSets(allSets))
        dispatch(hydrateSettings(settings))
        dispatch(hydrateTemplates(templates))
        dispatch(hydratePRs(prs))
        dispatch(hydrateCustomExercises(customExercises))
        dispatch(setUnlockedAchievements(achievements))
        dispatch(setMeasurements(measurements))
        dispatch(hydrateDeletedIds(deletedIds.workout))

        if (activeWorkout && activeWorkout.lastActivityAt && isWorkoutStale(activeWorkout)) {
          autoSaveStaleWorkout(activeWorkout, dispatch)
        } else {
          dispatch(hydrateActiveWorkout(activeWorkout))
        }

        if (profile) {
          dispatch(hydrateProfile(profile))
        }
      } catch (error) {
        Sentry.captureException(error)
        toast.error('Some data could not be loaded.')
      }
      setIsLoading(false)
    }
    hydrate()
  }, [dispatch])

  return { isLoading }
}
