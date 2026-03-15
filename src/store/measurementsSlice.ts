import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type MeasurementEntry = {
  id: string
  date: string
  weight?: number
  bodyFat?: number
  height?: number
  neck?: number
  shoulders?: number
  chest?: number
  leftBicep?: number
  rightBicep?: number
  leftForearm?: number
  rightForearm?: number
  waist?: number
  hips?: number
  leftThigh?: number
  rightThigh?: number
  leftCalf?: number
  rightCalf?: number
  createdAt: string
  updatedAt: string
}

type MeasurementsState = {
  entries: Record<string, MeasurementEntry>
  deletedIds: {
    entries: string[]
  }
}

const initialState: MeasurementsState = {
  entries: {},
  deletedIds: {
    entries: [],
  },
}

const measurementsSlice = createSlice({
  name: 'measurements',
  initialState,
  reducers: {
    addMeasurement: (state, action: PayloadAction<MeasurementEntry>) => {
      state.entries[action.payload.id] = action.payload
    },
    deleteMeasurement: (state, action: PayloadAction<string>) => {
      const id = action.payload
      if (state.entries[id]) {
        delete state.entries[id]
        state.deletedIds.entries.push(id)
      }
    },
    updateMeasurement: (state, action: PayloadAction<MeasurementEntry>) => {
      const id = action.payload.id
      if (state.entries[id]) {
        state.entries[id] = {
          ...action.payload,
          updatedAt: new Date().toISOString(),
        }
      }
    },
    clearMeasurements: (state) => {
      state.entries = {}
    },
    setMeasurements: (state, action: PayloadAction<MeasurementEntry[]>) => {
      state.entries = Object.fromEntries(action.payload.map((e) => [e.id, e]))
    },
  },
})

export const {
  addMeasurement,
  deleteMeasurement,
  updateMeasurement,
  clearMeasurements,
  setMeasurements,
} = measurementsSlice.actions

export default measurementsSlice.reducer
