export type TemplateLevel = 'beginner' | 'intermediate' | 'advanced'

export type TemplateGoal = 'build-muscle' | 'time-limited' | 'strength-gain'

export type TemplateSplit = 'full-body' | 'upper-lower' | 'ppl'

export type LastSetTechnique = 'straight' | 'dropset' | 'myo-reps' | 'lengthened-partials'

export type TemplateExercise = {
  exerciseId: string
  warmUpSets: number
  workingSets: number
  repsMin: number
  repsMax: number
  earlySetRPE: number
  lastSetRPE: number
  restSeconds: number
  lastSetTechnique?: LastSetTechnique
  substitutionOption1?: string
  substitutionOption2?: string
}

export type TemplateWeek = {
  weekNumber: number
  days: TemplateDay[]
}

export type TemplateDay = {
  dayNumber: number
  name: string
  exercises: TemplateExercise[]
  estimatedTimeMin: number
  estimatedTimeMax: number
}

export type WorkoutTemplate = {
  id: string
  programNumber: number
  name: string
  level: TemplateLevel
  goal: TemplateGoal
  split: TemplateSplit
  frequency: number
  duration: string
  description: string
  weeks: TemplateWeek[]
}
