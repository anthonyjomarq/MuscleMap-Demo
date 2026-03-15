import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { WorkoutSession, WorkoutSet, Exercise } from '../types'
import { generateId } from '@/lib/uuid'

export interface TemplateExercise {
  exerciseId: string
  sets: number
  reps: number
  weight?: number
  warmupSets: number
  workingSets: number
  restSeconds: number
  substitutions?: string[]
}

export interface WorkoutTemplate {
  id: string
  name: string
  exercises: TemplateExercise[]
  createdAt: string
  updatedAt: string
}

// Active workout tracking
export interface ActiveWorkoutExercise {
  exerciseId: string
  exerciseName?: string
  restTimerEnabled?: boolean
  restSeconds?: number
  warmupSets?: number
  supersetGroupId?: string
  sets: Array<{
    weight: number
    reps: number
    completed: boolean
    isWarmup?: boolean
    rpe?: number
  }>
}

export interface ActiveWorkout {
  id: string
  title: string
  exercises: ActiveWorkoutExercise[]
  startedAt: string
  elapsedSeconds: number
  pausedAt?: string
  lastActivityAt: string
}

export interface DeletedIds {
  sessions: string[]
  sets: string[]
  templates: string[]
  customExercises: string[]
}

interface WorkoutState {
  sessions: Record<string, WorkoutSession>
  sets: Record<string, WorkoutSet>
  templates: Record<string, WorkoutTemplate>
  activeWorkout: ActiveWorkout | null
  customExercises: Record<string, Exercise>
  deletedIds: DeletedIds
  loaded: boolean
  selectedExerciseId: string | null
}

const initialState: WorkoutState = {
  sessions: {},
  sets: {},
  templates: {},
  activeWorkout: null,
  customExercises: {},
  deletedIds: {
    sessions: [],
    sets: [],
    templates: [],
    customExercises: [],
  },
  loaded: false,
  selectedExerciseId: null,
}

function getTodayDateString(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function findOrCreateSession(sessions: Record<string, WorkoutSession>, dateOverride?: string): WorkoutSession {
  const date = dateOverride || getTodayDateString()
  const existing = Object.values(sessions).find((s) => s.date === date)
  if (existing) return existing

  const now = new Date().toISOString()
  const newSession: WorkoutSession = {
    id: generateId(),
    date,
    duration: 0,
    createdAt: now,
    updatedAt: now,
  }
  sessions[newSession.id] = newSession
  return newSession
}

const workoutSlice = createSlice({
  name: 'workout',
  initialState,
  reducers: {
    addSet(state, action: PayloadAction<Omit<WorkoutSet, 'id' | 'sessionId' | 'createdAt' | 'updatedAt'> & { date?: string }>) {
      const { date, ...setData } = action.payload
      const session = findOrCreateSession(state.sessions, date)
      session.updatedAt = new Date().toISOString()
      const now = new Date().toISOString()
      const id = generateId()
      state.sets[id] = {
        id,
        sessionId: session.id,
        ...setData,
        createdAt: now,
        updatedAt: now,
      }
    },

    removeSet(state, action: PayloadAction<string>) {
      const id = action.payload
      if (state.sets[id]) {
        const sessionId = state.sets[id].sessionId
        delete state.sets[id]
        state.deletedIds.sets.push(id)
        if (state.sessions[sessionId]) {
          state.sessions[sessionId].updatedAt = new Date().toISOString()
        }
      }
    },

    deleteSession(state, action: PayloadAction<string>) {
      const id = action.payload
      if (state.sessions[id]) {
        // Delete all sets belonging to this session
        for (const setId of Object.keys(state.sets)) {
          if (state.sets[setId].sessionId === id) {
            delete state.sets[setId]
            state.deletedIds.sets.push(setId)
          }
        }
        delete state.sessions[id]
        state.deletedIds.sessions.push(id)
      }
    },

    clearAll(state) {
      state.sessions = {}
      state.sets = {}
      state.templates = {}
    },

    hydrate(state, action: PayloadAction<WorkoutSession[]>) {
      state.sessions = Object.fromEntries(action.payload.map((s) => [s.id, s]))
      state.loaded = true
    },

    hydrateSets(state, action: PayloadAction<WorkoutSet[]>) {
      state.sets = Object.fromEntries(action.payload.map((s) => [s.id, s]))
    },

    addTemplate(state, action: PayloadAction<WorkoutTemplate>) {
      state.templates[action.payload.id] = action.payload
    },

    deleteTemplate(state, action: PayloadAction<string>) {
      const id = action.payload
      if (state.templates[id]) {
        delete state.templates[id]
        state.deletedIds.templates.push(id)
      }
    },

    updateTemplate(state, action: PayloadAction<WorkoutTemplate>) {
      const id = action.payload.id
      if (state.templates[id]) {
        state.templates[id] = {
          ...action.payload,
          updatedAt: new Date().toISOString(),
        }
      }
    },

    duplicateTemplate(state, action: PayloadAction<string>) {
      const template = state.templates[action.payload]
      if (template) {
        const now = new Date().toISOString()
        const newTemplate: WorkoutTemplate = {
          ...template,
          id: generateId(),
          name: `${template.name} (Copy)`,
          createdAt: now,
          updatedAt: now,
        }
        state.templates[newTemplate.id] = newTemplate
      }
    },

    hydrateTemplates(state, action: PayloadAction<WorkoutTemplate[]>) {
      state.templates = Object.fromEntries(action.payload.map((t) => [t.id, t]))
    },

    // Active workout management
    startActiveWorkout(state, action: PayloadAction<{ title: string; exercises: ActiveWorkoutExercise[] }>) {
      const now = new Date().toISOString()
      state.activeWorkout = {
        id: generateId(),
        title: action.payload.title,
        exercises: action.payload.exercises,
        startedAt: now,
        elapsedSeconds: 0,
        lastActivityAt: now,
      }
    },

    pauseActiveWorkout(state) {
      if (state.activeWorkout) {
        const now = new Date().toISOString()
        state.activeWorkout.pausedAt = now
        state.activeWorkout.lastActivityAt = now
      }
    },

    resumeActiveWorkout(state) {
      if (state.activeWorkout) {
        state.activeWorkout.pausedAt = undefined
        state.activeWorkout.lastActivityAt = new Date().toISOString()
      }
    },

    updateActiveWorkout(state, action: PayloadAction<Partial<ActiveWorkout>>) {
      if (state.activeWorkout) {
        state.activeWorkout = {
          ...state.activeWorkout,
          ...action.payload,
          lastActivityAt: new Date().toISOString(),
        }
      }
    },

    clearActiveWorkout(state) {
      state.activeWorkout = null
    },

    hydrateActiveWorkout(state, action: PayloadAction<ActiveWorkout | null>) {
      state.activeWorkout = action.payload
    },

    addSessionNote(state, action: PayloadAction<{ sessionId: string; note: string }>) {
      const session = state.sessions[action.payload.sessionId]
      if (session) {
        session.note = action.payload.note.slice(0, 500)
        session.updatedAt = new Date().toISOString()
      }
    },

    setSessionDuration(state, action: PayloadAction<{ sessionId: string; duration: number }>) {
      const session = state.sessions[action.payload.sessionId]
      if (session) {
        session.duration = action.payload.duration
        session.updatedAt = new Date().toISOString()
      }
    },

    addCustomExercise(state, action: PayloadAction<Exercise>) {
      if (Object.keys(state.customExercises).length >= 5) return
      const now = new Date().toISOString()
      const exercise = {
        ...action.payload,
        createdAt: now,
        updatedAt: now,
      }
      state.customExercises[exercise.id] = exercise
    },

    removeCustomExercise(state, action: PayloadAction<string>) {
      const id = action.payload
      if (state.customExercises[id]) {
        delete state.customExercises[id]
        state.deletedIds.customExercises.push(id)
      }
    },

    hydrateCustomExercises(state, action: PayloadAction<Exercise[]>) {
      state.customExercises = Object.fromEntries(action.payload.map((e) => [e.id, e]))
    },

    hydrateDeletedIds(state, action: PayloadAction<DeletedIds>) {
      state.deletedIds = action.payload
    },

    setSelectedExercise(state, action: PayloadAction<string | null>) {
      state.selectedExerciseId = action.payload
    },
  },
})

export const {
  addSet,
  removeSet,
  deleteSession,
  clearAll,
  hydrate,
  hydrateSets,
  addTemplate,
  deleteTemplate,
  updateTemplate,
  duplicateTemplate,
  hydrateTemplates,
  startActiveWorkout,
  updateActiveWorkout,
  pauseActiveWorkout,
  resumeActiveWorkout,
  clearActiveWorkout,
  hydrateActiveWorkout,
  addSessionNote,
  setSessionDuration,
  addCustomExercise,
  removeCustomExercise,
  hydrateCustomExercises,
  hydrateDeletedIds,
  setSelectedExercise,
} = workoutSlice.actions
export default workoutSlice.reducer
