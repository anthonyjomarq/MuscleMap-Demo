import { Modal, View, Text, StyleSheet, Pressable, ScrollView } from 'react-native'
import { X } from 'lucide-react-native'
import { useAppSelector } from '@/store'
import { selectSessionsWithSets } from '@/store/selectors'
import { EXERCISES } from '@/data/exercises'
import { parseLocalDate } from '@/lib/dates'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { Exercise } from '@/types'

type Props = {
  visible: boolean
  date: string
  onClose: () => void
}

export function WorkoutDayModal({ visible, date, onClose }: Props) {
  const sessions = useAppSelector(selectSessionsWithSets)

  const daySessions = sessions.filter((s) => s.date === date)

  const formatDate = (dateStr: string) => {
    const d = parseLocalDate(dateStr)
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
  }

  const getExerciseName = (id: string) => {
    return EXERCISES.find((e: Exercise) => e.id === id)?.name || 'Unknown'
  }

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.title}>{formatDate(date)}</Text>
            <Pressable onPress={onClose} hitSlop={8}>
              <X size={24} color={colors.text.muted} />
            </Pressable>
          </View>

          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {daySessions.length === 0 ? (
              <View style={styles.empty}>
                <Text style={styles.emptyText}>No workouts on this day</Text>
              </View>
            ) : (
              daySessions.map((session) => {
                const groupedSets: Record<string, typeof session.sets> = {}
                for (const set of session.sets) {
                  if (!groupedSets[set.exerciseId]) {
                    groupedSets[set.exerciseId] = []
                  }
                  groupedSets[set.exerciseId].push(set)
                }

                return (
                  <View key={session.id} style={styles.session}>
                    <Text style={styles.sessionTime}>
                      {session.sets.length} {session.sets.length === 1 ? 'set' : 'sets'}
                    </Text>

                    {Object.entries(groupedSets).map(([exerciseId, sets]) => (
                      <View key={exerciseId} style={styles.exercise}>
                        <Text style={styles.exerciseName}>{getExerciseName(exerciseId)}</Text>
                        <View style={styles.sets}>
                          {sets.map((set, setIndex) => (
                            <View key={set.id} style={styles.set}>
                              <Text style={styles.setText}>
                                Set {setIndex + 1}: {set.reps} reps @ {set.weight}kg
                                {set.rpe ? ` @ RPE ${set.rpe}` : ''}
                              </Text>
                            </View>
                          ))}
                        </View>
                      </View>
                    ))}
                  </View>
                )
              })
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: colors.bg.primary,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  content: {
    padding: spacing.lg,
  },
  empty: {
    paddingVertical: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.text.muted,
    fontSize: fontSize.md,
  },
  session: {
    marginBottom: spacing.lg,
    padding: spacing.md,
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sessionTime: {
    color: colors.accent,
    fontSize: fontSize.sm,
    fontWeight: '600',
    marginBottom: spacing.md,
  },
  exercise: {
    marginBottom: spacing.md,
  },
  exerciseName: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  sets: {
    gap: spacing.xs,
  },
  set: {
    paddingVertical: spacing.xs,
  },
  setText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
})
