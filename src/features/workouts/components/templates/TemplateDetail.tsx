import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native'
import { WorkoutTemplate } from '@/types/template'
import { EXERCISES } from '@/data/exercises'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { Play } from 'lucide-react-native'

type Props = {
  template: WorkoutTemplate
  onStartWorkout: (dayNumber: number) => void
}

export function TemplateDetail({ template, onStartWorkout }: Props) {
  const getExerciseName = (id: string) => {
    return EXERCISES.find((e) => e.id === id)?.name || 'Unknown Exercise'
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>{template.name}</Text>
        <Text style={styles.description}>{template.description}</Text>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Level</Text>
            <Text style={styles.statValue}>{template.level}</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Frequency</Text>
            <Text style={styles.statValue}>{template.frequency}x/week</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Duration</Text>
            <Text style={styles.statValue}>{template.duration}</Text>
          </View>
        </View>
      </View>

      {template.weeks[0].days.map((day, index) => (
        <View key={day.dayNumber} style={styles.dayCard}>
          <View style={styles.dayHeader}>
            <View>
              <Text style={styles.dayName}>{day.name}</Text>
              <Text style={styles.dayTime}>
                {day.estimatedTimeMin}-{day.estimatedTimeMax} min
              </Text>
            </View>
            <Pressable
              style={styles.startButton}
              onPress={() => onStartWorkout(day.dayNumber)}
            >
              <Play size={16} color={colors.text.primary} fill={colors.accent} />
              <Text style={styles.startButtonText}>Start</Text>
            </Pressable>
          </View>

          <View style={styles.exerciseList}>
            {day.exercises.map((exercise, exerciseIndex) => (
              <View key={exerciseIndex} style={styles.exerciseItem}>
                <Text style={styles.exerciseName}>
                  {getExerciseName(exercise.exerciseId)}
                </Text>
                <Text style={styles.exerciseDetails}>
                  {exercise.workingSets} sets × {exercise.repsMin}-{exercise.repsMax} reps
                  {exercise.lastSetTechnique && ` (${exercise.lastSetTechnique})`}
                </Text>
              </View>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  header: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    color: colors.text.primary,
    fontSize: fontSize.xxl,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  description: {
    color: colors.text.muted,
    fontSize: fontSize.md,
    marginBottom: spacing.lg,
  },
  stats: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  stat: {
    flex: 1,
    backgroundColor: colors.bg.secondary,
    padding: spacing.sm,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  statValue: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  dayCard: {
    margin: spacing.md,
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  dayName: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  dayTime: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    marginTop: 2,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },
  startButtonText: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  exerciseList: {
    padding: spacing.md,
    gap: spacing.sm,
  },
  exerciseItem: {
    paddingVertical: spacing.xs,
  },
  exerciseName: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
    marginBottom: 2,
  },
  exerciseDetails: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
})
