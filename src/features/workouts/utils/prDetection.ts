import { PersonalRecord } from '@/types'

export interface PRCheckResult {
  isPR: boolean
  type?: 'weight' | 'reps'
}

/**
 * Check if a completed set is a personal record
 *
 * Weight PR: Higher weight at the same or higher rep count
 * Reps PR: More reps at the same or higher weight
 */
export function checkForPR(
  exerciseId: string,
  weight: number,
  reps: number,
  existingPRs: PersonalRecord[]
): PRCheckResult {
  // Filter PRs for this exercise
  const exercisePRs = existingPRs.filter((pr) => pr.exerciseId === exerciseId)

  const weightPR = exercisePRs.find((pr) => pr.type === 'weight')
  const repsPR = exercisePRs.find((pr) => pr.type === 'reps')

  // Check for weight PR: higher weight at same or higher reps
  if (!weightPR) {
    // No existing weight PR, this is a new PR if weight > 0
    if (weight > 0 && reps > 0) {
      return { isPR: true, type: 'weight' }
    }
  } else {
    // Compare: new weight must be higher, and reps must be at least the same
    const existingReps = weightPR.reps || 0
    if (weight > weightPR.value && reps >= existingReps) {
      return { isPR: true, type: 'weight' }
    }
    // Also a PR if same weight but more reps
    if (weight === weightPR.value && reps > existingReps) {
      return { isPR: true, type: 'reps' }
    }
  }

  // Check for reps PR: more reps at same or higher weight
  if (!repsPR) {
    // No existing reps PR, but we already checked weight PR above
    // Only return reps PR if there was no weight PR match
    if (weightPR && weight >= weightPR.value && reps > (weightPR.reps || 0)) {
      return { isPR: true, type: 'reps' }
    }
  } else {
    // Compare: more reps at same or higher weight
    const existingWeight = repsPR.weight || 0
    if (reps > repsPR.value && weight >= existingWeight) {
      return { isPR: true, type: 'reps' }
    }
  }

  return { isPR: false }
}

/**
 * Get the best weight PR for an exercise
 */
export function getBestWeightPR(
  exerciseId: string,
  existingPRs: PersonalRecord[]
): PersonalRecord | undefined {
  return existingPRs.find((pr) => pr.exerciseId === exerciseId && pr.type === 'weight')
}

/**
 * Get the best reps PR for an exercise
 */
export function getBestRepsPR(
  exerciseId: string,
  existingPRs: PersonalRecord[]
): PersonalRecord | undefined {
  return existingPRs.find((pr) => pr.exerciseId === exerciseId && pr.type === 'reps')
}
