import { MuscleGroup } from '../types'

type ViewType = 'front' | 'back' | 'both'

interface MuscleDefinition {
  id: MuscleGroup
  name: string
  view: ViewType
}

export const MUSCLES: Record<MuscleGroup, MuscleDefinition> = {
  chest: { id: 'chest', name: 'Chest', view: 'front' },
  frontDelts: { id: 'frontDelts', name: 'Front Delts', view: 'front' },
  sideDelts: { id: 'sideDelts', name: 'Side Delts', view: 'both' },
  rearDelts: { id: 'rearDelts', name: 'Rear Delts', view: 'back' },
  biceps: { id: 'biceps', name: 'Biceps', view: 'front' },
  triceps: { id: 'triceps', name: 'Triceps', view: 'back' },
  forearms: { id: 'forearms', name: 'Forearms', view: 'both' },
  abs: { id: 'abs', name: 'Abs', view: 'front' },
  obliques: { id: 'obliques', name: 'Obliques', view: 'both' },
  lats: { id: 'lats', name: 'Lats', view: 'back' },
  traps: { id: 'traps', name: 'Traps', view: 'back' },
  rhomboids: { id: 'rhomboids', name: 'Rhomboids', view: 'back' },
  lowerBack: { id: 'lowerBack', name: 'Lower Back', view: 'back' },
  glutes: { id: 'glutes', name: 'Glutes', view: 'back' },
  quads: { id: 'quads', name: 'Quads', view: 'front' },
  hamstrings: { id: 'hamstrings', name: 'Hamstrings', view: 'back' },
  calves: { id: 'calves', name: 'Calves', view: 'back' },
}

export const ALL_MUSCLES = Object.values(MUSCLES)

export function getMusclesByView(view: 'front' | 'back'): MuscleDefinition[] {
  return ALL_MUSCLES.filter((m) => m.view === view || m.view === 'both')
}
