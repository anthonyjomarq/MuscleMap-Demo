import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { generateId } from '@/lib/uuid'

export type FitnessGoal = 'lose_fat' | 'build_muscle' | 'maintain' | 'strength' | 'endurance' | 'flexibility'

export interface UserProfile {
  name: string
  avatarUri: string | null
  birthDate: string | null
  height: number | null // in cm
  startingWeight: number | null
  targetWeight: number | null
  fitnessGoals: FitnessGoal[]
  experienceLevel: 'beginner' | 'intermediate' | 'advanced' | null
  updatedAt?: string
}

export interface ProgressPhoto {
  id: string
  uri: string
  date: string
  weight: number | null
  note: string
  tags: ('front' | 'back' | 'side')[]
  createdAt: string
  updatedAt: string
}

interface ProfileState {
  profile: UserProfile
  progressPhotos: Record<string, ProgressPhoto>
  deletedIds: {
    progressPhotos: string[]
  }
}

const initialState: ProfileState = {
  profile: {
    name: '',
    avatarUri: null,
    birthDate: null,
    height: null,
    startingWeight: null,
    targetWeight: null,
    fitnessGoals: [],
    experienceLevel: null,
  },
  progressPhotos: {},
  deletedIds: {
    progressPhotos: [],
  },
}

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    updateProfile(state, action: PayloadAction<Partial<UserProfile>>) {
      state.profile = {
        ...state.profile,
        ...action.payload,
        updatedAt: new Date().toISOString(),
      }
    },

    setAvatar(state, action: PayloadAction<string | null>) {
      state.profile.avatarUri = action.payload
      state.profile.updatedAt = new Date().toISOString()
    },

    addProgressPhoto(state, action: PayloadAction<Omit<ProgressPhoto, 'id' | 'createdAt' | 'updatedAt'>>) {
      const id = generateId()
      const now = new Date().toISOString()
      state.progressPhotos[id] = { id, ...action.payload, createdAt: now, updatedAt: now }
    },

    updateProgressPhoto(state, action: PayloadAction<{ id: string; updates: Partial<Omit<ProgressPhoto, 'id' | 'createdAt'>> }>) {
      const photo = state.progressPhotos[action.payload.id]
      if (photo) {
        state.progressPhotos[action.payload.id] = {
          ...photo,
          ...action.payload.updates,
          updatedAt: new Date().toISOString(),
        }
      }
    },

    deleteProgressPhoto(state, action: PayloadAction<string>) {
      const id = action.payload
      if (state.progressPhotos[id]) {
        delete state.progressPhotos[id]
        state.deletedIds.progressPhotos.push(id)
      }
    },

    hydrateProfile(state, action: PayloadAction<{ profile: UserProfile; progressPhotos: ProgressPhoto[] }>) {
      state.profile = action.payload.profile
      state.progressPhotos = Object.fromEntries(
        action.payload.progressPhotos.map((p) => [p.id, p])
      )
    },

    clearProfile(state) {
      state.profile = initialState.profile
      state.progressPhotos = {}
    },
  },
})

export const {
  updateProfile,
  setAvatar,
  addProgressPhoto,
  updateProgressPhoto,
  deleteProgressPhoto,
  hydrateProfile,
  clearProfile,
} = profileSlice.actions
export default profileSlice.reducer
