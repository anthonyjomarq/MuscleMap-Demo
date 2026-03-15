import { useEffect, useRef, useMemo } from 'react'
import { AppState } from 'react-native'
import { useAppSelector } from '../store'
import { workoutRepo, profileRepo, settingsRepo, prRepo, exerciseRepo, achievementRepo, measurementRepo, deletedIdsRepo } from '@/services/storage'
import { debounce } from '@/lib/debounce'
import type { WorkoutSession, WorkoutSet } from '@/domain/types'
import { WorkoutTemplate } from '@/store/workoutSlice'
import { ProfileData } from '@/services/storage'

export function usePersist() {
  const sessionsMap = useAppSelector((state) => state.workout.sessions)
  const setsMap = useAppSelector((state) => state.workout.sets)
  const templatesMap = useAppSelector((state) => state.workout.templates)
  const activeWorkout = useAppSelector((state) => state.workout.activeWorkout)
  const loaded = useAppSelector((state) => state.workout.loaded)
  const settings = useAppSelector((state) => state.settings)
  const profile = useAppSelector((state) => state.profile.profile)
  const progressPhotosMap = useAppSelector((state) => state.profile.progressPhotos)
  const personalRecordsMap = useAppSelector((state) => state.personalRecords.records)
  const customExercisesMap = useAppSelector((state) => state.workout.customExercises)
  const unlockedAchievements = useAppSelector((state) => state.achievements.unlocked)
  const measurementsMap = useAppSelector((state) => state.measurements.entries)

  // Deleted IDs from all slices
  const workoutDeletedIds = useAppSelector((state) => state.workout.deletedIds)
  const profileDeletedIds = useAppSelector((state) => state.profile.deletedIds)
  const measurementDeletedIds = useAppSelector((state) => state.measurements.deletedIds)

  const didHydrate = useRef(false)

  // Debounced save functions — sessions, sets, and active workout change most frequently
  const debouncedSaveSessions = useMemo(
    () => debounce((s: WorkoutSession[]) => workoutRepo.saveSessions(s), 1000),
    []
  )
  const debouncedSaveSets = useMemo(
    () => debounce((s: WorkoutSet[]) => workoutRepo.saveSets(s), 1000),
    []
  )
  const debouncedSaveActiveWorkout = useMemo(
    () => debounce((w: typeof activeWorkout) => workoutRepo.saveActiveWorkout(w), 1000),
    []
  )
  const debouncedSaveProfile = useMemo(
    () => debounce((data: ProfileData) => profileRepo.save(data), 500),
    []
  )

  // Flush all debounced saves when app goes to background
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'background' || nextState === 'inactive') {
        debouncedSaveSessions.flush()
        debouncedSaveSets.flush()
        debouncedSaveActiveWorkout.flush()
        debouncedSaveProfile.flush()
      }
    })
    return () => subscription.remove()
  }, [debouncedSaveSessions, debouncedSaveSets, debouncedSaveActiveWorkout, debouncedSaveProfile])

  useEffect(() => {
    if (!loaded) return
    if (!didHydrate.current) {
      didHydrate.current = true
      return
    }
    debouncedSaveSessions(Object.values(sessionsMap))
  }, [sessionsMap, loaded, debouncedSaveSessions])

  useEffect(() => {
    if (!loaded) return
    if (!didHydrate.current) return
    debouncedSaveSets(Object.values(setsMap))
  }, [setsMap, loaded, debouncedSaveSets])

  useEffect(() => {
    if (!loaded) return
    if (!didHydrate.current) return
    workoutRepo.saveTemplates(Object.values(templatesMap))
  }, [templatesMap, loaded])

  useEffect(() => {
    if (!loaded) return
    if (!didHydrate.current) return
    settingsRepo.save(settings)
  }, [settings, loaded])

  useEffect(() => {
    if (!loaded) return
    if (!didHydrate.current) return
    debouncedSaveProfile({ profile, progressPhotos: Object.values(progressPhotosMap) })
  }, [profile, progressPhotosMap, loaded, debouncedSaveProfile])

  useEffect(() => {
    if (!loaded) return
    if (!didHydrate.current) return
    debouncedSaveActiveWorkout(activeWorkout)
  }, [activeWorkout, loaded, debouncedSaveActiveWorkout])

  useEffect(() => {
    if (!loaded) return
    if (!didHydrate.current) return
    prRepo.save(Object.values(personalRecordsMap))
  }, [personalRecordsMap, loaded])

  useEffect(() => {
    if (!loaded) return
    if (!didHydrate.current) return
    exerciseRepo.saveCustom(Object.values(customExercisesMap))
  }, [customExercisesMap, loaded])

  useEffect(() => {
    if (!loaded) return
    if (!didHydrate.current) return
    achievementRepo.save(unlockedAchievements)
  }, [unlockedAchievements, loaded])

  useEffect(() => {
    if (!loaded) return
    if (!didHydrate.current) return
    measurementRepo.save(Object.values(measurementsMap))
  }, [measurementsMap, loaded])

  // Persist deleted IDs
  useEffect(() => {
    if (!loaded) return
    if (!didHydrate.current) return
    deletedIdsRepo.save({
      workout: workoutDeletedIds,
      profile: profileDeletedIds,
      measurements: measurementDeletedIds,
    })
  }, [workoutDeletedIds, profileDeletedIds, measurementDeletedIds, loaded])
}
