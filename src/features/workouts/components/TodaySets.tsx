import { View, Text, Pressable, StyleSheet } from 'react-native'
import { WorkoutSet, Exercise } from '@/types'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

type Props = {
  sets: WorkoutSet[]
  onRemove: (setId: string) => void
  exercises: Exercise[]
}

type GroupedSets = Map<string, WorkoutSet[]>

function groupByExercise(sets: WorkoutSet[]): GroupedSets {
  const groups: GroupedSets = new Map()
  for (const set of sets) {
    const existing = groups.get(set.exerciseId) ?? []
    groups.set(set.exerciseId, [...existing, set])
  }
  return groups
}

export function TodaySets({ sets, onRemove, exercises }: Props) {
  const exerciseMap = new Map(exercises.map((e) => [e.id, e]))
  const grouped = groupByExercise(sets)

  if (sets.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Today's Sets</Text>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No sets logged yet</Text>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Today's Sets</Text>

      {Array.from(grouped.entries()).map(([exerciseId, exerciseSets]) => {
        const exercise = exerciseMap.get(exerciseId)
        return (
          <View key={exerciseId} style={styles.group}>
            <Text style={styles.exerciseName}>
              {exercise?.name ?? exerciseId}
            </Text>
            {exerciseSets.map((set, index) => (
              <View
                key={set.id}
                style={[
                  styles.setRow,
                  index < exerciseSets.length - 1 && styles.setRowBorder,
                ]}
              >
                <Text style={styles.setNumber}>{index + 1}</Text>
                <Text style={styles.setText}>
                  {set.weight} × {set.reps}
                </Text>
                <Pressable
                  style={({ pressed }) => [
                    styles.deleteButton,
                    pressed && styles.deleteButtonPressed,
                  ]}
                  onPress={() => onRemove(set.id)}
                  hitSlop={8}
                >
                  <Text style={styles.deleteButtonText}>✕</Text>
                </Pressable>
              </View>
            ))}
          </View>
        )
      })}

      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          {sets.length} {sets.length === 1 ? 'set' : 'sets'} total
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  header: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
  },
  emptyState: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
  group: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  exerciseName: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: '600',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  setRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.bg.tertiary,
  },
  setNumber: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    width: 20,
  },
  setText: {
    flex: 1,
    color: colors.text.primary,
    fontSize: fontSize.md,
  },
  deleteButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
  },
  deleteButtonPressed: {
    backgroundColor: colors.bg.tertiary,
  },
  deleteButtonText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
  summary: {
    paddingTop: spacing.xs,
  },
  summaryText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    textAlign: 'center',
  },
})
