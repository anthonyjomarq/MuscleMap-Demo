import { View, Text, StyleSheet } from 'react-native'
import { useAnalytics } from '../../hooks/useAnalytics'
import { colors, spacing, fontSize } from '@/constants/theme'

export function MuscleDistributionChart() {
  const { muscleDistribution } = useAnalytics('week')

  const dataWithSets = muscleDistribution.filter((d) => d.sets > 0)

  if (dataWithSets.length === 0) {
    return (
      <View style={styles.emptyState}>
        <Text style={styles.emptyText}>No training data this period</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.legend}>
        {dataWithSets.map((d) => (
          <View key={d.group} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: d.color }]} />
            <View style={styles.legendText}>
              <Text style={styles.groupName}>
                {d.group.charAt(0).toUpperCase() + d.group.slice(1)}
              </Text>
              <Text style={styles.percentage}>{d.percentage}%</Text>
              <Text style={styles.sets}>{d.sets} sets</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
  },
  emptyState: {
    paddingVertical: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
  legend: {
    gap: spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.sm,
    backgroundColor: colors.bg.tertiary,
    borderRadius: 8,
  },
  legendDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  legendText: {
    flex: 1,
  },
  groupName: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  percentage: {
    color: colors.accent,
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  sets: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
})
