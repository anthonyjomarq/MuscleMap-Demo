import { MuscleId } from '@/types/muscleGroups'

// Map exercise muscle IDs (from exercises.ts) to anatomical SVG muscle IDs
// This allows workout data to be visualized on the anatomy map
export const EXERCISE_TO_ANATOMY_MAP: Record<string, MuscleId[]> = {
  // Chest muscles - specific regions
  chest: ['front-pec-mid', 'front-pec-lower', 'front-pec-upper-left', 'front-pec-upper-right'],
  chestUpper: ['front-pec-upper-left', 'front-pec-upper-right'],
  chestMid: ['front-pec-mid'],
  chestLower: ['front-pec-lower'],

  // Shoulder muscles
  // Note: the SVG anatomy only has a single front-deltoid region per side. Side delts (medial
  // deltoid) are anatomically distinct from front delts but share the same SVG path because the
  // medial head is not visible as a separate region from the front view. This is a visualization
  // limitation — lateral raises and overhead press will both light up the same deltoid area.
  frontDelts: ['front-deltoid-left', 'front-deltoid-right'],
  sideDelts: ['front-deltoid-left', 'front-deltoid-right'],
  rearDelts: ['back-rear-delt-left', 'back-rear-delt-right'],
  shoulders: ['front-deltoid-left', 'front-deltoid-right', 'back-rear-delt-left', 'back-rear-delt-right'],

  // Arm muscles
  biceps: ['front-biceps'],
  triceps: ['front-triceps', 'back-triceps-left', 'back-triceps-right'],
  forearms: ['front-forearm-left', 'front-forearm-right', 'back-forearm', 'back-forearm-right'],

  // Back muscles
  traps: ['front-trapezius', 'back-trapezius'],
  lats: ['back-upper-back', 'back-mid-back'],
  rhomboids: ['back-mid-back', 'back-upper-back'],
  lowerBack: ['back-lower-back'],

  // Core muscles
  abs: ['front-abs'],
  obliques: ['front-obliques', 'front-obliques-2'],
  serratus: ['front-serratus'],

  // Leg muscles
  quads: ['front-quad-center', 'front-quad-outer', 'front-quad-inner'],
  hamstrings: ['back-hamstrings-left', 'back-hamstrings-right'],
  glutes: ['back-glutes', 'back-glutes-2', 'back-glutes-right'],
  calves: ['back-calves-left', 'back-calves-right', 'front-tibialis-left', 'front-tibialis-right'],
  tibialis: ['front-tibialis-left', 'front-tibialis-right'],
  hipFlexors: ['front-tensor-fasciae-latae'],

  // Legacy mappings for backwards compatibility
  chest_upper: ['front-pec-upper-left', 'front-pec-upper-right', 'front-pec-mid'],
  chest_mid: ['front-pec-mid', 'front-pec-lower'],
  chest_lower: ['front-pec-lower'],
  shoulders_front: ['front-deltoid-left', 'front-deltoid-right'],
  shoulders_rear: ['back-rear-delt-left', 'back-rear-delt-right'],
  lower_back: ['back-lower-back'],
  hip_flexors: ['front-tensor-fasciae-latae'],
}

// Legacy map for backwards compatibility with existing BodyMapContainer
export const MUSCLE_TO_SVG_MAP: Record<string, { front: string[]; back: string[] }> = {
  // Chest
  chest_upper: {
    front: ['front-pec-upper-left', 'front-pec-upper-right'],
    back: [],
  },
  chest_mid: {
    front: ['front-pec-mid'],
    back: [],
  },
  chest_lower: {
    front: ['front-pec-lower'],
    back: [],
  },

  // Shoulders
  shoulders_front: {
    front: ['front-deltoid-left', 'front-deltoid-right'],
    back: [],
  },
  shoulders_rear: {
    front: [],
    back: ['back-rear-delt-left', 'back-rear-delt-right'],
  },

  // Arms
  biceps: {
    front: ['front-biceps'],
    back: [],
  },
  triceps: {
    front: ['front-triceps'],
    back: ['back-triceps-left', 'back-triceps-right'],
  },
  forearms: {
    front: ['front-forearm-left', 'front-forearm-right'],
    back: ['back-forearm', 'back-forearm-right'],
  },

  // Back
  traps: {
    front: ['front-trapezius'],
    back: ['back-trapezius'],
  },
  lats: {
    front: [],
    back: ['back-mid-back', 'back-upper-back'],
  },
  lower_back: {
    front: [],
    back: ['back-lower-back'],
  },

  // Core
  abs: {
    front: ['front-abs'],
    back: [],
  },
  obliques: {
    front: ['front-obliques'],
    back: [],
  },
  serratus: {
    front: ['front-serratus'],
    back: [],
  },

  // Legs
  quads: {
    front: ['front-quad-center', 'front-quad-outer', 'front-quad-inner'],
    back: [],
  },
  hamstrings: {
    front: [],
    back: ['back-hamstrings-left', 'back-hamstrings-right'],
  },
  glutes: {
    front: [],
    back: ['back-glutes', 'back-glutes-2', 'back-glutes-right'],
  },
  calves: {
    front: ['front-tibialis-left', 'front-tibialis-right'],
    back: ['back-calves-left', 'back-calves-right'],
  },
  hip_flexors: {
    front: ['front-tensor-fasciae-latae'],
    back: [],
  },
}

// Helper to get anatomical muscle IDs from exercise muscle ID
export function getAnatomyMuscleIds(exerciseMuscleId: string): MuscleId[] {
  return EXERCISE_TO_ANATOMY_MAP[exerciseMuscleId] || []
}

// Helper to get all SVG IDs for a muscle group (legacy)
export function getSVGIdsForMuscle(muscleId: string, side: 'front' | 'back'): string[] {
  const mapping = MUSCLE_TO_SVG_MAP[muscleId]
  if (!mapping) return []
  return mapping[side]
}

// Helper to combine front and back IDs (legacy)
export function getAllSVGIdsForMuscle(muscleId: string): string[] {
  const mapping = MUSCLE_TO_SVG_MAP[muscleId]
  if (!mapping) return []
  return [...mapping.front, ...mapping.back]
}
