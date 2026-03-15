import { View, Text, StyleSheet } from 'react-native'
import { useAnalytics } from '../../hooks/useAnalytics'
import { colors, spacing, fontSize } from '@/constants/theme'

export function VolumeOverTimeChart() {
  const { weeklyTotals } = useAnalytics('all')

  const dataWithSets = weeklyTotals.filter((w) => w.totalSets > 0)

  if (dataWithSets.length < 2) {
    return (
      <View style={styles.emptyState}>
        <Text style={styles.emptyText}>Build your training history</Text>
      </View>
    )
  }

  const maxSets = Math.max(...dataWithSets.map((w) => w.totalSets))

  return (
    <View style={styles.container}>
      <View style={styles.chart}>
        {dataWithSets.map((week, index) => {
          const heightPercent = (week.totalSets / maxSets) * 100

          return (
            <View key={week.weekStart} style={styles.barWrapper}>
              <View style={styles.barColumn}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: `${heightPercent}%`,
                      backgroundColor: colors.accent,
                    },
                  ]}
                />
              </View>
              <Text style={styles.label} numberOfLines={1}>
                {week.weekLabel}
              </Text>
            </View>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
    paddingVertical: spacing.md,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 150,
    gap: spacing.xs,
  },
  barWrapper: {
    flex: 1,
    height: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: spacing.xs,
  },
  barColumn: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '100%',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    minHeight: 4,
  },
  label: {
    color: colors.text.muted,
    fontSize: 9,
    transform: [{ rotate: '-45deg' }],
    width: 40,
    textAlign: 'center',
  },
  emptyState: {
    paddingVertical: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
})
