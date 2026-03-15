import { colors } from '@/constants/theme'

export interface IntensityColors {
  0: string
  20: string
  40: string
  60: string
  80: string
  100: string
}

export const INTENSITY_GRADIENT: IntensityColors = {
  0: colors.intensity.none,
  20: colors.intensity.low,
  40: colors.intensity.medium,
  60: colors.intensity.high,
  80: colors.intensity.higher,
  100: colors.intensity.max,
}

export function getIntensityColor(intensity: number, useRecoveryColors = false): string {
  if (!useRecoveryColors) {
    if (intensity === 0) return INTENSITY_GRADIENT[0]
    if (intensity < 20) return INTENSITY_GRADIENT[20]
    if (intensity < 40) return INTENSITY_GRADIENT[40]
    if (intensity < 60) return INTENSITY_GRADIENT[60]
    if (intensity < 80) return INTENSITY_GRADIENT[80]
    return INTENSITY_GRADIENT[100]
  }

  if (intensity === 0) return colors.intensity.none
  if (intensity <= 20) return colors.recovery.undertrained
  if (intensity <= 40) return colors.recovery.ready
  if (intensity <= 60) return colors.recovery.recovering
  if (intensity <= 80) return colors.recovery.fatigued
  return colors.recovery.overreached
}
