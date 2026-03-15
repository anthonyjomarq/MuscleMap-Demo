import { useState } from 'react'
import { View, StyleSheet, Pressable, Text } from 'react-native'
import { FrontBody } from './FrontBody'
import { BackBody } from './BackBody'
import { MuscleIntensityData } from '@/types/muscleGroups'
import { MuscleGroup } from '@/types'
import { colors, spacing, fontSize } from '@/constants/theme'

type Props = {
  muscleIntensity: MuscleIntensityData
  width?: number
  height?: number
  useRecoveryColors?: boolean
  onMuscleTap?: (muscle: MuscleGroup) => void
}

type ViewMode = 'front' | 'back'

type TapZone = {
  muscle: MuscleGroup
  top: number
  left: number
  width: number
  height: number
}

// Tap zones as percentages of rendered body dimensions
const FRONT_TAP_ZONES: TapZone[] = [
  { muscle: 'chest', top: 22, left: 32, width: 36, height: 8 },
  { muscle: 'frontDelts', top: 19, left: 24, width: 12, height: 7 },
  { muscle: 'frontDelts', top: 19, left: 64, width: 12, height: 7 },
  { muscle: 'biceps', top: 28, left: 20, width: 10, height: 12 },
  { muscle: 'biceps', top: 28, left: 70, width: 10, height: 12 },
  { muscle: 'abs', top: 30, left: 38, width: 24, height: 16 },
  { muscle: 'obliques', top: 34, left: 30, width: 9, height: 10 },
  { muscle: 'obliques', top: 34, left: 61, width: 9, height: 10 },
  { muscle: 'quads', top: 47, left: 28, width: 16, height: 20 },
  { muscle: 'quads', top: 47, left: 56, width: 16, height: 20 },
  { muscle: 'forearms', top: 40, left: 16, width: 10, height: 14 },
  { muscle: 'forearms', top: 40, left: 74, width: 10, height: 14 },
]

const BACK_TAP_ZONES: TapZone[] = [
  { muscle: 'traps', top: 16, left: 36, width: 28, height: 7 },
  { muscle: 'rearDelts', top: 20, left: 24, width: 12, height: 7 },
  { muscle: 'rearDelts', top: 20, left: 64, width: 12, height: 7 },
  { muscle: 'lats', top: 24, left: 30, width: 14, height: 14 },
  { muscle: 'lats', top: 24, left: 56, width: 14, height: 14 },
  { muscle: 'lowerBack', top: 34, left: 36, width: 28, height: 10 },
  { muscle: 'triceps', top: 27, left: 18, width: 10, height: 12 },
  { muscle: 'triceps', top: 27, left: 72, width: 10, height: 12 },
  { muscle: 'glutes', top: 42, left: 30, width: 40, height: 10 },
  { muscle: 'hamstrings', top: 52, left: 28, width: 16, height: 18 },
  { muscle: 'hamstrings', top: 52, left: 56, width: 16, height: 18 },
  { muscle: 'calves', top: 70, left: 30, width: 14, height: 16 },
  { muscle: 'calves', top: 70, left: 56, width: 14, height: 16 },
]

export function AnatomyMuscleMap({ muscleIntensity, width = 350, height = 700, useRecoveryColors = false, onMuscleTap }: Props) {
  const [viewMode, setViewMode] = useState<ViewMode>('front')

  return (
    <View style={styles.container}>
      {/* Tab selector */}
      <View style={styles.tabContainer}>
        <Pressable
          style={[styles.tab, viewMode === 'front' && styles.tabActive]}
          onPress={() => setViewMode('front')}
        >
          <Text style={[styles.tabText, viewMode === 'front' && styles.tabTextActive]}>
            Front
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tab, viewMode === 'back' && styles.tabActive]}
          onPress={() => setViewMode('back')}
        >
          <Text style={[styles.tabText, viewMode === 'back' && styles.tabTextActive]}>
            Back
          </Text>
        </Pressable>
      </View>

      {/* Body view */}
      <View style={[styles.bodyContainer, { width, height }]}>
        {viewMode === 'front' ? (
          <FrontBody muscleIntensity={muscleIntensity} width={width} height={height} useRecoveryColors={useRecoveryColors} />
        ) : (
          <BackBody muscleIntensity={muscleIntensity} width={width} height={height} useRecoveryColors={useRecoveryColors} />
        )}
        {onMuscleTap && (
          <View style={StyleSheet.absoluteFill}>
            {(viewMode === 'front' ? FRONT_TAP_ZONES : BACK_TAP_ZONES).map((zone, i) => (
              <Pressable
                key={`${zone.muscle}-${i}`}
                style={{
                  position: 'absolute',
                  top: `${zone.top}%`,
                  left: `${zone.left}%`,
                  width: `${zone.width}%`,
                  height: `${zone.height}%`,
                }}
                onPress={() => onMuscleTap(zone.muscle)}
              />
            ))}
          </View>
        )}
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        <Text style={styles.legendTitle}>{useRecoveryColors ? 'Recovery Status' : 'Intensity'}</Text>
        {useRecoveryColors ? (
          <>
            <View style={styles.legendRow}>
              <View style={[styles.legendBox, { backgroundColor: colors.intensity.none }]} />
              <Text style={styles.legendText}>Not Trained</Text>
            </View>
            <View style={styles.legendRow}>
              <View style={[styles.legendBox, { backgroundColor: colors.recovery.undertrained }]} />
              <Text style={styles.legendText}>Undertrained</Text>
            </View>
            <View style={styles.legendRow}>
              <View style={[styles.legendBox, { backgroundColor: colors.recovery.ready }]} />
              <Text style={styles.legendText}>Ready</Text>
            </View>
            <View style={styles.legendRow}>
              <View style={[styles.legendBox, { backgroundColor: colors.recovery.recovering }]} />
              <Text style={styles.legendText}>Recovering</Text>
            </View>
            <View style={styles.legendRow}>
              <View style={[styles.legendBox, { backgroundColor: colors.recovery.fatigued }]} />
              <Text style={styles.legendText}>Fatigued</Text>
            </View>
            <View style={styles.legendRow}>
              <View style={[styles.legendBox, { backgroundColor: colors.recovery.overreached }]} />
              <Text style={styles.legendText}>Overreached</Text>
            </View>
          </>
        ) : (
          <>
            <View style={styles.legendRow}>
              <View style={[styles.legendBox, { backgroundColor: colors.intensity.none }]} />
              <Text style={styles.legendText}>None</Text>
            </View>
            <View style={styles.legendRow}>
              <View style={[styles.legendBox, { backgroundColor: colors.intensity.low }]} />
              <Text style={styles.legendText}>Low</Text>
            </View>
            <View style={styles.legendRow}>
              <View style={[styles.legendBox, { backgroundColor: colors.intensity.medium }]} />
              <Text style={styles.legendText}>Medium</Text>
            </View>
            <View style={styles.legendRow}>
              <View style={[styles.legendBox, { backgroundColor: colors.intensity.high }]} />
              <Text style={styles.legendText}>High</Text>
            </View>
            <View style={styles.legendRow}>
              <View style={[styles.legendBox, { backgroundColor: colors.intensity.max }]} />
              <Text style={styles.legendText}>Max</Text>
            </View>
          </>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    borderRadius: 12,
    backgroundColor: colors.bg.secondary,
    padding: 4,
  },
  tab: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xl,
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: colors.accent,
  },
  tabText: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text.muted,
  },
  tabTextActive: {
    color: colors.text.primary,
  },
  bodyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  legend: {
    marginTop: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.bg.secondary,
    borderRadius: 12,
    width: '90%',
  },
  legendTitle: {
    fontSize: fontSize.md,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  legendBox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    marginRight: spacing.sm,
  },
  legendText: {
    fontSize: fontSize.sm,
    color: colors.text.primary,
  },
})
