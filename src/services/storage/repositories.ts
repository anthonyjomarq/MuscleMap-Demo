import { WorkoutSession, WorkoutSet, PersonalRecord, Exercise } from '@/types'
import { WorkoutTemplate, ActiveWorkout } from '@/store/workoutSlice'
import { UnlockedAchievement } from '@/types/achievement'
import { MeasurementEntry } from '@/store/measurementsSlice'
import {
  saveWorkouts,
  loadWorkoutsRaw,
  saveSets,
  loadSets,
  saveTemplates,
  loadTemplates,
  saveActiveWorkout,
  loadActiveWorkout,
  saveProfile,
  loadProfile,
  saveSettings,
  loadSettings,
  savePRs,
  loadPRs,
  saveCustomExercises,
  loadCustomExercises,
  saveAchievements,
  loadAchievements,
  saveMeasurements,
  loadMeasurements,
  saveDeletedIds,
  loadDeletedIds,
  clearAll,
  StorageResult,
  ProfileData,
  PersistedSettings,
  AllDeletedIds,
  UnwrapResult,
} from './storage'

export interface WorkoutRepository {
  saveSessions(sessions: WorkoutSession[]): Promise<StorageResult>
  loadSessionsRaw(): Promise<UnwrapResult<unknown[]>>
  saveSets(sets: WorkoutSet[]): Promise<StorageResult>
  loadSets(): Promise<WorkoutSet[]>
  saveTemplates(templates: WorkoutTemplate[]): Promise<StorageResult>
  loadTemplates(): Promise<WorkoutTemplate[]>
  saveActiveWorkout(workout: ActiveWorkout | null): Promise<StorageResult>
  loadActiveWorkout(): Promise<ActiveWorkout | null>
}

export interface ProfileRepository {
  save(data: ProfileData): Promise<StorageResult>
  load(): Promise<ProfileData | null>
}

export interface SettingsRepository {
  save(settings: PersistedSettings): Promise<StorageResult>
  load(): Promise<PersistedSettings>
}

export interface PRRepository {
  save(records: PersonalRecord[]): Promise<StorageResult>
  load(): Promise<PersonalRecord[]>
}

export interface ExerciseRepository {
  saveCustom(exercises: Exercise[]): Promise<StorageResult>
  loadCustom(): Promise<Exercise[]>
}

export const workoutRepo: WorkoutRepository = {
  saveSessions: saveWorkouts,
  loadSessionsRaw: loadWorkoutsRaw,
  saveSets,
  loadSets,
  saveTemplates,
  loadTemplates,
  saveActiveWorkout,
  loadActiveWorkout,
}

export const profileRepo: ProfileRepository = {
  save: saveProfile,
  load: loadProfile,
}

export const settingsRepo: SettingsRepository = {
  save: saveSettings,
  load: loadSettings,
}

export const prRepo: PRRepository = {
  save: savePRs,
  load: loadPRs,
}

export const exerciseRepo: ExerciseRepository = {
  saveCustom: saveCustomExercises,
  loadCustom: loadCustomExercises,
}

export interface AchievementRepository {
  save(achievements: UnlockedAchievement[]): Promise<StorageResult>
  load(): Promise<UnlockedAchievement[]>
}

export const achievementRepo: AchievementRepository = {
  save: saveAchievements,
  load: loadAchievements,
}

export interface MeasurementRepository {
  save(measurements: MeasurementEntry[]): Promise<StorageResult>
  load(): Promise<MeasurementEntry[]>
}

export const measurementRepo: MeasurementRepository = {
  save: saveMeasurements,
  load: loadMeasurements,
}

export interface DeletedIdsRepository {
  save(deletedIds: AllDeletedIds): Promise<StorageResult>
  load(): Promise<AllDeletedIds>
}

export const deletedIdsRepo: DeletedIdsRepository = {
  save: saveDeletedIds,
  load: loadDeletedIds,
}

export { clearAll }
