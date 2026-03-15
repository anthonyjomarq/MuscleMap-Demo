import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type WeightUnit = 'lbs' | 'kg'

export interface SettingsState {
  weightUnit: WeightUnit
  heightUnit: 'cm' | 'imperial'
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

const initialState: SettingsState = {
  weightUnit: 'lbs',
  heightUnit: 'cm',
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

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setWeightUnit(state, action: PayloadAction<WeightUnit>) {
      state.weightUnit = action.payload
    },

    setDefaultRestTime(state, action: PayloadAction<number>) {
      state.defaultRestTime = action.payload
    },

    setSoundEnabled(state, action: PayloadAction<boolean>) {
      state.soundEnabled = action.payload
    },

    setVibrationEnabled(state, action: PayloadAction<boolean>) {
      state.vibrationEnabled = action.payload
    },

    setKeepAwake(state, action: PayloadAction<boolean>) {
      state.keepAwake = action.payload
    },

    setPlateCalculator(state, action: PayloadAction<boolean>) {
      state.plateCalculator = action.payload
    },

    setRpeTracking(state, action: PayloadAction<boolean>) {
      state.rpeTracking = action.payload
    },

    setAutoRestTimer(state, action: PayloadAction<boolean>) {
      state.autoRestTimer = action.payload
    },

    setShowPreviousValues(state, action: PayloadAction<boolean>) {
      state.showPreviousValues = action.payload
    },

    setSmartSupersetScroll(state, action: PayloadAction<boolean>) {
      state.smartSupersetScroll = action.payload
    },

    setInlineTimer(state, action: PayloadAction<boolean>) {
      state.inlineTimer = action.payload
    },

    setCelebratePRs(state, action: PayloadAction<boolean>) {
      state.celebratePRs = action.payload
    },

    setHeightUnit(state, action: PayloadAction<'cm' | 'imperial'>) {
      state.heightUnit = action.payload
    },

    hydrate(state, action: PayloadAction<Partial<SettingsState>>) {
      Object.assign(state, action.payload)
    },
  },
})

export const {
  setWeightUnit,
  setHeightUnit,
  setDefaultRestTime,
  setSoundEnabled,
  setVibrationEnabled,
  setKeepAwake,
  setPlateCalculator,
  setRpeTracking,
  setAutoRestTimer,
  setShowPreviousValues,
  setSmartSupersetScroll,
  setInlineTimer,
  setCelebratePRs,
  hydrate,
} = settingsSlice.actions
export default settingsSlice.reducer
