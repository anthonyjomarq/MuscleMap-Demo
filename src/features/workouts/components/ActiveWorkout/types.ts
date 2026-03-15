export interface ExerciseSet {
  id: string
  weight: string
  reps: string
  rpe?: string
  completed: boolean
  previous?: { weight: number; reps: number }
  isWarmup?: boolean
  isPR?: boolean
}

export interface WorkoutExercise {
  id: string
  exerciseId: string
  exerciseName: string
  restTimerEnabled: boolean
  restSeconds: number
  warmupSets?: number
  earlySetRpe?: number
  lastSetRpe?: number
  substitutions?: [string, string]
  supersetGroupId?: string
  sets: ExerciseSet[]
}

export interface ActiveWorkoutProps {
  onFinish: () => void
  onDiscard: () => void
  initialExercises?: WorkoutExercise[]
  workoutName?: string
}

export interface SetRowProps {
  set: ExerciseSet
  setIndex: number
  exerciseIndex: number
  warmupSets: number
  isWarmup: boolean
  canDelete: boolean
  weightUnit: string
  isPR?: boolean
  rpeTracking?: boolean
  plateCalculatorEnabled?: boolean
  onUpdateSet: (exerciseIndex: number, setIndex: number, field: 'weight' | 'reps' | 'rpe', value: string) => void
  onSetInputBlur: (exerciseIndex: number, setIndex: number) => void
  onToggleComplete: (exerciseIndex: number, setIndex: number) => void
  onRemoveWarmupSet: (exerciseIndex: number, setIndex: number) => void
  onRemoveSet?: (exerciseIndex: number, setIndex: number) => void
  onOpenPlateCalculator?: (weight: number) => void
}

export interface ExerciseCardHeaderProps {
  exerciseId: string
  exerciseName: string
  earlySetRpe?: number
  lastSetRpe?: number
  exerciseIndex: number
  restTimerEnabled: boolean
  isActive: boolean
  selectionMode: boolean
  isSelected: boolean
  onDrag: () => void
  onToggleSelection: (index: number) => void
  onOpenSubstitution: (index: number) => void
  onToggleRestTimer: (index: number) => void
  onRemoveExercise: (index: number) => void
  onShowExerciseInfo?: (exerciseId: string, exerciseName: string) => void
}

export interface ExerciseCardProps {
  exercise: WorkoutExercise
  exerciseIndex: number
  isActive: boolean
  selectionMode: boolean
  isSelected: boolean
  weightUnit: string
  rpeTracking?: boolean
  plateCalculatorEnabled?: boolean
  onDrag: () => void
  onToggleSelection: (index: number) => void
  onOpenSubstitution: (index: number) => void
  onToggleRestTimer: (index: number) => void
  onRemoveExercise: (index: number) => void
  onUpdateSet: (exerciseIndex: number, setIndex: number, field: 'weight' | 'reps' | 'rpe', value: string) => void
  onSetInputBlur: (exerciseIndex: number, setIndex: number) => void
  onToggleComplete: (exerciseIndex: number, setIndex: number) => void
  onRemoveWarmupSet: (exerciseIndex: number, setIndex: number) => void
  onAddSet: (exerciseIndex: number) => void
  onRemoveSet: (exerciseIndex: number, setIndex: number) => void
  onClearAllWarmupSets: (exerciseIndex: number) => void
  onRemoveSuperset?: (groupId: string) => void
  isInSuperset?: boolean
  onShowExerciseInfo?: (exerciseId: string, exerciseName: string) => void
  onOpenPlateCalculator?: (weight: number) => void
}

export interface WorkoutTimerProps {
  elapsedTime: number
}

export interface WorkoutControlsProps {
  totalCompletedSets: number
  onFinish: () => void
  onDiscard: () => void
}

export interface AddExerciseButtonProps {
  onPress: () => void
}

export interface SupersetGroupProps {
  selectedCount: number
  onCancel: () => void
  onCreateSuperset: () => void
}

export interface WorkoutStatsProps {
  elapsedTime: number
  totalVolume: number
  completedSets: number
  weightUnit: string
  workoutName?: string
}
