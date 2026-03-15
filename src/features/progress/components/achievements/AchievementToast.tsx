import { useEffect } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, withTiming, runOnJS } from 'react-native-reanimated'
import {
  Target,
  Sunrise,
  Dumbbell,
  Trophy,
  Crown,
  BarChart3,
  TrendingUp,
  Zap,
  Flame,
  Scale,
  Award,
  Star,
  LucideIcon,
} from 'lucide-react-native'
import { Achievement } from '@/types/achievement'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import * as Haptics from 'expo-haptics'

// Map icon names to Lucide components
const ICON_MAP: Record<string, LucideIcon> = {
  Target,
  Sunrise,
  Dumbbell,
  Trophy,
  Crown,
  BarChart3,
  TrendingUp,
  Zap,
  Flame,
  Scale,
  Award,
  Star,
}

type Props = {
  achievement: Achievement | null
  onHide: () => void
}

export function AchievementToast({ achievement, onHide }: Props) {
  const opacity = useSharedValue(0)
  const translateY = useSharedValue(-20)

  useEffect(() => {
    if (achievement) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)

      opacity.value = withTiming(1, { duration: 200 })
      translateY.value = withTiming(0, { duration: 200 })

      const timeout = setTimeout(() => {
        opacity.value = withTiming(0, { duration: 200 }, () => {
          runOnJS(onHide)()
        })
      }, 3000)

      return () => clearTimeout(timeout)
    } else {
      opacity.value = 0
      translateY.value = -20
    }
  }, [achievement])

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }))

  if (!achievement) return null

  const IconComponent = ICON_MAP[achievement.icon] || Target

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <View style={styles.content}>
        <View style={styles.row}>
          <View style={styles.iconContainer}>
            <IconComponent size={28} color={colors.accent} />
          </View>
          <View style={styles.textContent}>
            <Text style={styles.label}>Achievement Unlocked</Text>
            <Text style={styles.name}>{achievement.name}</Text>
          </View>
        </View>
      </View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: spacing.md,
    right: spacing.md,
    zIndex: 9999,
  },
  content: {
    backgroundColor: colors.bg.secondary,
    borderLeftWidth: 3,
    borderLeftColor: colors.accent,
    borderRadius: radius.sm,
    padding: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.accent + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContent: {
    flex: 1,
  },
  label: {
    color: colors.accent,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  name: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
})
