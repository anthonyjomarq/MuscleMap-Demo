import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { Alert } from 'react-native'
import { useAppSelector, useAppDispatch, store } from '@/store'
import { selectSessionsWithSets, selectCustomExercisesArray, selectPRsArray } from '@/store/selectors'
import { addSet, addSessionNote, setSessionDuration, updateActiveWorkout, clearActiveWorkout, ActiveWorkoutExercise } from '@/store/workoutSlice'
import { addPR } from '@/store/prSlice'
import { findExerciseByName } from '@/data/exercises'
import { getExerciseByIdFromAll } from '@/features/exercises/utils/customExercises'
import { haptics } from '@/lib/haptics'
import { getAnatomyMuscleIds } from '@/features/progress/utils/muscleMappings'
import { logger } from '@/lib/logger'
import { generateId } from '@/lib/uuid'
import { checkForPR } from '../../utils/prDetection'
import { toast } from '@/lib/toast'
import { joinSetsToSessions } from '@/store/selectors'
import { WorkoutExercise, ExerciseSet } from './types'
import type { Exercise } from '@/types'

/** Convert Redux ActiveWorkoutExercise[] → local WorkoutExercise[] (UI format) */
function hydrateExercisesFromRedux(
  reduxExercises: ActiveWorkoutExercise[],
  customExercises: Exercise[],
): WorkoutExercise[] {
  return reduxExercises.map((ex) => {
    const dbExercise = getExerciseByIdFromAll(ex.exerciseId, customExercises)
    return {
      id: generateId(),
      exerciseId: ex.exerciseId,
      exerciseName: ex.exerciseName ?? dbExercise?.name ?? 'Unknown Exercise',
      restTimerEnabled: ex.restTimerEnabled ?? true,
      restSeconds: ex.restSeconds ?? 60,
      warmupSets: ex.warmupSets,
      supersetGroupId: ex.supersetGroupId,
      sets: ex.sets.map((set) => ({
        id: generateId(),
        weight: set.weight ? String(set.weight) : '',
        reps: set.reps ? String(set.reps) : '',
        rpe: set.rpe ? String(set.rpe) : undefined,
        completed: set.completed,
        isWarmup: set.isWarmup,
      })),
    }
  })
}

interface UseActiveWorkoutOptions {
  initialExercises?: WorkoutExercise[]
  onFinish: () => void
  onDiscard: () => void
}

export function useActiveWorkout({ initialExercises, onFinish, onDiscard }: UseActiveWorkoutOptions) {
  const dispatch = useAppDispatch()
  const sessions = useAppSelector(selectSessionsWithSets)
  const customExercises = useAppSelector(selectCustomExercisesArray)
  const weightUnit = useAppSelector((state) => state.settings.weightUnit)
  const defaultRestTime = useAppSelector((state) => state.settings.defaultRestTime)
  const savedActiveWorkout = useAppSelector((state) => state.workout.activeWorkout)
  const personalRecords = useAppSelector(selectPRsArray)
  const celebratePRs = useAppSelector((state) => state.settings.celebratePRs)
  const showPreviousValues = useAppSelector((state) => state.settings.showPreviousValues)
  const autoRestTimer = useAppSelector((state) => state.settings.autoRestTimer)

  // FIX 1: Initialize from Redux state (single source of truth), fall back to prop
  const [exercises, setExercises] = useState<WorkoutExercise[]>(() => {
    if (savedActiveWorkout && savedActiveWorkout.exercises.length > 0) {
      return hydrateExercisesFromRedux(savedActiveWorkout.exercises, customExercises)
    }
    return initialExercises || []
  })
  const previousElapsedMs = (savedActiveWorkout?.elapsedSeconds || 0) * 1000
  const [startTime] = useState(() => Date.now() - previousElapsedMs)
  const [elapsedTime, setElapsedTime] = useState(previousElapsedMs)
  const [timerVisible, setTimerVisible] = useState(false)
  const [activeRestTimer, setActiveRestTimer] = useState<number | null>(null)
  const [previousExerciseOrder, setPreviousExerciseOrder] = useState<WorkoutExercise[] | null>(null)
  const [showUndoBanner, setShowUndoBanner] = useState(false)
  const [workoutNote, setWorkoutNote] = useState('')
  const [lastCompletedSupersetIndex, setLastCompletedSupersetIndex] = useState<number | null>(null)

  // Timer: updates local state every second for display only
  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedTime(Date.now() - startTime)
    }, 1000)
    return () => clearInterval(interval)
  }, [startTime])

  // Persist exercises to Redux immediately when exercises change
  const elapsedTimeRef = useRef(elapsedTime)
  elapsedTimeRef.current = elapsedTime

  useEffect(() => {
    if (exercises.length > 0) {
      const activeWorkoutExercises: ActiveWorkoutExercise[] = exercises.map((ex) => ({
        exerciseId: ex.exerciseId,
        exerciseName: ex.exerciseName,
        restTimerEnabled: ex.restTimerEnabled,
        restSeconds: ex.restSeconds,
        warmupSets: ex.warmupSets,
        supersetGroupId: ex.supersetGroupId,
        sets: ex.sets.map((set) => ({
          weight: parseFloat(set.weight) || 0,
          reps: parseInt(set.reps, 10) || 0,
          completed: set.completed,
          isWarmup: set.isWarmup,
          rpe: set.rpe ? parseInt(set.rpe, 10) : undefined,
        })),
      }))

      dispatch(
        updateActiveWorkout({
          exercises: activeWorkoutExercises,
          elapsedSeconds: Math.floor(elapsedTimeRef.current / 1000),
        })
      )
    }
  }, [exercises, dispatch])

  // Persist elapsed time every 30 seconds (not every second)
  useEffect(() => {
    const interval = setInterval(() => {
      dispatch(
        updateActiveWorkout({
          elapsedSeconds: Math.floor(elapsedTimeRef.current / 1000),
        })
      )
    }, 30000)
    return () => clearInterval(interval)
  }, [dispatch])

  const getPreviousPerformance = useCallback(
    (exerciseId: string, setIndex: number) => {
      if (!showPreviousValues) return undefined
      for (let i = sessions.length - 1; i >= 0; i--) {
        const session = sessions[i]
        const exerciseSets = session.sets.filter((s) => s.exerciseId === exerciseId)
        if (exerciseSets[setIndex]) {
          return { weight: exerciseSets[setIndex].weight, reps: exerciseSets[setIndex].reps }
        }
      }
      return undefined
    },
    [sessions, showPreviousValues]
  )

  const totalVolume = useMemo(() => {
    let volume = 0
    exercises.forEach((ex) => {
      ex.sets.forEach((set) => {
        if (set.completed && set.weight && set.reps && !set.isWarmup) {
          const weight = parseFloat(set.weight)
          const reps = parseInt(set.reps, 10)
          if (!isNaN(weight) && !isNaN(reps)) {
            volume += weight * reps
          }
        }
      })
    })
    return Math.round(volume)
  }, [exercises])

  const completedSets = useMemo(() => {
    return exercises.reduce((acc, ex) => acc + ex.sets.filter((s) => s.completed && !s.isWarmup).length, 0)
  }, [exercises])

  const completedWarmupSets = useMemo(() => {
    return exercises.reduce((acc, ex) => acc + ex.sets.filter((s) => s.completed && s.isWarmup).length, 0)
  }, [exercises])

  const totalCompletedSets = completedSets + completedWarmupSets

  const handleAddExercise = useCallback((exerciseId: string) => {
    const exercise = getExerciseByIdFromAll(exerciseId, customExercises)
    if (!exercise) return

    const newExercise: WorkoutExercise = {
      id: generateId(),
      exerciseId,
      exerciseName: exercise.name,
      restTimerEnabled: false,
      restSeconds: defaultRestTime,
      sets: [
        {
          id: generateId(),
          weight: '',
          reps: '',
          completed: false,
          previous: getPreviousPerformance(exerciseId, 0),
        },
      ],
    }

    setExercises((prev) => [...prev, newExercise])
    haptics.light()
  }, [defaultRestTime, getPreviousPerformance])

  const handleAddSet = useCallback((exerciseIndex: number) => {
    setExercises((prev) => {
      const updated = [...prev]
      const exercise = updated[exerciseIndex]
      const setIndex = exercise.sets.length

      exercise.sets.push({
        id: generateId(),
        weight: '',
        reps: '',
        completed: false,
        previous: getPreviousPerformance(exercise.exerciseId, setIndex),
      })
      return updated
    })
    haptics.light()
  }, [getPreviousPerformance])

  const handleRemoveSet = useCallback((exerciseIndex: number, setIndex: number) => {
    setExercises((prev) => {
      if (prev[exerciseIndex].sets.length <= 1) {
        haptics.error()
        return prev
      }
      const updated = [...prev]
      updated[exerciseIndex].sets.splice(setIndex, 1)
      return updated
    })
    haptics.light()
  }, [])

  const handleRemoveWarmupSet = useCallback((exerciseIndex: number, setIndex: number) => {
    setExercises((prev) => {
      const exercise = prev[exerciseIndex]
      const set = exercise.sets[setIndex]
      if (!set?.isWarmup || exercise.sets.length <= 1) return prev

      const updated = [...prev]
      updated[exerciseIndex].sets.splice(setIndex, 1)
      if (updated[exerciseIndex].warmupSets) {
        updated[exerciseIndex].warmupSets = Math.max(0, (updated[exerciseIndex].warmupSets || 0) - 1)
      }
      return updated
    })
    haptics.light()
  }, [])

  const handleClearAllWarmupSets = useCallback((exerciseIndex: number) => {
    const exercise = exercises[exerciseIndex]
    const warmupSets = exercise.sets.filter((s) => s.isWarmup)
    const workingSets = exercise.sets.filter((s) => !s.isWarmup)

    if (warmupSets.length === 0) {
      Alert.alert('No Warm-up Sets', 'This exercise has no warm-up sets to remove.')
      return
    }

    if (workingSets.length === 0) {
      Alert.alert('Cannot Remove All', 'At least one set must remain.')
      haptics.error()
      return
    }

    Alert.alert(
      'Clear Warm-up Sets',
      `Remove all ${warmupSets.length} warm-up set${warmupSets.length > 1 ? 's' : ''} from ${exercise.exerciseName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: () => {
            setExercises((prev) => {
              const updated = [...prev]
              updated[exerciseIndex].sets = updated[exerciseIndex].sets.filter((s) => !s.isWarmup)
              updated[exerciseIndex].warmupSets = 0
              return updated
            })
            haptics.light()
          },
        },
      ]
    )
  }, [exercises])

  const handleUpdateSet = useCallback((exerciseIndex: number, setIndex: number, field: 'weight' | 'reps' | 'rpe', value: string) => {
    let sanitized = value.replace(/[^0-9.]/g, '')
    const parts = sanitized.split('.')
    if (parts.length > 2) sanitized = parts[0] + '.' + parts.slice(1).join('')
    if (field === 'reps' || field === 'rpe') sanitized = sanitized.replace(/\./g, '')
    if (field === 'rpe') {
      const num = parseInt(sanitized, 10)
      if (!isNaN(num) && num > 10) sanitized = '10'
    }

    setExercises((prev) => {
      const updated = [...prev]
      updated[exerciseIndex].sets[setIndex][field] = sanitized
      return updated
    })
  }, [])

  const checkAndRecordPR = useCallback((exerciseId: string, weight: number, reps: number, isWarmup?: boolean) => {
    // Don't check PRs for warmup sets
    if (isWarmup) return false

    const prResult = checkForPR(exerciseId, weight, reps, personalRecords)
    if (prResult.isPR && prResult.type) {
      // Record the PR
      const now = new Date().toISOString()
      dispatch(addPR({
        id: generateId(),
        exerciseId,
        type: prResult.type,
        value: prResult.type === 'weight' ? weight : reps,
        reps: prResult.type === 'weight' ? reps : undefined,
        weight: prResult.type === 'reps' ? weight : undefined,
        date: now,
        sessionId: savedActiveWorkout?.id || generateId(),
        createdAt: now,
        updatedAt: now,
      }))

      // Show toast if enabled
      if (celebratePRs) {
        toast.success('New PR!')
      }

      return true
    }
    return false
  }, [dispatch, personalRecords, celebratePRs, savedActiveWorkout?.id])

  const handleSetInputBlur = useCallback((exerciseIndex: number, setIndex: number) => {
    setExercises((prev) => {
      const updated = [...prev]
      const exercise = updated[exerciseIndex]
      const set = exercise.sets[setIndex]

      if (!set.completed) {
        const weightVal = parseFloat(set.weight)
        const repsVal = parseInt(set.reps, 10)
        const hasValidWeight = set.weight.trim() !== '' && !isNaN(weightVal) && weightVal > 0
        const hasValidReps = set.reps.trim() !== '' && !isNaN(repsVal) && repsVal > 0

        if (hasValidWeight && hasValidReps) {
          set.completed = true

          // Check for PR
          const isPR = checkAndRecordPR(exercise.exerciseId, weightVal, repsVal, set.isWarmup)
          set.isPR = isPR

          setTimeout(() => {
            haptics.success()
            if (exercise.supersetGroupId) {
              setLastCompletedSupersetIndex(exerciseIndex)
            }
            if (exercise.restTimerEnabled || autoRestTimer) {
              setActiveRestTimer(exercise.restTimerEnabled ? exercise.restSeconds : defaultRestTime)
              setTimerVisible(true)
            }
          }, 0)
        }
      }

      return updated
    })
  }, [checkAndRecordPR, autoRestTimer, defaultRestTime])

  const handleToggleComplete = useCallback((exerciseIndex: number, setIndex: number) => {
    const exercise = exercises[exerciseIndex]
    const set = exercise.sets[setIndex]

    if (!set.completed && (!set.weight || !set.reps)) {
      haptics.error()
      return
    }

    let didComplete = false

    setExercises((prev) => {
      const updated = [...prev]
      const currentExercise = updated[exerciseIndex]
      const currentSet = currentExercise.sets[setIndex]

      // Read wasCompleted from prev state (not stale closure)
      const wasCompleted = currentSet.completed
      currentSet.completed = !currentSet.completed

      if (!wasCompleted && !currentSet.isWarmup) {
        const weightVal = parseFloat(currentSet.weight)
        const repsVal = parseInt(currentSet.reps, 10)
        const isPR = checkAndRecordPR(currentExercise.exerciseId, weightVal, repsVal, currentSet.isWarmup)
        currentSet.isPR = isPR
        didComplete = true
      } else if (wasCompleted) {
        currentSet.isPR = false
        didComplete = false
      }

      return updated
    })

    // Side effects — didComplete is set synchronously by the updater above
    if (didComplete) {
      haptics.success()
      if (exercise.supersetGroupId) {
        setLastCompletedSupersetIndex(exerciseIndex)
      }
      if (exercise.restTimerEnabled || autoRestTimer) {
        setActiveRestTimer(exercise.restTimerEnabled ? exercise.restSeconds : defaultRestTime)
        setTimerVisible(true)
      }
    } else {
      haptics.light()
    }
  }, [exercises, checkAndRecordPR, autoRestTimer, defaultRestTime])

  const handleToggleRestTimer = useCallback((exerciseIndex: number) => {
    setExercises((prev) => {
      const updated = [...prev]
      updated[exerciseIndex].restTimerEnabled = !updated[exerciseIndex].restTimerEnabled
      return updated
    })
  }, [])

  const handleRemoveExercise = useCallback((exerciseIndex: number) => {
    Alert.alert('Remove Exercise', 'Are you sure you want to remove this exercise?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          setExercises((prev) => {
            const updated = [...prev]
            updated.splice(exerciseIndex, 1)
            return updated
          })
          haptics.light()
        },
      },
    ])
  }, [])

  const handleSubstitute = useCallback((exerciseIndex: number, newExerciseName: string) => {
    const newExercise = findExerciseByName(newExerciseName)
    setExercises((prev) => {
      const updated = [...prev]
      updated[exerciseIndex] = {
        ...updated[exerciseIndex],
        exerciseName: newExerciseName,
        exerciseId: newExercise?.id || `substituted-${generateId()}`,
      }
      return updated
    })
    haptics.success()
  }, [])

  const handleDragBegin = useCallback(() => {
    setPreviousExerciseOrder([...exercises])
    setShowUndoBanner(false)
    haptics.medium()
  }, [exercises])

  const handleDragEnd = useCallback(({ data }: { data: WorkoutExercise[] }) => {
    const orderChanged = data.some((item, index) =>
      previousExerciseOrder && previousExerciseOrder[index]?.id !== item.id
    )

    setExercises(data)

    if (orderChanged) {
      setShowUndoBanner(true)
      haptics.success()
      setTimeout(() => setShowUndoBanner(false), 5000)
    }
  }, [previousExerciseOrder])

  const handleUndoReorder = useCallback(() => {
    if (previousExerciseOrder) {
      setExercises(previousExerciseOrder)
      setPreviousExerciseOrder(null)
      setShowUndoBanner(false)
      haptics.light()
    }
  }, [previousExerciseOrder])

  const handleFinishWorkout = useCallback(() => {
    if (totalCompletedSets === 0) {
      Alert.alert('No Sets Completed', 'Complete at least one set before finishing.')
      return
    }

    exercises.forEach((exercise) => {
      exercise.sets.forEach((set) => {
        if (set.completed && set.weight && set.reps) {
          const weight = parseFloat(set.weight)
          const reps = parseInt(set.reps, 10)

          if (isNaN(weight) || isNaN(reps)) return

          let ex = getExerciseByIdFromAll(exercise.exerciseId, customExercises)
          if (!ex) ex = findExerciseByName(exercise.exerciseName)

          const exerciseIdToStore = ex?.id || exercise.exerciseId

          if (ex) {
            const primaryAnatomyMuscles: string[] = []
            const secondaryAnatomyMuscles: string[] = []

            ex.primaryMuscles.forEach((muscle) => {
              primaryAnatomyMuscles.push(...getAnatomyMuscleIds(muscle))
            })
            ex.secondaryMuscles.forEach((muscle) => {
              secondaryAnatomyMuscles.push(...getAnatomyMuscleIds(muscle))
            })

            logger.exerciseLogged({
              exerciseName: ex.name,
              weight,
              reps,
              unit: weightUnit,
              primaryMuscles: ex.primaryMuscles,
              secondaryMuscles: ex.secondaryMuscles,
              primaryAnatomy: primaryAnatomyMuscles,
              secondaryAnatomy: secondaryAnatomyMuscles,
            })
          }

          const rpe = set.rpe ? parseInt(set.rpe, 10) : undefined
          dispatch(addSet({ exerciseId: exerciseIdToStore, weight, reps, rpe: !isNaN(rpe as number) ? rpe : undefined }))
        }
      })
    })

    // Use store.getState() to get the updated sessions after addSet dispatches
    // above (the component-level `sessions` selector is stale)
    const today = new Date()
    const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    const currentSessions = Object.values(store.getState().workout.sessions)
    const session = currentSessions.find((s) => s.date === dateStr)

    if (session) {
      // Save duration
      const durationSeconds = Math.floor(elapsedTime / 1000)
      dispatch(setSessionDuration({ sessionId: session.id, duration: durationSeconds }))

      // Save note if provided
      if (workoutNote.trim()) {
        dispatch(addSessionNote({ sessionId: session.id, note: workoutNote.trim() }))
      }
    }

    dispatch(clearActiveWorkout())
    haptics.success()
    onFinish()
  }, [exercises, totalCompletedSets, weightUnit, workoutNote, elapsedTime, dispatch, onFinish])

  const handleDiscardWorkout = useCallback(() => {
    Alert.alert(
      'Discard Workout',
      'Are you sure you want to discard this workout? All progress will be lost.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Discard',
          style: 'destructive',
          onPress: () => {
            dispatch(clearActiveWorkout())
            haptics.light()
            onDiscard()
          },
        },
      ]
    )
  }, [dispatch, onDiscard])

  return {
    exercises,
    setExercises,
    elapsedTime,
    totalVolume,
    completedSets,
    totalCompletedSets,
    weightUnit,
    timerVisible,
    activeRestTimer,
    showUndoBanner,
    workoutNote,
    setWorkoutNote,
    setTimerVisible,
    handleAddExercise,
    handleAddSet,
    handleRemoveSet,
    handleRemoveWarmupSet,
    handleClearAllWarmupSets,
    handleUpdateSet,
    handleSetInputBlur,
    handleToggleComplete,
    handleToggleRestTimer,
    handleRemoveExercise,
    handleSubstitute,
    handleDragBegin,
    handleDragEnd,
    handleUndoReorder,
    handleFinishWorkout,
    handleDiscardWorkout,
    lastCompletedSupersetIndex,
    clearLastCompletedSupersetIndex: () => setLastCompletedSupersetIndex(null),
  }
}
