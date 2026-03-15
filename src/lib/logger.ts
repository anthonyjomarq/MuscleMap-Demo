export const logger = {
  exerciseLogged: (_data: {
    exerciseName: string
    weight: number
    reps: number
    unit: string
    primaryMuscles: string[]
    secondaryMuscles: string[]
    primaryAnatomy: string[]
    secondaryAnatomy: string[]
  }) => {
    // no-op — dev logging removed for MVP
  },

  debug: (_message: string, ..._args: unknown[]) => {
    // no-op — dev logging removed for MVP
  },

  error: (_message: string, _error?: unknown) => {
    // no-op — dev logging removed for MVP
  },
}
