import { useMemo } from 'react'
import { View, Text, ScrollView, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router, useLocalSearchParams } from 'expo-router'
import { Pressable } from 'react-native'
import { ChevronLeft, Trophy } from 'lucide-react-native'
import { useAppSelector } from '@/store'
import { selectSessionsWithSets, selectPRsArray } from '@/store/selectors'
import { getExerciseById } from '@/data/exercises'
import { getExerciseHistory } from '@/features/workouts/utils/exerciseHistory'
import { parseLocalDate } from '@/lib/dates'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

export default function ExerciseHistory() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const sessions = useAppSelector(selectSessionsWithSets)
  const weightUnit = useAppSelector((state) => state.settings.weightUnit)
  const personalRecords = useAppSelector(selectPRsArray)

  const exercise = useMemo(() => getExerciseById(id || ''), [id])
  const history = useMemo(
    () => getExerciseHistory(id || '', sessions, 5),
    [id, sessions]
  )

  const weightPR = useMemo(
    () => personalRecords.find((pr) => pr.exerciseId === id && pr.type === 'weight'),
    [id, personalRecords]
  )
  const repsPR = useMemo(
    () => personalRecords.find((pr) => pr.exerciseId === id && pr.type === 'reps'),
    [id, personalRecords]
  )

  const formatDate = (dateStr: string) => {
    return parseLocalDate(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const isSetPR = (weight: number, reps: number): boolean => {
    if (weightPR && weight === weightPR.value && weightPR.reps && reps >= weightPR.reps) return true
    if (repsPR && reps === repsPR.value && repsPR.weight && weight >= repsPR.weight) return true
    return false
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.text.primary} />
        </Pressable>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {exercise?.name || 'Exercise History'}
        </Text>
        <View style={styles.backButton} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* PR Summary */}
        {(weightPR || repsPR) && (
          <View style={styles.prSection}>
            <Text style={styles.sectionLabel}>Personal Records</Text>
            <View style={styles.prCards}>
              {weightPR && (
                <View style={styles.prCard}>
                  <Trophy size={16} color={colors.warning} />
                  <Text style={styles.prValue}>
                    {weightPR.value} {weightUnit}
                  </Text>
                  <Text style={styles.prDetail}>
                    {weightPR.reps ? `${weightPR.reps} reps` : 'Weight'}
                  </Text>
                </View>
              )}
              {repsPR && (
                <View style={styles.prCard}>
                  <Trophy size={16} color={colors.warning} />
                  <Text style={styles.prValue}>{repsPR.value} reps</Text>
                  <Text style={styles.prDetail}>
                    {repsPR.weight ? `@ ${repsPR.weight} ${weightUnit}` : 'Reps'}
                  </Text>
                </View>
              )}
            </View>
          </View>
        )}

        {/* History */}
        <Text style={styles.sectionLabel}>Last {history.length} Session{history.length !== 1 ? 's' : ''}</Text>

        {history.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No history yet</Text>
            <Text style={styles.emptySubtext}>
              Complete sets of this exercise to build your history
            </Text>
          </View>
        ) : (
          history.map((entry) => (
            <View key={entry.sessionId} style={styles.sessionCard}>
              <Text style={styles.sessionDate}>{formatDate(entry.date)}</Text>
              <View style={styles.setsList}>
                {entry.sets.map((set, idx) => {
                  const isPR = isSetPR(set.weight, set.reps)
                  return (
                    <View key={idx} style={styles.setRow}>
                      <Text style={styles.setNumber}>{idx + 1}</Text>
                      <Text style={styles.setValue}>
                        {set.weight} {weightUnit} x {set.reps}
                      </Text>
                      {set.rpe && (
                        <Text style={styles.rpeText}>RPE {set.rpe}</Text>
                      )}
                      {isPR && (
                        <Trophy size={14} color={colors.warning} />
                      )}
                    </View>
                  )
                })}
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
    textAlign: 'center',
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    gap: spacing.lg,
    paddingBottom: 100,
  },
  sectionLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  prSection: {
    gap: spacing.sm,
  },
  prCards: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  prCard: {
    flex: 1,
    backgroundColor: colors.warning + '15',
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.warning + '30',
  },
  prValue: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  prDetail: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
  },
  sessionCard: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  sessionDate: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  setsList: {
    gap: spacing.xs,
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.sm,
    gap: spacing.sm,
  },
  setNumber: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    fontWeight: '600',
    width: 24,
  },
  setValue: {
    flex: 1,
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '500',
  },
  rpeText: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    gap: spacing.sm,
  },
  emptyText: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  emptySubtext: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    textAlign: 'center',
  },
})
