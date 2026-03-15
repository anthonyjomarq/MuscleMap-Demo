import { View, Text, StyleSheet } from 'react-native'
import { colors, spacing, fontSize } from '@/constants/theme'

export function CalendarLegend() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Less</Text>
      <View style={styles.squares}>
        <View style={[styles.square, { backgroundColor: colors.bg.tertiary }]} />
        <View style={[styles.square, { backgroundColor: colors.heat[1] }]} />
        <View style={[styles.square, { backgroundColor: colors.heat[2] }]} />
        <View style={[styles.square, { backgroundColor: colors.heat[3] }]} />
        <View style={[styles.square, { backgroundColor: colors.heat[4] }]} />
        <View style={[styles.square, { backgroundColor: colors.heat[5] }]} />
      </View>
      <Text style={styles.label}>More</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
  },
  label: {
    color: colors.text.muted,
    fontSize: 10,
  },
  squares: {
    flexDirection: 'row',
    gap: 4,
  },
  square: {
    width: 12,
    height: 12,
    borderRadius: 3,
  },
})
