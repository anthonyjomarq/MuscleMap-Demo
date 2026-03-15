// Core types
export type MuscleGroup =
  | 'chest'
  | 'lats'
  | 'rhomboids'
  | 'traps'
  | 'lowerBack'
  | 'frontDelts'
  | 'sideDelts'
  | 'rearDelts'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'abs'
  | 'obliques'
  | 'glutes'
  | 'quads'
  | 'hamstrings'
  | 'calves'

export type HeatLevel = 0 | 1 | 2 | 3 | 4 | 5

export type MuscleState = 'undertrained' | 'ready' | 'recovering' | 'fatigued' | 'overreached'

export type Rank = 'novice' | 'warrior' | 'gladiator' | 'champion' | 'titan' | 'conqueror' | 'legend' | 'immortal'

export interface RankInfo {
  rank: Rank
  name: string
  minXP: number
  maxXP: number
  color: string
}

export interface XPBreakdown {
  workouts: number
  sets: number
  weeklyBonus: number
  streakMultiplier: number
  total: number
}

export type ExerciseCategory = 'compound' | 'isolation' | 'bodyweight' | 'cardio'

export interface Exercise {
  id: string
  name: string
  category: ExerciseCategory
  primaryMuscles: MuscleGroup[]
  secondaryMuscles: MuscleGroup[]
  description?: string
  instructions?: string[]
  tips?: string[]
  videoUrl?: string
  createdAt?: string
  updatedAt?: string
}

export interface WorkoutSet {
  id: string
  exerciseId: string
  sessionId: string
  weight: number
  reps: number
  rpe?: number
  createdAt: string
  updatedAt: string
}

export interface WorkoutSession {
  id: string
  date: string
  duration: number
  note?: string
  createdAt: string
  updatedAt: string
}

export interface PersonalRecord {
  id: string
  exerciseId: string
  type: 'weight' | 'reps' | 'volume'
  value: number
  reps?: number        // for weight PRs, what rep count
  weight?: number      // for rep PRs, at what weight
  date: string
  sessionId: string
  createdAt: string
  updatedAt: string
}

export interface MuscleVolume {
  muscle: MuscleGroup
  sets: number
  heatLevel: HeatLevel
}

export interface UserStats {
  odometer: number
  weeklyVolume: MuscleVolume[]
  rank: Rank
  streak: number
}

// Joined type for consumers that need sessions with their sets
export type WorkoutSessionWithSets = WorkoutSession & { sets: WorkoutSet[] }

// Re-export from other type files
export * from './achievement'
export * from './muscleGroups'
export * from './template'
