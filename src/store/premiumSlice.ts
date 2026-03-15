import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface PremiumState {
  isPremium: boolean
  expiresAt: string | null
  productId: string | null
}

// TODO (Phase 7): Connect to backend subscription validation.
// isPremium is hardcoded to false for MVP. Wire up via RevenueCat or
// Google Play Billing + /user/subscription endpoint when backend is ready.
const initialState: PremiumState = {
  isPremium: false,
  expiresAt: null,
  productId: null,
}

const premiumSlice = createSlice({
  name: 'premium',
  initialState,
  reducers: {
    setPremium(
      state,
      action: PayloadAction<{ isPremium: boolean; expiresAt: string | null; productId: string | null }>
    ) {
      state.isPremium = action.payload.isPremium
      state.expiresAt = action.payload.expiresAt
      state.productId = action.payload.productId
    },

    clearPremium(state) {
      state.isPremium = false
      state.expiresAt = null
      state.productId = null
    },
  },
})

export const { setPremium, clearPremium } = premiumSlice.actions
export default premiumSlice.reducer
