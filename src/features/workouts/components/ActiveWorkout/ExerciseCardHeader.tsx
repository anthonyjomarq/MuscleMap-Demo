import React from 'react'
import { View, Text, Pressable, StyleSheet, Alert } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { Timer, MoreHorizontal, RefreshCw, GripVertical, Check } from 'lucide-react-native'
import { router } from 'expo-router'
import { colors, spacing, fontSize } from '@/constants/theme'
import { ExerciseCardHeaderProps } from './types'

export function ExerciseCardHeader({
  exerciseId,
  exerciseName,
  earlySetRpe,
  lastSetRpe,
  exerciseIndex,
  restTimerEnabled,
  isActive,
  selectionMode,
  isSelected,
  onDrag,
  onToggleSelection,
  onOpenSubstitution,
  onToggleRestTimer,
  onRemoveExercise,
  onShowExerciseInfo,
}: ExerciseCardHeaderProps): React.ReactElement {
  return (
    <View style={styles.exerciseHeader}>
      <TouchableOpacity
        style={styles.dragHandle}
        onLongPress={onDrag}
        delayLongPress={150}
        disabled={isActive}
        activeOpacity={0.7}
      >
        <GripVertical size={18} color={isActive ? colors.accent : colors.text.muted} />
      </TouchableOpacity>

      {selectionMode && (
        <Pressable
          style={[styles.selectionCheckbox, isSelected && styles.selectionCheckboxSelected]}
          onPress={() => onToggleSelection(exerciseIndex)}
        >
          {isSelected && <Check size={14} color={colors.bg.primary} />}
        </Pressable>
      )}

      <View style={styles.exerciseInfo}>
        <Text style={styles.exerciseName}>{exerciseName}</Text>
        {(earlySetRpe || lastSetRpe) && (
          <Text style={styles.rpeText}>
            RPE {earlySetRpe && lastSetRpe
              ? `${earlySetRpe}-${lastSetRpe}`
              : lastSetRpe || earlySetRpe}
          </Text>
        )}
      </View>

      {!isActive && (
        <View style={styles.exerciseActions}>
          <Pressable
            style={styles.swapButton}
            onPress={() => onOpenSubstitution(exerciseIndex)}
            accessibilityLabel={`Substitute ${exerciseName}`}
            accessibilityRole="button"
          >
            <RefreshCw size={16} color={colors.accent} />
          </Pressable>
          <Pressable
            style={[styles.restTimerToggle, restTimerEnabled && styles.restTimerEnabled]}
            onPress={() => onToggleRestTimer(exerciseIndex)}
            accessibilityLabel={`Rest timer ${restTimerEnabled ? 'enabled' : 'disabled'} for ${exerciseName}`}
            accessibilityRole="switch"
            accessibilityState={{ checked: restTimerEnabled }}
          >
            <Timer size={16} color={restTimerEnabled ? colors.accent : colors.text.muted} />
          </Pressable>
          <Pressable
            style={styles.moreButton}
            onPress={() => {
              Alert.alert(
                exerciseName,
                undefined,
                [
                  {
                    text: 'Exercise Info',
                    onPress: () => onShowExerciseInfo?.(exerciseId, exerciseName),
                  },
                  {
                    text: 'View History',
                    onPress: () => router.push(`/exercise-history/${exerciseId}`),
                  },
                  {
                    text: 'Remove Exercise',
                    style: 'destructive',
                    onPress: () =>
                      Alert.alert(
                        'Remove Exercise',
                        `Remove ${exerciseName} and all its sets?`,
                        [
                          { text: 'Cancel', style: 'cancel' },
                          {
                            text: 'Remove',
                            style: 'destructive',
                            onPress: () => onRemoveExercise(exerciseIndex),
                          },
                        ]
                      ),
                  },
                  { text: 'Cancel', style: 'cancel' },
                ]
              )
            }}
            accessibilityLabel={`More options for ${exerciseName}`}
            accessibilityRole="button"
          >
            <MoreHorizontal size={18} color={colors.text.muted} />
          </Pressable>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  dragHandle: {
    width: 32,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.xs,
  },
  selectionCheckbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  selectionCheckboxSelected: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    color: colors.accent,
    fontSize: fontSize.md,
    fontWeight: '600',
    flex: 1,
  },
  rpeText: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    marginTop: 2,
  },
  exerciseActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  swapButton: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.accent + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  restTimerToggle: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.bg.tertiary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  restTimerEnabled: {
    backgroundColor: colors.accent + '20',
  },
  moreButton: {
    width: 44,
    height: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
