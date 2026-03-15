import React from 'react'
import { Pressable, Text, StyleSheet } from 'react-native'
import { Plus } from 'lucide-react-native'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { AddExerciseButtonProps } from './types'

export function AddExerciseButton({ onPress }: AddExerciseButtonProps): React.ReactElement {
  return (
    <Pressable
      style={styles.addExerciseButton}
      onPress={onPress}
      accessibilityLabel="Add exercise to workout"
      accessibilityRole="button"
    >
      <Plus size={20} color={colors.accent} />
      <Text style={styles.addExerciseText}>Add Exercise</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  addExerciseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  addExerciseText: {
    color: colors.accent,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
})
