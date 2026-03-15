import React from 'react'
import { View, Text, Pressable, StyleSheet } from 'react-native'
import { Plus, Trash2, Link2, Unlink } from 'lucide-react-native'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { ExerciseCardProps } from './types'
import { ExerciseCardHeader } from './ExerciseCardHeader'
import { SetRow } from './SetRow'

export function ExerciseCard({
  exercise,
  exerciseIndex,
  isActive,
  selectionMode,
  isSelected,
  weightUnit,
  rpeTracking,
  plateCalculatorEnabled,
  onDrag,
  onToggleSelection,
  onOpenSubstitution,
  onToggleRestTimer,
  onRemoveExercise,
  onUpdateSet,
  onSetInputBlur,
  onToggleComplete,
  onRemoveWarmupSet,
  onAddSet,
  onRemoveSet,
  onClearAllWarmupSets,
  onRemoveSuperset,
  isInSuperset,
  onShowExerciseInfo,
  onOpenPlateCalculator,
}: ExerciseCardProps): React.ReactElement {
  const hasWarmupSets = exercise.sets.some((s) => s.isWarmup)
  const workingSetCount = exercise.sets.filter((s) => !s.isWarmup).length

  return (
    <View
      style={[
        styles.exerciseCard,
        isActive && styles.exerciseCardDragging,
        selectionMode && isSelected && styles.exerciseCardSelected,
        isInSuperset && styles.exerciseCardSuperset,
      ]}
    >
      {isInSuperset && (
        <View style={styles.supersetBadgeRow}>
          <View style={styles.supersetBadge}>
            <Link2 size={12} color={colors.accent} />
            <Text style={styles.supersetBadgeText}>Superset</Text>
          </View>
          <Pressable
            style={styles.unlinkButton}
            onPress={() => exercise.supersetGroupId && onRemoveSuperset?.(exercise.supersetGroupId)}
            accessibilityLabel="Remove from superset"
            accessibilityRole="button"
          >
            <Unlink size={14} color={colors.text.muted} />
          </Pressable>
        </View>
      )}
      <ExerciseCardHeader
        exerciseId={exercise.exerciseId}
        exerciseName={exercise.exerciseName}
        earlySetRpe={exercise.earlySetRpe}
        lastSetRpe={exercise.lastSetRpe}
        exerciseIndex={exerciseIndex}
        restTimerEnabled={exercise.restTimerEnabled}
        isActive={isActive}
        selectionMode={selectionMode}
        isSelected={isSelected}
        onDrag={onDrag}
        onToggleSelection={onToggleSelection}
        onOpenSubstitution={onOpenSubstitution}
        onToggleRestTimer={onToggleRestTimer}
        onRemoveExercise={onRemoveExercise}
        onShowExerciseInfo={onShowExerciseInfo}
      />

      {!isActive && (
        <View style={styles.setsHeader}>
          <Text style={[styles.setHeaderText, styles.setNumber]}>SET</Text>
          <Text style={[styles.setHeaderText, styles.previousColumn]}>PREVIOUS</Text>
          <Text style={[styles.setHeaderText, styles.inputColumn]}>
            {weightUnit.toUpperCase()}
          </Text>
          <Text style={[styles.setHeaderText, styles.inputColumn]}>REPS</Text>
          {rpeTracking && <Text style={[styles.setHeaderText, styles.rpeColumn]}>RPE</Text>}
          <View style={styles.checkColumn} />
        </View>
      )}

      {!isActive &&
        exercise.sets.map((set, setIndex) => (
          <SetRow
            key={set.id}
            set={set}
            setIndex={setIndex}
            exerciseIndex={exerciseIndex}
            warmupSets={exercise.warmupSets || 0}
            isWarmup={set.isWarmup || false}
            canDelete={set.isWarmup ? exercise.sets.length > 1 : workingSetCount > 1}
            weightUnit={weightUnit}
            rpeTracking={rpeTracking}
            plateCalculatorEnabled={plateCalculatorEnabled}
            onUpdateSet={onUpdateSet}
            onSetInputBlur={onSetInputBlur}
            onToggleComplete={onToggleComplete}
            onRemoveWarmupSet={onRemoveWarmupSet}
            onRemoveSet={onRemoveSet}
            onOpenPlateCalculator={onOpenPlateCalculator}
          />
        ))}

      {!isActive && (
        <View style={styles.setButtonsRow}>
          <Pressable
            style={styles.addSetButton}
            onPress={() => onAddSet(exerciseIndex)}
            accessibilityLabel={`Add set to ${exercise.exerciseName}`}
            accessibilityRole="button"
          >
            <Plus size={16} color={colors.accent} />
            <Text style={styles.addSetText}>Add Set</Text>
          </Pressable>
        </View>
      )}

      {!isActive && hasWarmupSets && (
        <Pressable
          style={styles.clearWarmupButton}
          onPress={() => onClearAllWarmupSets(exerciseIndex)}
          accessibilityLabel={`Clear all warm-up sets from ${exercise.exerciseName}`}
          accessibilityRole="button"
        >
          <Trash2 size={14} color={colors.warning} />
          <Text style={styles.clearWarmupText}>Clear All Warm-up Sets</Text>
        </Pressable>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  exerciseCard: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  exerciseCardDragging: {
    backgroundColor: colors.bg.tertiary,
    borderColor: colors.accent,
    borderWidth: 2,
    opacity: 0.85,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  exerciseCardSelected: {
    borderColor: colors.accent,
    backgroundColor: colors.accent + '08',
  },
  exerciseCardSuperset: {
    borderColor: colors.accent + '60',
    borderLeftWidth: 3,
    borderLeftColor: colors.accent,
  },
  supersetBadgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  supersetBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.accent + '15',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  supersetBadgeText: {
    color: colors.accent,
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  unlinkButton: {
    padding: spacing.xs,
  },
  setsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    marginBottom: spacing.xs,
  },
  setHeaderText: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textAlign: 'center',
  },
  setNumber: {
    width: 40,
  },
  previousColumn: {
    flex: 1,
    textAlign: 'center',
  },
  inputColumn: {
    width: 72,
    textAlign: 'center',
  },
  rpeColumn: {
    width: 52,
    textAlign: 'center',
  },
  checkColumn: {
    width: 48,
  },
  setButtonsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  addSetButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.accent + '40',
    borderStyle: 'dashed',
  },
  addSetText: {
    color: colors.accent,
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  clearWarmupButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    marginTop: spacing.xs,
  },
  clearWarmupText: {
    color: colors.warning,
    fontSize: fontSize.xs,
    fontWeight: '500',
  },
})
