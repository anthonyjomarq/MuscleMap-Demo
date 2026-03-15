import { useState } from 'react'
import { View, Text, Pressable, StyleSheet } from 'react-native'
import { Timer } from 'lucide-react-native'
import { EXERCISES, getExerciseById } from '@/data/exercises'
import { ExerciseSelectEnhanced } from '@/features/exercises/components/ExerciseSelectEnhanced'
import { SetInput } from './SetInput'
import { TodaySets } from './TodaySets'
import { RestTimer } from './RestTimer'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import type { WorkoutSet } from '@/domain/types'

export type WorkoutLoggerProps = {
  todaySets: WorkoutSet[]
  lastWeightForExercise: (exerciseId: string) => number | undefined
  onAddSet: (exerciseId: string, weight: number, reps: number) => void
  onRemoveSet: (setId: string) => void
  weightUnit: 'lbs' | 'kg'
  selectedExerciseId: string | null
  onExerciseChange: (id: string) => void
}

export function WorkoutLogger({
  todaySets,
  lastWeightForExercise,
  onAddSet,
  onRemoveSet,
  weightUnit,
  selectedExerciseId,
  onExerciseChange,
}: WorkoutLoggerProps) {
  const [pickerVisible, setPickerVisible] = useState(false)
  const [timerVisible, setTimerVisible] = useState(false)

  const selectedExercise = selectedExerciseId
    ? getExerciseById(selectedExerciseId)
    : null

  const lastWeight = selectedExerciseId
    ? lastWeightForExercise(selectedExerciseId)
    : undefined

  const handleAddSet = (weight: number, reps: number): void => {
    if (!selectedExerciseId) return
    onAddSet(selectedExerciseId, weight, reps)
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.sectionLabel}>Exercise</Text>
          <Pressable style={styles.timerButton} onPress={() => setTimerVisible(true)}>
            <Timer size={18} color={colors.accent} />
            <Text style={styles.timerButtonText}>Rest Timer</Text>
          </Pressable>
        </View>
        <Pressable
          style={({ pressed }) => [
            styles.exerciseButton,
            pressed && styles.exerciseButtonPressed,
          ]}
          onPress={() => setPickerVisible(true)}
        >
          <Text
            style={[
              styles.exerciseButtonText,
              !selectedExercise && styles.exerciseButtonPlaceholder,
            ]}
          >
            {selectedExercise?.name ?? 'Select Exercise'}
          </Text>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      </View>

      <ExerciseSelectEnhanced
        visible={pickerVisible}
        onSelect={(id) => onExerciseChange(id)}
        onClose={() => setPickerVisible(false)}
      />

      <View style={styles.card}>
        {selectedExercise ? (
          <SetInput
            onAdd={handleAddSet}
            lastWeight={lastWeight}
            weightUnit={weightUnit}
          />
        ) : (
          <Text style={styles.selectPrompt}>Select an exercise above to log sets</Text>
        )}
      </View>

      <TodaySets
        sets={todaySets}
        onRemove={onRemoveSet}
        exercises={EXERCISES}
      />

      <RestTimer
        visible={timerVisible}
        exerciseName={selectedExercise?.name}
        onClose={() => setTimerVisible(false)}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  card: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  timerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    backgroundColor: colors.bg.tertiary,
    borderRadius: 4,
  },
  timerButtonText: {
    color: colors.accent,
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  exerciseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.md,
    padding: spacing.md,
    minHeight: 48,
  },
  exerciseButtonPressed: {
    backgroundColor: colors.border,
  },
  exerciseButtonText: {
    flex: 1,
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '500',
  },
  exerciseButtonPlaceholder: {
    color: colors.text.muted,
  },
  chevron: {
    color: colors.text.muted,
    fontSize: fontSize.xl,
  },
  selectPrompt: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    textAlign: 'center',
    paddingVertical: spacing.md,
  },
})
