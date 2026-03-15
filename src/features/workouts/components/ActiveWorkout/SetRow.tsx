import React, { useState } from 'react'
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native'
import { Check, Minus, Trophy, Calculator } from 'lucide-react-native'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { SetRowProps } from './types'

export function SetRow({
  set,
  setIndex,
  exerciseIndex,
  warmupSets,
  isWarmup,
  canDelete,
  weightUnit,
  rpeTracking,
  plateCalculatorEnabled,
  onUpdateSet,
  onSetInputBlur,
  onToggleComplete,
  onRemoveWarmupSet,
  onRemoveSet,
  onOpenPlateCalculator,
}: SetRowProps): React.ReactElement {
  const [isEditing, setIsEditing] = useState(false)
  const workingSetNumber = setIndex + 1 - warmupSets
  const isEditingCompleted = set.completed && isEditing
  const showPRBadge = set.isPR

  return (
    <View
      style={[
        styles.setRow,
        isWarmup && styles.setRowWarmup,
        set.completed && !isWarmup && styles.setRowCompleted,
        set.completed && isWarmup && styles.setRowWarmupCompleted,
        isEditingCompleted && styles.setRowEditing,
      ]}
    >
      {isWarmup && canDelete && (
        <Pressable
          style={styles.warmupDeleteButton}
          onPress={() => onRemoveWarmupSet(exerciseIndex, setIndex)}
          accessibilityLabel={`Delete warm-up set ${setIndex + 1}`}
          accessibilityRole="button"
        >
          <Minus size={14} color={colors.warning} />
        </Pressable>
      )}
      {!isWarmup && canDelete && onRemoveSet && (
        <Pressable
          style={styles.workingSetDeleteButton}
          onPress={() => onRemoveSet(exerciseIndex, setIndex)}
          accessibilityLabel={`Delete set ${workingSetNumber}`}
          accessibilityRole="button"
        >
          <Minus size={14} color={colors.danger} />
        </Pressable>
      )}
      <View style={[styles.setNumberContainer, isWarmup && canDelete && styles.setNumberContainerWarmup]}>
        {isWarmup ? (
          <Text style={[styles.setNumberText, styles.warmupText]}>W</Text>
        ) : (
          <Text style={styles.setNumberText}>{workingSetNumber}</Text>
        )}
      </View>
      <Text style={[styles.previousText, styles.previousColumn, isWarmup && styles.warmupText]}>
        {set.previous ? `${set.previous.weight} × ${set.previous.reps}` : '-'}
      </Text>
      <View style={styles.weightContainer}>
        <TextInput
          style={[
            styles.input,
            styles.weightInput,
            isWarmup && styles.inputWarmup,
            isEditingCompleted && styles.inputEditing,
          ]}
          value={set.weight}
          onChangeText={(v) => onUpdateSet(exerciseIndex, setIndex, 'weight', v)}
          onFocus={() => setIsEditing(true)}
          onBlur={() => {
            setIsEditing(false)
            onSetInputBlur(exerciseIndex, setIndex)
          }}
          keyboardType="decimal-pad"
          placeholder="-"
          placeholderTextColor={colors.text.muted}
        />
        {plateCalculatorEnabled && set.weight && parseFloat(set.weight) > 0 && (
          <Pressable
            style={styles.calcButton}
            onPress={() => onOpenPlateCalculator?.(parseFloat(set.weight))}
            accessibilityLabel="Open plate calculator"
            accessibilityRole="button"
          >
            <Calculator size={14} color={colors.accent} />
          </Pressable>
        )}
      </View>
      <TextInput
        style={[
          styles.input,
          styles.inputColumn,
          isWarmup && styles.inputWarmup,
          isEditingCompleted && styles.inputEditing,
        ]}
        value={set.reps}
        onChangeText={(v) => onUpdateSet(exerciseIndex, setIndex, 'reps', v)}
        onFocus={() => setIsEditing(true)}
        onBlur={() => {
          setIsEditing(false)
          onSetInputBlur(exerciseIndex, setIndex)
        }}
        keyboardType="number-pad"
        placeholder="-"
        placeholderTextColor={colors.text.muted}
      />
      {rpeTracking && !isWarmup && (
        <TextInput
          style={[
            styles.input,
            styles.rpeInput,
            isEditingCompleted && styles.inputEditing,
          ]}
          value={set.rpe || ''}
          onChangeText={(v) => onUpdateSet(exerciseIndex, setIndex, 'rpe', v)}
          onFocus={() => setIsEditing(true)}
          onBlur={() => setIsEditing(false)}
          keyboardType="number-pad"
          placeholder="RPE"
          placeholderTextColor={colors.text.muted}
          maxLength={2}
        />
      )}
      {showPRBadge && (
        <View style={styles.prBadge}>
          <Trophy size={14} color={colors.warning} />
        </View>
      )}
      <Pressable
        style={[
          styles.checkButton,
          isWarmup && styles.checkButtonWarmup,
          set.completed && !isWarmup && styles.checkButtonCompleted,
          set.completed && isWarmup && styles.checkButtonWarmupCompleted,
        ]}
        onPress={() => onToggleComplete(exerciseIndex, setIndex)}
        accessibilityLabel={`${isWarmup ? 'Warm-up' : 'Working'} set ${isWarmup ? setIndex + 1 : workingSetNumber} ${set.completed ? 'completed' : 'not completed'}${showPRBadge ? ', Personal Record' : ''}`}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: set.completed }}
        accessibilityHint="Double tap to mark set as completed"
      >
        <Check
          size={18}
          color={set.completed ? colors.bg.primary : (isWarmup ? colors.warning : colors.text.muted)}
        />
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    marginBottom: spacing.sm,
  },
  setRowCompleted: {
    backgroundColor: colors.success + '15',
  },
  setRowWarmup: {
    backgroundColor: colors.warning + '08',
    borderWidth: 1,
    borderColor: colors.warning + '30',
    borderStyle: 'dashed',
  },
  setRowWarmupCompleted: {
    backgroundColor: colors.warning + '20',
    borderColor: colors.warning + '50',
  },
  setRowEditing: {
    borderWidth: 1,
    borderColor: colors.accent + '60',
  },
  setNumberContainer: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  setNumberContainerWarmup: {
    width: 24,
  },
  warmupDeleteButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.warning + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.xs,
  },
  workingSetDeleteButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.danger + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.xs,
  },
  setNumberText: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '700',
    textAlign: 'center',
  },
  warmupText: {
    color: colors.warning,
  },
  previousColumn: {
    flex: 1,
    textAlign: 'center',
  },
  previousText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    textAlign: 'center',
  },
  weightContainer: {
    width: 72,
    position: 'relative' as const,
  },
  weightInput: {
    width: '100%' as const,
    textAlign: 'center' as const,
  },
  calcButton: {
    position: 'absolute' as const,
    top: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.accent + '20',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  inputColumn: {
    width: 72,
    textAlign: 'center',
  },
  input: {
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
    textAlign: 'center',
    marginHorizontal: 4,
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.border,
  },
  inputWarmup: {
    backgroundColor: colors.warning + '10',
    borderColor: colors.warning + '30',
    borderStyle: 'dashed',
  },
  inputEditing: {
    borderColor: colors.accent,
    backgroundColor: colors.bg.secondary,
  },
  rpeInput: {
    width: 52,
    fontSize: fontSize.sm,
  },
  checkButton: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.bg.tertiary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  checkButtonCompleted: {
    backgroundColor: colors.success,
  },
  checkButtonWarmup: {
    borderColor: colors.warning + '50',
    borderStyle: 'dashed',
  },
  checkButtonWarmupCompleted: {
    backgroundColor: colors.warning,
  },
  prBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.warning + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.xs,
  },
})
