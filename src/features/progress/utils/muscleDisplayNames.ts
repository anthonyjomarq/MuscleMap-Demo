import { MuscleGroup, MuscleState } from '@/types'

export const MUSCLE_DISPLAY_NAMES: Record<MuscleGroup, string> = {
  chest: 'Chest',
  lats: 'Lats',
  rhomboids: 'Rhomboids',
  traps: 'Traps',
  lowerBack: 'Lower Back',
  frontDelts: 'Front Delts',
  sideDelts: 'Side Delts',
  rearDelts: 'Rear Delts',
  biceps: 'Biceps',
  triceps: 'Triceps',
  forearms: 'Forearms',
  abs: 'Abs',
  obliques: 'Obliques',
  glutes: 'Glutes',
  quads: 'Quads',
  hamstrings: 'Hamstrings',
  calves: 'Calves',
}

export const STATE_DISPLAY_NAMES: Record<MuscleState, string> = {
  undertrained: 'Undertrained',
  ready: 'Ready',
  recovering: 'Recovering',
  fatigued: 'Fatigued',
  overreached: 'Overreached',
}

export function getMuscleDisplayName(muscle: MuscleGroup): string {
  return MUSCLE_DISPLAY_NAMES[muscle]
}

export function getStateDisplayName(state: MuscleState): string {
  return STATE_DISPLAY_NAMES[state]
}
