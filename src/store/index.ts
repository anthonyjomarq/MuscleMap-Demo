import { configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux'
import workoutReducer from './workoutSlice'
import settingsReducer from './settingsSlice'
import achievementReducer from './achievementSlice'
import premiumReducer from './premiumSlice'
import measurementsReducer from './measurementsSlice'
import profileReducer from './profileSlice'
import prReducer from './prSlice'

export const store = configureStore({
  reducer: {
    workout: workoutReducer,
    settings: settingsReducer,
    achievements: achievementReducer,
    premium: premiumReducer,
    measurements: measurementsReducer,
    profile: profileReducer,
    personalRecords: prReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
