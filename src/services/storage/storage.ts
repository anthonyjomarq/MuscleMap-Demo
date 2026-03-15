import AsyncStorage from '@react-native-async-storage/async-storage'
import { WorkoutSession, WorkoutSet, PersonalRecord, Exercise } from '@/types'
import { WorkoutTemplate, ActiveWorkout, DeletedIds } from '@/store/workoutSlice'
import { UserProfile, ProgressPhoto } from '@/store/profileSlice'
import { UnlockedAchievement } from '@/types/achievement'
import { MeasurementEntry } from '@/store/measurementsSlice'
import { migrate } from './migrations'
import { toast } from '@/lib/toast'
import { Sentry } from '@/services/sentry'

export const SCHEMA_VERSION = 2

const MAX_RETRIES = 3
const RETRY_DELAY = 500

interface VersionedData<T> {
  schemaVersion: number
  data: T
}

export interface StorageResult {
  success: boolean
  error?: string
}

const WORKOUT_KEY = 'musclemap_workouts'
const SETS_KEY = 'musclemap_sets'
const SETTINGS_KEY = 'musclemap_settings'
const TEMPLATES_KEY = 'musclemap_templates'
const PROFILE_KEY = 'musclemap_profile'
const ACTIVE_WORKOUT_KEY = 'musclemap_active_workout'
const PR_KEY = 'musclemap_personal_records'
const CUSTOM_EXERCISES_KEY = 'musclemap_custom_exercises'
const ACHIEVEMENTS_KEY = 'musclemap_achievements'
const MEASUREMENTS_KEY = 'musclemap_measurements'
const DELETED_IDS_KEY = 'musclemap_deleted_ids'

function wrapData<T>(data: T): VersionedData<T> {
  return { schemaVersion: SCHEMA_VERSION, data }
}

export interface UnwrapResult<T> {
  data: T
  schemaVersion: number
}

export function unwrapData<T>(stored: string | null, defaultValue: T): UnwrapResult<T> {
  if (!stored) return { data: defaultValue, schemaVersion: SCHEMA_VERSION }

  try {
    const parsed = JSON.parse(stored)

    if (typeof parsed === 'object' && parsed !== null && 'schemaVersion' in parsed) {
      const versioned = parsed as VersionedData<T>

      if (versioned.schemaVersion === SCHEMA_VERSION) {
        return { data: versioned.data, schemaVersion: versioned.schemaVersion }
      }

      const migrated = migrate(versioned.schemaVersion, SCHEMA_VERSION, versioned.data)
      if (migrated !== null) {
        return { data: migrated as T, schemaVersion: versioned.schemaVersion }
      }

      // Migration missing — keep old data rather than silently resetting
      Sentry.captureException(new Error(`Missing migration from schema ${versioned.schemaVersion} to ${SCHEMA_VERSION}`))
      return { data: versioned.data, schemaVersion: versioned.schemaVersion }
    }

    return { data: defaultValue, schemaVersion: 0 }
  } catch (error) {
    // JSON parse failed — corrupted storage
    Sentry.captureException(error, { extra: { storedLength: stored?.length } })
    return { data: defaultValue, schemaVersion: 0 }
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function withRetry<T>(
  operation: () => Promise<T>,
  showError = true
): Promise<{ success: true; data: T } | { success: false; error: string }> {
  let lastError: Error | null = null

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const data = await operation()
      return { success: true, data }
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err))
      if (attempt < MAX_RETRIES) {
        await delay(RETRY_DELAY)
      }
    }
  }

  const errorMessage = lastError?.message || 'Storage operation failed'
  if (showError) {
    toast.error('Failed to save. Please try again.')
  }
  return { success: false, error: errorMessage }
}

// V1 legacy type — sessions with nested sets (before flatten)
export interface V1WorkoutSession {
  id: string
  date: string
  sets: Array<{ id: string; exerciseId: string; weight: number; reps: number; rpe?: number }>
  duration: number
  note?: string
}

export async function saveWorkouts(sessions: WorkoutSession[]): Promise<StorageResult> {
  const result = await withRetry(() =>
    AsyncStorage.setItem(WORKOUT_KEY, JSON.stringify(wrapData(sessions)))
  )
  return { success: result.success, error: result.success ? undefined : result.error }
}

export async function loadWorkoutsRaw(): Promise<UnwrapResult<unknown[]>> {
  try {
    const data = await AsyncStorage.getItem(WORKOUT_KEY)
    if (data) {
      try {
        JSON.parse(data)
      } catch {
        Sentry.captureException(new Error('Corrupted workout data in AsyncStorage'), {
          extra: { dataLength: data.length, first100: data.slice(0, 100) },
        })
        await AsyncStorage.setItem(WORKOUT_KEY + '_backup', data).catch(() => {})
      }
    }
    return unwrapData(data, [])
  } catch {
    return { data: [], schemaVersion: SCHEMA_VERSION }
  }
}

export async function saveSets(sets: WorkoutSet[]): Promise<StorageResult> {
  const result = await withRetry(() =>
    AsyncStorage.setItem(SETS_KEY, JSON.stringify(wrapData(sets)))
  )
  return { success: result.success, error: result.success ? undefined : result.error }
}

export async function loadSets(): Promise<WorkoutSet[]> {
  try {
    const data = await AsyncStorage.getItem(SETS_KEY)
    return unwrapData(data, []).data
  } catch {
    return []
  }
}

export async function saveTemplates(templates: WorkoutTemplate[]): Promise<StorageResult> {
  const result = await withRetry(() =>
    AsyncStorage.setItem(TEMPLATES_KEY, JSON.stringify(wrapData(templates)))
  )
  return { success: result.success, error: result.success ? undefined : result.error }
}

export async function loadTemplates(): Promise<WorkoutTemplate[]> {
  try {
    const data = await AsyncStorage.getItem(TEMPLATES_KEY)
    return unwrapData(data, []).data
  } catch {
    return []
  }
}

export interface PersistedSettings {
  weightUnit: 'lbs' | 'kg'
  defaultRestTime: number
  soundEnabled: boolean
  vibrationEnabled: boolean
  keepAwake: boolean
  plateCalculator: boolean
  rpeTracking: boolean
  autoRestTimer: boolean
  showPreviousValues: boolean
  smartSupersetScroll: boolean
  inlineTimer: boolean
  celebratePRs: boolean
  updatedAt?: string
}

export const DEFAULT_SETTINGS: PersistedSettings = {
  weightUnit: 'lbs',
  defaultRestTime: 90,
  soundEnabled: true,
  vibrationEnabled: true,
  keepAwake: false,
  plateCalculator: true,
  rpeTracking: false,
  autoRestTimer: false,
  showPreviousValues: true,
  smartSupersetScroll: false,
  inlineTimer: true,
  celebratePRs: true,
}

export async function saveSettings(settings: PersistedSettings): Promise<StorageResult> {
  const result = await withRetry(() =>
    AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(wrapData(settings)))
  )
  return { success: result.success, error: result.success ? undefined : result.error }
}

export async function loadSettings(): Promise<PersistedSettings> {
  try {
    const data = await AsyncStorage.getItem(SETTINGS_KEY)
    const loaded = unwrapData<Partial<PersistedSettings> & { livePersonalRecord?: boolean }>(data, {}).data
    // Backward compat: migrate old livePersonalRecord to celebratePRs
    if (loaded.celebratePRs === undefined && loaded.livePersonalRecord !== undefined) {
      loaded.celebratePRs = loaded.livePersonalRecord
    }
    delete loaded.livePersonalRecord
    return { ...DEFAULT_SETTINGS, ...loaded }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export interface ProfileData {
  profile: UserProfile
  progressPhotos: ProgressPhoto[]
}

export async function saveProfile(data: ProfileData): Promise<StorageResult> {
  const result = await withRetry(() =>
    AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(wrapData(data)))
  )
  return { success: result.success, error: result.success ? undefined : result.error }
}

export async function loadProfile(): Promise<ProfileData | null> {
  try {
    const data = await AsyncStorage.getItem(PROFILE_KEY)
    return unwrapData(data, null).data
  } catch {
    return null
  }
}

export async function saveActiveWorkout(workout: ActiveWorkout | null): Promise<StorageResult> {
  if (workout) {
    const result = await withRetry(() =>
      AsyncStorage.setItem(ACTIVE_WORKOUT_KEY, JSON.stringify(wrapData(workout)))
    )
    return { success: result.success, error: result.success ? undefined : result.error }
  } else {
    const result = await withRetry(() => AsyncStorage.removeItem(ACTIVE_WORKOUT_KEY))
    return { success: result.success, error: result.success ? undefined : result.error }
  }
}

export async function loadActiveWorkout(): Promise<ActiveWorkout | null> {
  try {
    const data = await AsyncStorage.getItem(ACTIVE_WORKOUT_KEY)
    return unwrapData(data, null).data
  } catch {
    return null
  }
}

export async function savePRs(records: PersonalRecord[]): Promise<StorageResult> {
  const result = await withRetry(() =>
    AsyncStorage.setItem(PR_KEY, JSON.stringify(wrapData(records)))
  )
  return { success: result.success, error: result.success ? undefined : result.error }
}

export async function loadPRs(): Promise<PersonalRecord[]> {
  try {
    const data = await AsyncStorage.getItem(PR_KEY)
    return unwrapData(data, []).data
  } catch {
    return []
  }
}

export async function saveCustomExercises(exercises: Exercise[]): Promise<StorageResult> {
  const result = await withRetry(() =>
    AsyncStorage.setItem(CUSTOM_EXERCISES_KEY, JSON.stringify(wrapData(exercises)))
  )
  return { success: result.success, error: result.success ? undefined : result.error }
}

export async function loadCustomExercises(): Promise<Exercise[]> {
  try {
    const data = await AsyncStorage.getItem(CUSTOM_EXERCISES_KEY)
    return unwrapData(data, []).data
  } catch {
    return []
  }
}

export async function saveAchievements(achievements: UnlockedAchievement[]): Promise<StorageResult> {
  const result = await withRetry(() =>
    AsyncStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(wrapData(achievements)))
  )
  return { success: result.success, error: result.success ? undefined : result.error }
}

export async function loadAchievements(): Promise<UnlockedAchievement[]> {
  try {
    const data = await AsyncStorage.getItem(ACHIEVEMENTS_KEY)
    return unwrapData(data, []).data
  } catch {
    return []
  }
}

export async function saveMeasurements(measurements: MeasurementEntry[]): Promise<StorageResult> {
  const result = await withRetry(() =>
    AsyncStorage.setItem(MEASUREMENTS_KEY, JSON.stringify(wrapData(measurements)))
  )
  return { success: result.success, error: result.success ? undefined : result.error }
}

export async function loadMeasurements(): Promise<MeasurementEntry[]> {
  try {
    const data = await AsyncStorage.getItem(MEASUREMENTS_KEY)
    return unwrapData(data, []).data
  } catch {
    return []
  }
}

export interface AllDeletedIds {
  workout: DeletedIds
  profile: { progressPhotos: string[] }
  measurements: { entries: string[] }
}

const DEFAULT_DELETED_IDS: AllDeletedIds = {
  workout: { sessions: [], sets: [], templates: [], customExercises: [] },
  profile: { progressPhotos: [] },
  measurements: { entries: [] },
}

export async function saveDeletedIds(deletedIds: AllDeletedIds): Promise<StorageResult> {
  const result = await withRetry(() =>
    AsyncStorage.setItem(DELETED_IDS_KEY, JSON.stringify(wrapData(deletedIds)))
  )
  return { success: result.success, error: result.success ? undefined : result.error }
}

export async function loadDeletedIds(): Promise<AllDeletedIds> {
  try {
    const data = await AsyncStorage.getItem(DELETED_IDS_KEY)
    return unwrapData(data, DEFAULT_DELETED_IDS).data
  } catch {
    return DEFAULT_DELETED_IDS
  }
}

export async function clearAll(): Promise<StorageResult> {
  const result = await withRetry(() =>
    AsyncStorage.multiRemove([WORKOUT_KEY, SETS_KEY, SETTINGS_KEY, TEMPLATES_KEY, PROFILE_KEY, ACTIVE_WORKOUT_KEY, PR_KEY, CUSTOM_EXERCISES_KEY, ACHIEVEMENTS_KEY, MEASUREMENTS_KEY, DELETED_IDS_KEY])
  )
  return { success: result.success, error: result.success ? undefined : result.error }
}
