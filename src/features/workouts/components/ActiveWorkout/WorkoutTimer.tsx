import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { Clock } from 'lucide-react-native'
import { colors, spacing, fontSize } from '@/constants/theme'
import { WorkoutStatsProps } from './types'

export function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export function WorkoutStats({
  elapsedTime,
  totalVolume,
  completedSets,
  weightUnit,
  workoutName,
}: WorkoutStatsProps): React.ReactElement {
  return (
    <View style={styles.statsBar}>
      {workoutName ? (
        <Text style={styles.workoutName} numberOfLines={1}>{workoutName}</Text>
      ) : null}
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Clock size={16} color={colors.text.muted} />
          <Text style={styles.statValue}>{formatDuration(elapsedTime)}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Volume</Text>
          <Text style={styles.statValue}>
            {totalVolume.toLocaleString()} {weightUnit}
          </Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Sets</Text>
          <Text style={styles.statValue}>{completedSets}</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  statsBar: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.bg.secondary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  workoutName: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  statLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
  },
  statValue: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
})
