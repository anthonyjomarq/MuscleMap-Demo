import { memo } from 'react'
import { Text, StyleSheet, View } from 'react-native'
import Animated, { FadeIn } from 'react-native-reanimated'
import { AnimatedNumber } from './AnimatedNumber'
import { colors, spacing, fontSize, radius } from '../constants/theme'

type Props = {
  label: string
  value: string | number
  suffix?: string
  accent?: boolean
  size?: 'sm' | 'md'
  delay?: number
}

export const StatCard = memo(function StatCard({ label, value, suffix, accent = false, size = 'md', delay = 0 }: Props) {
  const isSmall = size === 'sm'
  const isNumber = typeof value === 'number'

  return (
    <Animated.View
      entering={FadeIn.duration(300).delay(delay)}
      style={[styles.container, isSmall && styles.containerSmall]}
    >
      <Text style={[styles.label, isSmall && styles.labelSmall]}>{label}</Text>
      <View style={styles.valueRow}>
        {isNumber ? (
          <AnimatedNumber
            value={value}
            style={StyleSheet.flatten([
              styles.value,
              isSmall && styles.valueSmall,
              accent && styles.valueAccent,
            ])}
          />
        ) : (
          <Text
            style={[
              styles.value,
              isSmall && styles.valueSmall,
              accent && styles.valueAccent,
            ]}
          >
            {value}
          </Text>
        )}
        {suffix && (
          <Text
            style={[
              styles.suffix,
              isSmall && styles.valueSmall,
              accent && styles.valueAccent,
            ]}
          >
            {' '}{suffix}
          </Text>
        )}
      </View>
    </Animated.View>
  )
})

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  containerSmall: {
    padding: spacing.sm,
  },
  label: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
  },
  labelSmall: {
    fontSize: fontSize.xxs,
    marginBottom: 2,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  value: {
    color: colors.text.primary,
    fontSize: fontSize.xl,
    fontWeight: '700',
  },
  suffix: {
    color: colors.text.primary,
    fontSize: fontSize.xl,
    fontWeight: '700',
  },
  valueSmall: {
    fontSize: fontSize.lg,
  },
  valueAccent: {
    color: colors.accent,
  },
})
