import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { UnlockedAchievement } from '../types/achievement'

interface AchievementState {
  unlocked: UnlockedAchievement[]
  pendingToast: string | null
}

const initialState: AchievementState = {
  unlocked: [],
  pendingToast: null,
}

const achievementSlice = createSlice({
  name: 'achievements',
  initialState,
  reducers: {
    unlockAchievement(state, action: PayloadAction<string>) {
      const achievementId = action.payload
      const alreadyUnlocked = state.unlocked.some((a) => a.achievementId === achievementId)

      if (!alreadyUnlocked) {
        state.unlocked.push({
          achievementId,
          unlockedAt: new Date().toISOString(),
        })
        state.pendingToast = achievementId
      }
    },

    clearPendingToast(state) {
      state.pendingToast = null
    },

    setUnlockedAchievements(state, action: PayloadAction<UnlockedAchievement[]>) {
      state.unlocked = action.payload
    },

    clearAchievements(state) {
      state.unlocked = []
      state.pendingToast = null
    },
  },
})

export const { unlockAchievement, clearPendingToast, setUnlockedAchievements, clearAchievements } =
  achievementSlice.actions
export default achievementSlice.reducer
