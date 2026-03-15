import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { PersonalRecord } from '../types'

interface PRState {
  records: Record<string, PersonalRecord>
}

const initialState: PRState = {
  records: {},
}

const prSlice = createSlice({
  name: 'personalRecords',
  initialState,
  reducers: {
    addPR(state, action: PayloadAction<PersonalRecord>) {
      // Remove any existing PR of the same type for the same exercise
      for (const [id, pr] of Object.entries(state.records)) {
        if (pr.exerciseId === action.payload.exerciseId && pr.type === action.payload.type) {
          delete state.records[id]
        }
      }
      state.records[action.payload.id] = action.payload
    },

    hydratePRs(state, action: PayloadAction<PersonalRecord[]>) {
      state.records = Object.fromEntries(action.payload.map((pr) => [pr.id, pr]))
    },

    clearPRs(state) {
      state.records = {}
    },
  },
})

export const { addPR, hydratePRs, clearPRs } = prSlice.actions
export default prSlice.reducer
