import React from 'react'
import { View, Text, Pressable, StyleSheet } from 'react-native'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { WorkoutControlsProps } from './types'

export function WorkoutControls({
  totalCompletedSets,
  onFinish,
  onDiscard,
}: WorkoutControlsProps): React.ReactElement {
  const isFinishDisabled = totalCompletedSets === 0

  return (
    <>
      <View style={styles.actionButtons}>
        <Pressable
          style={styles.discardButton}
          onPress={onDiscard}
          accessibilityLabel="Discard workout"
          accessibilityRole="button"
          accessibilityHint="Double tap to discard all workout progress"
        >
          <Text style={styles.discardButtonText}>Discard Workout</Text>
        </Pressable>
      </View>
      <View style={styles.footer}>
        <Pressable
          style={[styles.finishButton, isFinishDisabled && styles.finishButtonDisabled]}
          onPress={onFinish}
          accessibilityLabel="Finish workout"
          accessibilityRole="button"
          accessibilityState={{ disabled: isFinishDisabled }}
          accessibilityHint={isFinishDisabled ? "Complete at least one set first" : "Double tap to save and finish your workout"}
        >
          <Text style={styles.finishButtonText}>Finish Workout</Text>
        </Pressable>
      </View>
    </>
  )
}

export function DiscardButton({ onDiscard }: { onDiscard: () => void }): React.ReactElement {
  return (
    <View style={styles.actionButtons}>
      <Pressable
        style={styles.discardButton}
        onPress={onDiscard}
        accessibilityLabel="Discard workout"
        accessibilityRole="button"
        accessibilityHint="Double tap to discard all workout progress"
      >
        <Text style={styles.discardButtonText}>Discard Workout</Text>
      </Pressable>
    </View>
  )
}

export function FinishButton({
  totalCompletedSets,
  onFinish,
}: {
  totalCompletedSets: number
  onFinish: () => void
}): React.ReactElement {
  const isFinishDisabled = totalCompletedSets === 0

  return (
    <View style={styles.footer}>
      <Pressable
        style={[styles.finishButton, isFinishDisabled && styles.finishButtonDisabled]}
        onPress={onFinish}
        accessibilityLabel="Finish workout"
        accessibilityRole="button"
        accessibilityState={{ disabled: isFinishDisabled }}
        accessibilityHint={isFinishDisabled ? "Complete at least one set first" : "Double tap to save and finish your workout"}
      >
        <Text style={styles.finishButtonText}>Finish Workout</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  actionButtons: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  discardButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  discardButtonText: {
    color: colors.danger,
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.md,
    backgroundColor: colors.bg.primary,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  finishButton: {
    backgroundColor: colors.accent,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  finishButtonDisabled: {
    opacity: 0.5,
  },
  finishButtonText: {
    color: colors.bg.primary,
    fontSize: fontSize.md,
    fontWeight: '700',
  },
})
