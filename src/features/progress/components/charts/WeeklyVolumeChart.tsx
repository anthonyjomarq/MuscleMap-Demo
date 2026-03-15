import { View, Text, StyleSheet } from 'react-native'
import { useStats } from '../../hooks/useStats'
import { MUSCLES } from '@/data/muscles'
import { colors, spacing, fontSize } from '@/constants/theme'

export function WeeklyVolumeChart() {
  const { muscleVolumes } = useStats()

  const sortedData = [...muscleVolumes]
    .filter((m) => m.sets > 0)
    .sort((a, b) => b.sets - a.sets)
    .slice(0, 10)

  if (sortedData.length === 0) {
    return (
      <View style={styles.emptyState}>
        <Text style={styles.emptyText}>Log workouts to see volume breakdown</Text>
      </View>
    )
  }

  const maxSets = Math.max(...sortedData.map((m) => m.sets))

  return (
    <View style={styles.container}>
      {sortedData.map((item) => {
        const widthPercent = (item.sets / maxSets) * 100

        return (
          <View key={item.muscle} style={styles.row}>
            <Text style={styles.muscleName}>{MUSCLES[item.muscle].name}</Text>
            <View style={styles.barContainer}>
              <View
                style={[
                  styles.bar,
                  {
                    width: `${widthPercent}%`,
                    backgroundColor: colors.heat[item.heatLevel],
                  },
                ]}
              />
            </View>
            <Text style={styles.value}>{item.sets}</Text>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  muscleName: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    width: 100,
  },
  barContainer: {
    flex: 1,
    height: 24,
    backgroundColor: colors.bg.tertiary,
    borderRadius: 4,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    borderRadius: 4,
  },
  value: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: '600',
    width: 30,
    textAlign: 'right',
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
