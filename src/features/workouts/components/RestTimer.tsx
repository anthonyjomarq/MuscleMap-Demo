import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, Pressable } from 'react-native'
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated'
import Svg, { Circle } from 'react-native-svg'
import { SkipForward } from 'lucide-react-native'
import { useTimer } from '../hooks/useTimer'
import { haptics } from '@/lib/haptics'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

type Props = {
  visible: boolean
  initialTime?: number
  exerciseName?: string
  onClose: () => void
}

const RING_SIZE = 32
const RING_RADIUS = 13
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

export function RestTimer({ visible, initialTime = 90, exerciseName, onClose }: Props): React.ReactElement | null {
  const { seconds, resetAndStart, isCompleted } = useTimer(initialTime)
  const [currentPreset, setCurrentPreset] = useState(initialTime)

  useEffect(() => {
    if (visible) {
      setCurrentPreset(initialTime)
      resetAndStart(initialTime)
    }
  }, [visible, initialTime])

  // Auto-dismiss 1.5s after completion
  useEffect(() => {
    if (isCompleted) {
      const t = setTimeout(() => onClose(), 1500)
      return () => clearTimeout(t)
    }
  }, [isCompleted, onClose])

  if (!visible) return null

  const progress = currentPreset > 0 ? seconds / currentPreset : 0
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress)

  const formatTime = (s: number): string => {
    const m = Math.floor(s / 60)
    return `${m}:${(s % 60).toString().padStart(2, '0')}`
  }

  return (
    <Animated.View entering={FadeInDown.duration(200)} exiting={FadeOutUp.duration(150)} style={styles.banner}>
      {/* Left: mini arc ring + time */}
      <View style={styles.row}>
        <View style={styles.left}>
          <Svg width={RING_SIZE} height={RING_SIZE}>
            <Circle
              cx={RING_SIZE / 2} cy={RING_SIZE / 2} r={RING_RADIUS}
              fill="none" stroke={colors.bg.tertiary} strokeWidth={4}
            />
            <Circle
              cx={RING_SIZE / 2} cy={RING_SIZE / 2} r={RING_RADIUS}
              fill="none"
              stroke={isCompleted ? colors.success : colors.accent}
              strokeWidth={4}
              strokeDasharray={`${CIRCUMFERENCE}`}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              rotation="-90"
              origin={`${RING_SIZE / 2}, ${RING_SIZE / 2}`}
            />
          </Svg>
          <View>
            <Text style={[styles.timeText, isCompleted && styles.timeComplete]}>
              {isCompleted ? 'Done!' : formatTime(seconds)}
            </Text>
            {exerciseName ? (
              <Text style={styles.exerciseLabel} numberOfLines={1}>Resting · {exerciseName}</Text>
            ) : (
              <Text style={styles.exerciseLabel}>Resting</Text>
            )}
          </View>
        </View>

        {/* Right: skip */}
        <Pressable onPress={onClose} style={styles.skipBtn} hitSlop={8} accessibilityLabel="Skip rest" accessibilityRole="button">
          <SkipForward size={16} color={colors.text.muted} />
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>
      </View>

      {/* Bottom: progress bar */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress * 100}%`, backgroundColor: isCompleted ? colors.success : colors.accent }]} />
      </View>

      {/* Preset chips */}
      <View style={styles.presets}>
        {[60, 90, 120, 180].map((t) => (
          <Pressable
            key={t}
            style={[styles.presetChip, currentPreset === t && styles.presetChipActive]}
            onPress={() => {
              setCurrentPreset(t)
              resetAndStart(t)
              haptics.light()
            }}
            accessibilityLabel={`Set timer to ${t} seconds`}
          >
            <Text style={[styles.presetText, currentPreset === t && styles.presetTextActive]}>
              {t < 120 ? `${t}s` : `${t / 60}m`}
            </Text>
          </Pressable>
        ))}
      </View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.accent + '40',
    padding: spacing.md,
    gap: spacing.sm,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  timeText: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  timeComplete: {
    color: colors.success,
  },
  exerciseLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    marginTop: 1,
  },
  skipBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
    backgroundColor: colors.bg.tertiary,
  },
  skipText: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  progressTrack: {
    height: 3,
    backgroundColor: colors.bg.tertiary,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  presets: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  presetChip: {
    flex: 1,
    paddingVertical: spacing.xs,
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  presetChipActive: {
    backgroundColor: colors.accent + '20',
    borderColor: colors.accent,
  },
  presetText: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  presetTextActive: {
    color: colors.accent,
  },
})
