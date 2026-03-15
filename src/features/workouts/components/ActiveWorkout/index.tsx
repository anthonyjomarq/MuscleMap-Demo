import React, { useState, useCallback, useEffect, useRef } from 'react'
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native'
import { FlatList } from 'react-native-gesture-handler'
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake'
import DraggableFlatList, { ScaleDecorator, RenderItemParams } from 'react-native-draggable-flatlist'
import { useAppSelector } from '@/store'
import { colors, spacing } from '@/constants/theme'
import { ExerciseSelectEnhanced } from '@/features/exercises/components/ExerciseSelectEnhanced'
import { SubstitutionPicker } from '../SubstitutionPicker'
import { ActiveWorkoutProps, WorkoutExercise } from './types'
import { useActiveWorkout } from './useActiveWorkout'
import { WorkoutStats } from './WorkoutTimer'
import { ExerciseCard } from './ExerciseCard'
import { AddExerciseButton } from './AddExerciseButton'
import { DiscardButton, FinishButton } from './WorkoutControls'
import { SelectionHeader, UndoBanner } from './SupersetGroup'
import { RestTimer } from '../RestTimer'
import { WorkoutNote } from './WorkoutNote'
import { haptics } from '@/lib/haptics'
import { createSupersetGroup, removeSupersetGroup, validateSupersetSelection } from '../../utils/supersetUtils'
import { toast } from '@/lib/toast'
import { ExerciseInfoModal } from '@/features/exercises/components/ExerciseInfoModal'
import { PlateCalculator } from '../PlateCalculator'

const KEEP_AWAKE_TAG = 'active-workout'

export function ActiveWorkout({ onFinish, onDiscard, initialExercises, workoutName }: ActiveWorkoutProps): React.ReactElement {
  const keepAwake = useAppSelector((state) => state.settings.keepAwake)
  const rpeTracking = useAppSelector((state) => state.settings.rpeTracking)
  const plateCalculatorEnabled = useAppSelector((state) => state.settings.plateCalculator)
  const smartSupersetScroll = useAppSelector((state) => state.settings.smartSupersetScroll)
  const flatListRef = useRef<FlatList<WorkoutExercise>>(null)

  const [pickerVisible, setPickerVisible] = useState(false)
  const [substitutionPickerVisible, setSubstitutionPickerVisible] = useState(false)
  const [substitutionExerciseIndex, setSubstitutionExerciseIndex] = useState<number | null>(null)
  const [selectionMode, setSelectionMode] = useState(false)
  const [selectedExercises, setSelectedExercises] = useState<number[]>([])
  const [exerciseInfoTarget, setExerciseInfoTarget] = useState<{ id: string; name: string } | null>(null)
  const [plateCalcWeight, setPlateCalcWeight] = useState<number | null>(null)
  const [restExerciseName, setRestExerciseName] = useState<string | undefined>(undefined)

  const workout = useActiveWorkout({ initialExercises, onFinish, onDiscard })

  useEffect(() => {
    if (keepAwake) {
      activateKeepAwakeAsync(KEEP_AWAKE_TAG)
    }
    return () => {
      deactivateKeepAwake(KEEP_AWAKE_TAG)
    }
  }, [keepAwake])

  // Smart superset scroll
  useEffect(() => {
    if (!smartSupersetScroll || workout.lastCompletedSupersetIndex === null) return

    const completedExercise = workout.exercises[workout.lastCompletedSupersetIndex]
    if (!completedExercise?.supersetGroupId) {
      workout.clearLastCompletedSupersetIndex()
      return
    }

    const partnerIndex = workout.exercises.findIndex(
      (ex, i) => i !== workout.lastCompletedSupersetIndex && ex.supersetGroupId === completedExercise.supersetGroupId
    )

    if (partnerIndex >= 0 && flatListRef.current) {
      setTimeout(() => {
        flatListRef.current?.scrollToIndex({ index: partnerIndex, animated: true, viewOffset: 50 })
      }, 300)
    }

    workout.clearLastCompletedSupersetIndex()
  }, [workout.lastCompletedSupersetIndex, smartSupersetScroll])

  const handleShowExerciseInfo = useCallback((exerciseId: string, exerciseName: string) => {
    setExerciseInfoTarget({ id: exerciseId, name: exerciseName })
  }, [])

  const handleOpenPlateCalculator = useCallback((weight: number) => {
    setPlateCalcWeight(weight)
  }, [])

  const handleOpenSubstitution = useCallback((exerciseIndex: number) => {
    setSubstitutionExerciseIndex(exerciseIndex)
    setSubstitutionPickerVisible(true)
    haptics.light()
  }, [])

  const handleSubstitute = useCallback((newExerciseName: string) => {
    if (substitutionExerciseIndex !== null) {
      workout.handleSubstitute(substitutionExerciseIndex, newExerciseName)
    }
    setSubstitutionPickerVisible(false)
    setSubstitutionExerciseIndex(null)
  }, [substitutionExerciseIndex, workout])

  const handleToggleSelection = useCallback((exerciseIndex: number) => {
    setSelectedExercises((prev) =>
      prev.includes(exerciseIndex) ? prev.filter((i) => i !== exerciseIndex) : [...prev, exerciseIndex]
    )
    haptics.light()
  }, [])

  const handleCreateSuperset = useCallback(() => {
    const validation = validateSupersetSelection(selectedExercises, workout.exercises)
    if (!validation.valid) {
      toast.error(validation.error || 'Cannot create superset')
      return
    }
    const { updatedExercises } = createSupersetGroup(workout.exercises, selectedExercises[0], selectedExercises[1])
    workout.setExercises(updatedExercises)
    setSelectionMode(false)
    setSelectedExercises([])
    haptics.success()
    toast.success('Superset created')
  }, [selectedExercises, workout])

  const handleRemoveSuperset = useCallback((groupId: string) => {
    const updated = removeSupersetGroup(workout.exercises, groupId)
    workout.setExercises(updated)
    haptics.light()
    toast.success('Superset removed')
  }, [workout])

  const handleAddExercise = useCallback((exerciseId: string) => {
    workout.handleAddExercise(exerciseId)
    setPickerVisible(false)
  }, [workout])

  const renderExerciseCard = useCallback(
    ({ item: exercise, drag, isActive, getIndex }: RenderItemParams<WorkoutExercise>) => {
      const exerciseIndex = getIndex() ?? 0
      return (
        <ScaleDecorator activeScale={0.9}>
          <ExerciseCard
            exercise={exercise}
            exerciseIndex={exerciseIndex}
            isActive={isActive}
            selectionMode={selectionMode}
            isSelected={selectedExercises.includes(exerciseIndex)}
            weightUnit={workout.weightUnit}
            rpeTracking={rpeTracking}
            plateCalculatorEnabled={plateCalculatorEnabled}
            onDrag={drag}
            onToggleSelection={handleToggleSelection}
            onOpenSubstitution={handleOpenSubstitution}
            onToggleRestTimer={(duration) => {
              setRestExerciseName(exercise.exerciseName)
              workout.handleToggleRestTimer(duration)
            }}
            onRemoveExercise={workout.handleRemoveExercise}
            onUpdateSet={workout.handleUpdateSet}
            onSetInputBlur={workout.handleSetInputBlur}
            onToggleComplete={workout.handleToggleComplete}
            onRemoveWarmupSet={workout.handleRemoveWarmupSet}
            onAddSet={workout.handleAddSet}
            onRemoveSet={workout.handleRemoveSet}
            onClearAllWarmupSets={workout.handleClearAllWarmupSets}
            onRemoveSuperset={handleRemoveSuperset}
            isInSuperset={!!exercise.supersetGroupId}
            onShowExerciseInfo={handleShowExerciseInfo}
            onOpenPlateCalculator={handleOpenPlateCalculator}
          />
        </ScaleDecorator>
      )
    },
    [selectionMode, selectedExercises, workout, rpeTracking, plateCalculatorEnabled, handleToggleSelection, handleOpenSubstitution, handleRemoveSuperset, handleShowExerciseInfo, handleOpenPlateCalculator]
  )

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <WorkoutStats
        elapsedTime={workout.elapsedTime}
        totalVolume={workout.totalVolume}
        completedSets={workout.completedSets}
        weightUnit={workout.weightUnit}
        workoutName={workoutName}
      />

      <View style={styles.listContainer}>
        {selectionMode && (
          <SelectionHeader
            selectedCount={selectedExercises.length}
            onCancel={() => { setSelectionMode(false); setSelectedExercises([]) }}
            onCreateSuperset={handleCreateSuperset}
          />
        )}

        <UndoBanner visible={workout.showUndoBanner} onUndo={workout.handleUndoReorder} />

        <RestTimer
          visible={workout.timerVisible}
          initialTime={workout.activeRestTimer || undefined}
          exerciseName={restExerciseName}
          onClose={() => workout.setTimerVisible(false)}
        />

        <DraggableFlatList
          ref={flatListRef}
          data={workout.exercises}
          keyExtractor={(item) => item.id}
          renderItem={renderExerciseCard}
          onDragBegin={workout.handleDragBegin}
          onDragEnd={workout.handleDragEnd}
          autoscrollThreshold={100}
          autoscrollSpeed={300}
          activationDistance={15}
          dragItemOverflow={true}
          containerStyle={{ flex: 1 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            <View style={styles.listFooter}>
              <WorkoutNote value={workout.workoutNote} onChangeText={workout.setWorkoutNote} />
              <AddExerciseButton onPress={() => setPickerVisible(true)} />
              <DiscardButton onDiscard={workout.handleDiscardWorkout} />
            </View>
          }
        />
      </View>

      <FinishButton
        totalCompletedSets={workout.totalCompletedSets}
        onFinish={workout.handleFinishWorkout}
      />

      <ExerciseSelectEnhanced
        visible={pickerVisible}
        onSelect={handleAddExercise}
        onClose={() => setPickerVisible(false)}
      />


      <SubstitutionPicker
        visible={substitutionPickerVisible}
        exerciseName={substitutionExerciseIndex !== null ? workout.exercises[substitutionExerciseIndex]?.exerciseName || '' : ''}
        suggestedSubstitutions={substitutionExerciseIndex !== null ? workout.exercises[substitutionExerciseIndex]?.substitutions : undefined}
        onSelect={handleSubstitute}
        onClose={() => { setSubstitutionPickerVisible(false); setSubstitutionExerciseIndex(null) }}
      />

      <ExerciseInfoModal
        visible={exerciseInfoTarget !== null}
        exerciseId={exerciseInfoTarget?.id || ''}
        exerciseName={exerciseInfoTarget?.name || ''}
        onClose={() => setExerciseInfoTarget(null)}
      />

      <PlateCalculator
        visible={plateCalcWeight !== null}
        weight={plateCalcWeight || 0}
        unit={workout.weightUnit as 'lbs' | 'kg'}
        onClose={() => setPlateCalcWeight(null)}
      />
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  listContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: 100,
    gap: spacing.md,
  },
  listFooter: {
    gap: spacing.md,
  },
})

export type { WorkoutExercise, ExerciseSet, ActiveWorkoutProps } from './types'
