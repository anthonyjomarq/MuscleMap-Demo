// Pre-made workout programs designed for progressive overload and muscle building

export interface ProgramExercise {
  name: string
  sets: number
  warmupSets: number
  workingSets: number
  reps: string
  earlySetRpe?: number
  lastSetRpe?: number
  rpe?: number // deprecated, kept for backwards compatibility
  restSeconds: number
  timeEstimate: number
  substitutions?: [string, string]
  notes?: string
}

export interface Superset {
  type: 'superset'
  exercises: ProgramExercise[]
  restSeconds: number // rest after completing all exercises in superset
  timeEstimate: number // total time for superset
}

export type ProgramItem = ProgramExercise | Superset

export function isSuperset(item: ProgramItem): item is Superset {
  return 'type' in item && item.type === 'superset'
}

export interface ProgramDay {
  name: string
  exercises: ProgramItem[]
  timeEstimate?: number
}

export interface Program {
  id: string
  name: string
  description: string
  frequency: string
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels'
  weeks: number
  timePerSession: number
  days: ProgramDay[]
}

export const PROGRAMS: Program[] = [
  // PROGRAM 1: Full-Body Split 2x/Week - Beginner
  {
    id: 'beginner-fullbody-2x',
    name: 'Beginner Full-Body',
    description: 'Build muscle and gain strength with this beginner-friendly 2x per week full-body program. Perfect for those new to lifting. Estimated training time: 68-95 min.',
    frequency: '2x per week',
    level: 'Beginner',
    weeks: 8,
    timePerSession: 80,
    days: [
      {
        name: 'Full Body #1',
        exercises: [
          { name: 'Leg Press', sets: 4, warmupSets: 2, workingSets: 2, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 210, timeEstimate: 18, substitutions: ['Barbell Back Squat', 'Dumbbell Lunge'] },
          { name: 'Chest-Supported T-Bar Row', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Pendlay Row', 'Dumbbell Row'] },
          { name: 'Barbell Romanian Deadlift', sets: 4, warmupSets: 1, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 150, timeEstimate: 12, substitutions: ['Dumbbell Romanian Deadlift', 'Hip Thrust'] },
          { name: 'Incline Dumbbell Press', sets: 4, warmupSets: 1, workingSets: 3, reps: '12-15', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 18, substitutions: ['Incline Machine Chest Press', 'Incline Barbell Bench Press'] },
          { name: 'Lat Pulldown', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Pull-Up', 'Chin-Up'] },
          {
            type: 'superset',
            restSeconds: 60,
            timeEstimate: 12,
            exercises: [
              { name: 'EZ-Bar Biceps Curl', sets: 2, warmupSets: 0, workingSets: 2, reps: '6-8', earlySetRpe: 7, lastSetRpe: 10, restSeconds: 0, timeEstimate: 5, substitutions: ['Standing Barbell Curl', 'Dumbbell Biceps Curl'] },
              { name: 'EZ-Bar Skullcrusher', sets: 2, warmupSets: 0, workingSets: 2, reps: '10-12', earlySetRpe: 7, lastSetRpe: 10, restSeconds: 0, timeEstimate: 5, substitutions: ['Dumbbell Skullcrusher', 'Overhead Triceps Extension'] },
            ],
          },
        ],
      },
      {
        name: 'Full Body #2',
        exercises: [
          { name: 'Machine Chest Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 150, timeEstimate: 18, substitutions: ['Bench Press', 'Flat Dumbbell Press'] },
          { name: 'Leg Press', sets: 4, warmupSets: 1, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 210, timeEstimate: 18, substitutions: ['Barbell Front Squat', 'Dumbbell Lunge'] },
          { name: 'Lat Pulldown', sets: 4, warmupSets: 1, workingSets: 3, reps: '6-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Pull-Up', 'Chin-Up'] },
          { name: 'Seated Leg Curl', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Lying Leg Curl', 'Nordic Ham Curl'] },
          { name: 'Cable Lateral Raise', sets: 2, warmupSets: 0, workingSets: 2, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 150, timeEstimate: 12, substitutions: ['Machine Lateral Raise', 'Dumbbell Lateral Raise'] },
          {
            type: 'superset',
            restSeconds: 60,
            timeEstimate: 8,
            exercises: [
              { name: 'Standing Calf Raise', sets: 3, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Seated Calf Raise', 'Leg Press Calf Raise'] },
              { name: 'Cable Crunch', sets: 3, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Plate-Weighted Decline Sit-Up', 'Hanging Leg Raise'] },
            ],
          },
        ],
      },
    ],
  },

  // PROGRAM 2: Full-Body Split 2x/Week - Time-Limited (All Levels)
  {
    id: 'efficient-fullbody-2x',
    name: 'Efficient Full-Body',
    description: 'Time-limited muscle and strength program. Perfect for busy schedules with 45-60 minute sessions.',
    frequency: '2x per week',
    level: 'All Levels',
    weeks: 8,
    timePerSession: 55,
    days: [
      {
        name: 'Full Body #1',
        exercises: [
          {
            type: 'superset',
            restSeconds: 60,
            timeEstimate: 12,
            exercises: [
              { name: 'Leg Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 0, timeEstimate: 10, substitutions: ['Barbell Front Squat', 'Dumbbell Lunge'] },
              { name: 'Dumbbell Lateral Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 10, restSeconds: 0, timeEstimate: 8, substitutions: ['Cable Lateral Raise', 'Machine Lateral Raise'] },
            ],
          },
          { name: 'Lat Pulldown', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 10, restSeconds: 90, timeEstimate: 10, substitutions: ['Pull-Up', 'Chin-Up'] },
          { name: 'Barbell Romanian Deadlift', sets: 4, warmupSets: 2, workingSets: 2, reps: '8-10', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 150, timeEstimate: 12, substitutions: ['Dumbbell Romanian Deadlift', 'Hip Thrust'] },
          {
            type: 'superset',
            restSeconds: 90,
            timeEstimate: 12,
            exercises: [
              { name: 'Machine Chest Press', sets: 4, warmupSets: 1, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 10, restSeconds: 0, timeEstimate: 10, substitutions: ['Bench Press', 'Flat Dumbbell Press'] },
              { name: 'Standing Calf Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 10, restSeconds: 0, timeEstimate: 5, substitutions: ['Seated Calf Raise', 'Leg Press Calf Raise'] },
            ],
          },
        ],
      },
      {
        name: 'Full Body #2',
        exercises: [
          { name: 'Seated Leg Curl', sets: 5, warmupSets: 2, workingSets: 3, reps: '12-15', earlySetRpe: 8, lastSetRpe: 9, restSeconds: 90, timeEstimate: 8, substitutions: ['Lying Leg Curl', 'Nordic Ham Curl'] },
          { name: 'Hack Squat', sets: 6, warmupSets: 3, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 210, timeEstimate: 14, substitutions: ['Leg Press', 'Dumbbell Lunge'] },
          { name: 'Incline Dumbbell Press', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 10, substitutions: ['Incline Machine Chest Press', 'Incline Barbell Bench Press'] },
          { name: 'Chest-Supported T-Bar Row', sets: 5, warmupSets: 2, workingSets: 3, reps: '8-10', earlySetRpe: 8, lastSetRpe: 10, restSeconds: 150, timeEstimate: 12, substitutions: ['Pendlay Row', 'Dumbbell Row'] },
          {
            type: 'superset',
            restSeconds: 60,
            timeEstimate: 8,
            exercises: [
              { name: 'EZ-Bar Biceps Curl', sets: 2, warmupSets: 0, workingSets: 2, reps: '6-8', earlySetRpe: 7, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Standing Barbell Curl', 'Dumbbell Biceps Curl'] },
              { name: 'EZ-Bar Skullcrusher', sets: 2, warmupSets: 0, workingSets: 2, reps: '10-12', earlySetRpe: 7, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Dumbbell Skullcrusher', 'Overhead Triceps Extension'] },
            ],
          },
          { name: 'Cable Crunch', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 5, substitutions: ['Plate-Weighted Decline Sit-Up', 'Hanging Leg Raise'] },
        ],
      },
    ],
  },

  // PROGRAM 3: Full-Body Split 3x/Week - Beginner
  {
    id: 'beginner-fullbody-3x',
    name: 'Foundation Builder',
    description: 'Build muscle and gain strength with 3 full-body sessions per week. Ideal for beginners ready to commit.',
    frequency: '3x per week',
    level: 'Beginner',
    weeks: 8,
    timePerSession: 70,
    days: [
      {
        name: 'Full Body #1',
        exercises: [
          { name: 'Leg Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 210, timeEstimate: 16, substitutions: ['Barbell Back Squat', 'Dumbbell Lunge'] },
          { name: 'Chest-Supported T-Bar Row', sets: 5, warmupSets: 2, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Dumbbell Row', 'Cable Row'] },
          { name: 'Glute Ham Raise', sets: 3, warmupSets: 1, workingSets: 2, reps: '8-10', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 150, timeEstimate: 10, substitutions: ['45° Back Extension', 'Lying Leg Curl'] },
          { name: 'Dumbbell Lateral Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Cable Lateral Raise', 'Machine Lateral Raise'] },
          { name: 'Pec Deck', sets: 3, warmupSets: 0, workingSets: 2, reps: '15-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 5, substitutions: ['Dumbbell Fly', 'Push-Up'] },
          { name: 'Preacher Curl', sets: 3, warmupSets: 0, workingSets: 2, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 5, substitutions: ['EZ-Bar Biceps Curl', 'Dumbbell Biceps Curl'] },
        ],
      },
      {
        name: 'Full Body #2',
        exercises: [
          { name: 'Machine Chest Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Barbell Back Squat', 'Flat Dumbbell Press'] },
          { name: 'Leg Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 210, timeEstimate: 14, substitutions: ['Barbell Front Squat', 'Dumbbell Lunge'] },
          { name: 'Lat Pulldown', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 10, substitutions: ['Pull-Up', 'Chin-Up'] },
          { name: 'EZ-Bar Skullcrusher', sets: 3, warmupSets: 0, workingSets: 2, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 5, substitutions: ['Dumbbell Skullcrusher', 'Overhead Triceps Extension'] },
          { name: 'Reverse Pec Deck', sets: 3, warmupSets: 0, workingSets: 2, reps: '15-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 5, substitutions: ['Rope Facepull', 'Reverse Cable Fly'] },
          { name: 'Seated Calf Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Standing Calf Raise', 'Leg Press Calf Raise'] },
        ],
      },
      {
        name: 'Full Body #3',
        exercises: [
          { name: 'Romanian Deadlift', sets: 5, warmupSets: 2, workingSets: 3, reps: '8-10', earlySetRpe: 6, lastSetRpe: 7, restSeconds: 150, timeEstimate: 12, substitutions: ['Deadlift', 'Hip Thrust'] },
          { name: 'Incline Dumbbell Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Incline Machine Chest Press', 'Incline Barbell Bench Press'] },
          { name: 'Seated Leg Curl', sets: 3, warmupSets: 1, workingSets: 2, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 8, substitutions: ['Lying Leg Curl', 'Nordic Ham Curl'] },
          { name: 'Lat Pulldown', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 10, substitutions: ['Pull-Up', 'Chin-Up'] },
          { name: 'Leg Extension', sets: 3, warmupSets: 1, workingSets: 2, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 5, substitutions: ['Goblet Squat', 'Dumbbell Lunge'] },
          { name: 'Plate-Weighted Decline Sit-Up', sets: 4, warmupSets: 0, workingSets: 3, reps: '8-10', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Cable Crunch', 'Plank'] },
        ],
      },
    ],
  },

  // PROGRAM 4: Full-Body Split 3x/Week - Intermediate/Advanced
  {
    id: 'intermediate-fullbody-3x',
    name: 'Strength & Size',
    description: 'Build muscle and gain strength with this intermediate/advanced 3x per week program featuring progressive overload.',
    frequency: '3x per week',
    level: 'Intermediate',
    weeks: 10,
    timePerSession: 75,
    days: [
      {
        name: 'Full Body #1',
        exercises: [
          { name: 'Barbell Back Squat', sets: 5, warmupSets: 2, workingSets: 3, reps: '3-5', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 210, timeEstimate: 22, substitutions: ['Leg Press', 'Dumbbell Lunge'] },
          { name: 'Chest-Supported T-Bar Row', sets: 5, warmupSets: 2, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 16, substitutions: ['Dumbbell Row', 'Cable Row'] },
          { name: 'Glute Ham Raise', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 150, timeEstimate: 12, substitutions: ['45° Back Extension', 'Lying Leg Curl'] },
          { name: 'Dumbbell Lateral Raise', sets: 3, warmupSets: 0, workingSets: 2, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Cable Lateral Raise', 'Machine Lateral Raise'], notes: 'Lengthened Partials (Extended Set)' },
          { name: 'Pec Deck', sets: 3, warmupSets: 0, workingSets: 2, reps: '15-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Dumbbell Fly', 'Push-Up'], notes: 'Dropset' },
          { name: 'Preacher Curl', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['EZ-Bar Biceps Curl', 'Dumbbell Biceps Curl'] },
        ],
      },
      {
        name: 'Full Body #2',
        exercises: [
          { name: 'Bench Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '3-5', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 210, timeEstimate: 22, substitutions: ['Machine Chest Press', 'Flat Dumbbell Press'] },
          { name: 'Leg Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 210, timeEstimate: 16, substitutions: ['Barbell Front Squat', 'Dumbbell Lunge'] },
          { name: 'Pull-Up', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Lat Pulldown', 'Chin-Up'], notes: 'Optional Assistance' },
          { name: 'EZ-Bar Skullcrusher', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Dumbbell Skullcrusher', 'Overhead Triceps Extension'] },
          { name: 'Reverse Pec Deck', sets: 4, warmupSets: 0, workingSets: 3, reps: '15-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Rope Facepull', 'Reverse Cable Fly'] },
          { name: 'Seated Calf Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Leg Press Calf Raise', 'Standing Calf Raise'] },
        ],
      },
      {
        name: 'Full Body #3',
        exercises: [
          { name: 'Deadlift', sets: 5, warmupSets: 2, workingSets: 3, reps: '3-5', earlySetRpe: 6, lastSetRpe: 7, restSeconds: 240, timeEstimate: 22, substitutions: ['Romanian Deadlift', 'Hip Thrust'] },
          { name: 'Incline Dumbbell Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Incline Machine Chest Press', 'Incline Barbell Bench Press'] },
          { name: 'Seated Leg Curl', sets: 3, warmupSets: 1, workingSets: 2, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 8, substitutions: ['Lying Leg Curl', 'Nordic Ham Curl'], notes: 'Lengthened Partials (Extended Set)' },
          { name: 'Lat Pulldown', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 10, substitutions: ['Pull-Up', 'Chin-Up'] },
          { name: 'Leg Extension', sets: 3, warmupSets: 1, workingSets: 2, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Goblet Squat', 'Dumbbell Lunge'], notes: 'Lengthened Partials (Extended Set)' },
          { name: 'Plate-Weighted Decline Sit-Up', sets: 4, warmupSets: 0, workingSets: 3, reps: '8-10', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Cable Crunch', 'Plank'] },
        ],
      },
    ],
  },

  // PROGRAM 5: Full-Body Split 3x/Week - Time-Limited (All Levels)
  {
    id: 'efficient-fullbody-3x',
    name: 'Time-Efficient Gains',
    description: 'Time-limited muscle and strength program for all levels. 45-60 minute sessions, 3x per week.',
    frequency: '3x per week',
    level: 'All Levels',
    weeks: 8,
    timePerSession: 50,
    days: [
      {
        name: 'Full Body #1',
        exercises: [
          { name: 'Hack Squat', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 150, timeEstimate: 18, substitutions: ['Leg Press', 'Dumbbell Lunge'] },
          { name: 'Chest-Supported T-Bar Row', sets: 4, warmupSets: 2, workingSets: 2, reps: '8-10', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 150, timeEstimate: 12, substitutions: ['Dumbbell Row', 'Cable Row'], notes: 'Lengthened Partials (Extended Set)' },
          {
            type: 'superset',
            restSeconds: 30,
            timeEstimate: 8,
            exercises: [
              { name: 'Glute Ham Raise', sets: 3, warmupSets: 1, workingSets: 2, reps: '8-10', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 0, timeEstimate: 4, substitutions: ['45° Back Extension', 'Lying Leg Curl'] },
              { name: 'Dumbbell Lateral Raise', sets: 3, warmupSets: 0, workingSets: 2, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Cable Lateral Raise', 'Machine Lateral Raise'] },
            ],
          },
          {
            type: 'superset',
            restSeconds: 30,
            timeEstimate: 8,
            exercises: [
              { name: 'Pec Deck', sets: 3, warmupSets: 0, workingSets: 2, reps: '15-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Dumbbell Fly', 'Push-Up'] },
              { name: 'Preacher Curl', sets: 3, warmupSets: 0, workingSets: 2, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['EZ-Bar Biceps Curl', 'Dumbbell Biceps Curl'] },
            ],
          },
        ],
      },
      {
        name: 'Full Body #2',
        exercises: [
          { name: 'Machine Chest Press', sets: 4, warmupSets: 2, workingSets: 2, reps: '6-8', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 150, timeEstimate: 16, substitutions: ['Bench Press', 'Flat Dumbbell Press'], notes: 'Dropset' },
          { name: 'Leg Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 150, timeEstimate: 18, substitutions: ['Barbell Front Squat', 'Dumbbell Lunge'] },
          {
            type: 'superset',
            restSeconds: 30,
            timeEstimate: 8,
            exercises: [
              { name: 'Pull-Up', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 0, timeEstimate: 4, substitutions: ['Lat Pulldown', 'Chin-Up'], notes: 'Optional Assistance' },
              { name: 'Seated Calf Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Standing Calf Raise', 'Leg Press Calf Press'] },
            ],
          },
          {
            type: 'superset',
            restSeconds: 30,
            timeEstimate: 8,
            exercises: [
              { name: 'Reverse Pec Deck', sets: 4, warmupSets: 0, workingSets: 3, reps: '15-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Rope Facepull', 'Reverse Cable Fly'] },
              { name: 'EZ-Bar Skullcrusher', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Dumbbell Skullcrusher', 'Overhead Triceps Extension'] },
            ],
          },
        ],
      },
      {
        name: 'Full Body #3',
        exercises: [
          { name: 'Barbell Romanian Deadlift', sets: 5, warmupSets: 2, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 150, timeEstimate: 18, substitutions: ['Dumbbell Romanian Deadlift', 'Hip Thrust'] },
          { name: 'Incline Dumbbell Press', sets: 4, warmupSets: 2, workingSets: 2, reps: '8-10', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 150, timeEstimate: 12, substitutions: ['Incline Machine Chest Press', 'Incline Barbell Bench Press'], notes: 'Lengthened Partials (Extended Set)' },
          {
            type: 'superset',
            restSeconds: 30,
            timeEstimate: 8,
            exercises: [
              { name: 'Seated Leg Curl', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Lying Leg Curl', 'Nordic Ham Curl'] },
              { name: 'Lat Pulldown', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 0, timeEstimate: 4, substitutions: ['Pull-Up', 'Chin-Up'] },
            ],
          },
          {
            type: 'superset',
            restSeconds: 30,
            timeEstimate: 8,
            exercises: [
              { name: 'Leg Extension', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Goblet Squat', 'Dumbbell Lunge'] },
              { name: 'Plate-Weighted Decline Sit-Up', sets: 4, warmupSets: 0, workingSets: 3, reps: '8-10', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Cable Crunch', 'Plank'] },
            ],
          },
        ],
      },
    ],
  },

  // PROGRAM 6: Upper/Lower Split 4x/Week - Beginner
  {
    id: 'beginner-upperlower-4x',
    name: 'Split Starter',
    description: 'Build muscle and gain strength with this beginner upper/lower split. 4 sessions per week for optimal recovery.',
    frequency: '4x per week',
    level: 'Beginner',
    weeks: 8,
    timePerSession: 70,
    days: [
      {
        name: 'Upper #1',
        exercises: [
          { name: 'Machine Chest Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 16, substitutions: ['Bench Press', 'Flat Dumbbell Press'] },
          { name: 'Chest-Supported T-Bar Row', sets: 5, warmupSets: 2, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 16, substitutions: ['Pendlay Row', 'Dumbbell Row'] },
          { name: 'Dumbbell Lateral Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Cable Lateral Raise', 'Machine Lateral Raise'] },
          { name: 'Lat Pulldown', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Pull-Up', 'Chin-Up'] },
          { name: 'Pec Deck', sets: 3, warmupSets: 0, workingSets: 2, reps: '15-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Dumbbell Fly', 'Push-Up'] },
          {
            type: 'superset',
            restSeconds: 30,
            timeEstimate: 8,
            exercises: [
              { name: 'Preacher Curl', sets: 2, warmupSets: 0, workingSets: 2, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['EZ-Bar Biceps Curl', 'Dumbbell Biceps Curl'] },
              { name: 'EZ-Bar Skullcrusher', sets: 2, warmupSets: 0, workingSets: 2, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Dumbbell Skullcrusher', 'Overhead Triceps Extension'] },
            ],
          },
        ],
      },
      {
        name: 'Lower #1',
        exercises: [
          { name: 'Romanian Deadlift', sets: 5, warmupSets: 2, workingSets: 3, reps: '8-10', earlySetRpe: 6, lastSetRpe: 7, restSeconds: 150, timeEstimate: 16, substitutions: ['Deadlift', 'Hip Thrust'] },
          { name: 'Leg Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 210, timeEstimate: 16, substitutions: ['Barbell Front Squat', 'Dumbbell Lunge'] },
          { name: 'Glute Ham Raise', sets: 3, warmupSets: 1, workingSets: 2, reps: '8-10', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 150, timeEstimate: 10, substitutions: ['45° Back Extension', 'Lying Leg Curl'] },
          { name: 'Seated Calf Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Standing Calf Raise', 'Leg Press Calf Raise'] },
          { name: 'Cable Crunch', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Plate-Weighted Decline Sit-Up', 'Hanging Leg Raise'] },
        ],
      },
      {
        name: 'Upper #2',
        exercises: [
          { name: 'Lat Pulldown', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Pull-Up', 'Chin-Up'] },
          { name: 'Dumbbell Shoulder Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 14, substitutions: ['Dumbbell Shoulder Press (Standing)', 'Overhead Barbell Press'] },
          { name: 'Dumbbell Row', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Chest-Supported T-Bar Row', 'Barbell Row'] },
          { name: 'Flat Dumbbell Press', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Dip', 'Bench Press'] },
          { name: 'Reverse Pec Deck', sets: 3, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Rope Facepull', 'Reverse Cable Fly'] },
          {
            type: 'superset',
            restSeconds: 30,
            timeEstimate: 8,
            exercises: [
              { name: 'Triceps Pressdown', sets: 3, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Triceps Kickback (Cable)', 'EZ-Bar Skullcrusher'] },
              { name: 'Bayesian Cable Curl', sets: 3, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Incline Dumbbell Curl', 'Preacher Curl'] },
            ],
          },
        ],
      },
      {
        name: 'Lower #2',
        exercises: [
          { name: 'Leg Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 210, timeEstimate: 16, substitutions: ['Barbell Back Squat', 'Dumbbell Lunge'] },
          { name: '45° Back Extension', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 10, substitutions: ['Good Morning', 'Glute Ham Raise'] },
          { name: 'Leg Extension', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 8, substitutions: ['Goblet Squat', 'Dumbbell Lunge'] },
          { name: 'Seated Leg Curl', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 8, substitutions: ['Lying Leg Curl', 'Nordic Ham Curl'] },
          { name: 'Standing Calf Raise', sets: 3, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Leg Press Calf Raise', 'Seated Calf Raise'] },
          { name: 'Roman Chair Leg Raise', sets: 3, warmupSets: 0, workingSets: 3, reps: '10-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Hanging Leg Raise', 'Bent-Knee Leg Raise'] },
        ],
      },
    ],
  },

  // PROGRAM 7: Upper/Lower Split 4x/Week - Intermediate/Advanced
  {
    id: 'intermediate-upperlower-4x',
    name: 'Hypertrophy Focus',
    description: 'Intermediate/Advanced upper/lower split for building muscle and strength. 4 sessions with progressive overload.',
    frequency: '4x per week',
    level: 'Intermediate',
    weeks: 10,
    timePerSession: 75,
    days: [
      {
        name: 'Upper #1',
        exercises: [
          { name: 'Bench Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '3-5', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 210, timeEstimate: 22, substitutions: ['Machine Chest Press', 'Flat Dumbbell Press'] },
          { name: 'Barbell Row', sets: 5, warmupSets: 2, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 16, substitutions: ['Pendlay Row', 'Dumbbell Row'] },
          { name: 'Dumbbell Lateral Raise', sets: 3, warmupSets: 0, workingSets: 2, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Cable Lateral Raise', 'Machine Lateral Raise'], notes: 'Lengthened Partials (Extended Set)' },
          { name: 'Pull-Up', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Lat Pulldown', 'Chin-Up'], notes: 'Optional Assistance' },
          { name: 'Pec Deck', sets: 3, warmupSets: 0, workingSets: 2, reps: '15-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Dumbbell Fly', 'Push-Up'], notes: 'Dropset' },
          {
            type: 'superset',
            restSeconds: 30,
            timeEstimate: 10,
            exercises: [
              { name: 'Preacher Curl', sets: 3, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 5, substitutions: ['EZ-Bar Biceps Curl', 'Dumbbell Biceps Curl'] },
              { name: 'EZ-Bar Skullcrusher', sets: 3, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 5, substitutions: ['Dumbbell Skullcrusher', 'Overhead Triceps Extension'] },
            ],
          },
        ],
      },
      {
        name: 'Lower #1',
        exercises: [
          { name: 'Deadlift', sets: 5, warmupSets: 2, workingSets: 3, reps: '3-5', earlySetRpe: 6, lastSetRpe: 7, restSeconds: 240, timeEstimate: 22, substitutions: ['Romanian Deadlift', 'Hip Thrust'] },
          { name: 'Leg Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 210, timeEstimate: 16, substitutions: ['Barbell Front Squat', 'Dumbbell Lunge'] },
          { name: 'Glute Ham Raise', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 150, timeEstimate: 12, substitutions: ['45° Back Extension', 'Lying Leg Curl'] },
          { name: 'Seated Calf Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Standing Calf Raise', 'Leg Press Calf Raise'] },
          { name: 'Cable Crunch', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Plate-Weighted Decline Sit-Up', 'Hanging Leg Raise'] },
        ],
      },
      {
        name: 'Upper #2',
        exercises: [
          { name: 'Lat Pulldown', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Pull-Up', 'Chin-Up'] },
          { name: 'Overhead Barbell Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 210, timeEstimate: 16, substitutions: ['Dumbbell Shoulder Press (Standing)', 'Dumbbell Shoulder Press (Seated)'] },
          { name: 'Dumbbell Row', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Chest-Supported T-Bar Row', 'Barbell Row'] },
          { name: 'Flat Dumbbell Press', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Dip', 'Bench Press'] },
          { name: 'Reverse Pec Deck', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Rope Facepull', 'Reverse Cable Fly'] },
          {
            type: 'superset',
            restSeconds: 30,
            timeEstimate: 10,
            exercises: [
              { name: 'Triceps Pressdown', sets: 3, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 5, substitutions: ['Triceps Kickback (Cable)', 'EZ-Bar Skullcrusher'] },
              { name: 'Bayesian Cable Curl', sets: 3, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 5, substitutions: ['Incline Dumbbell Curl', 'Preacher Curl'] },
            ],
          },
        ],
      },
      {
        name: 'Lower #2',
        exercises: [
          { name: 'Barbell Back Squat', sets: 5, warmupSets: 2, workingSets: 3, reps: '3-5', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 210, timeEstimate: 22, substitutions: ['Leg Press', 'Dumbbell Lunge'] },
          { name: '45° Back Extension', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 10, substitutions: ['Good Morning', 'Glute Ham Raise'] },
          { name: 'Leg Extension', sets: 3, warmupSets: 1, workingSets: 2, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 150, timeEstimate: 8, substitutions: ['Goblet Squat', 'Dumbbell Lunge'], notes: 'Lengthened Partials (Extended Set)' },
          { name: 'Seated Leg Curl', sets: 3, warmupSets: 1, workingSets: 2, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 150, timeEstimate: 8, substitutions: ['Lying Leg Curl', 'Nordic Ham Curl'], notes: 'Lengthened Partials (Extended Set)' },
          { name: 'Standing Calf Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Seated Calf Raise', 'Leg Press Calf Raise'] },
          { name: 'Roman Chair Leg Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Hanging Leg Raise', 'Bent-Knee Leg Raise'] },
        ],
      },
    ],
  },

  // PROGRAM 8: Upper/Lower Split 4x/Week - Time-Limited (All Levels)
  {
    id: 'efficient-upperlower-4x',
    name: 'Quick Gains Split',
    description: 'Time-limited upper/lower split for all levels. 45-60 minute sessions, 4x per week.',
    frequency: '4x per week',
    level: 'All Levels',
    weeks: 8,
    timePerSession: 50,
    days: [
      {
        name: 'Upper #1',
        exercises: [
          { name: 'Machine Chest Press', sets: 4, warmupSets: 2, workingSets: 2, reps: '6-8', earlySetRpe: 7, lastSetRpe: 10, restSeconds: 150, timeEstimate: 18, substitutions: ['Bench Press', 'Flat Dumbbell Press'], notes: 'Myo-reps' },
          { name: 'Dumbbell Row', sets: 5, warmupSets: 2, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 90, timeEstimate: 12, substitutions: ['Pendlay Row', 'Barbell Row'] },
          {
            type: 'superset',
            restSeconds: 30,
            timeEstimate: 8,
            exercises: [
              { name: 'Dumbbell Lateral Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Cable Lateral Raise', 'Machine Lateral Raise'] },
              { name: 'Lat Pulldown', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 0, timeEstimate: 4, substitutions: ['Pull-Up', 'Chin-Up'] },
            ],
          },
          { name: 'Pec Deck', sets: 4, warmupSets: 0, workingSets: 3, reps: '15-20', earlySetRpe: 7, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Dumbbell Fly', 'Push-Up'] },
          {
            type: 'superset',
            restSeconds: 30,
            timeEstimate: 8,
            exercises: [
              { name: 'Preacher Curl', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['EZ-Bar Biceps Curl', 'Dumbbell Biceps Curl'] },
              { name: 'EZ-Bar Skullcrusher', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Dumbbell Skullcrusher', 'Overhead Triceps Extension'] },
            ],
          },
        ],
      },
      {
        name: 'Lower #1',
        exercises: [
          { name: 'Barbell Romanian Deadlift', sets: 5, warmupSets: 2, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 150, timeEstimate: 18, substitutions: ['Dumbbell Romanian Deadlift', 'Hip Thrust'] },
          { name: 'Leg Press', sets: 4, warmupSets: 2, workingSets: 2, reps: '6-8', earlySetRpe: 7, lastSetRpe: 10, restSeconds: 150, timeEstimate: 18, substitutions: ['Dumbbell Lunge', 'Front Squat'], notes: 'Dropset' },
          { name: 'Glute Ham Raise', sets: 3, warmupSets: 1, workingSets: 2, reps: '8-10', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 90, timeEstimate: 8, substitutions: ['45° Back Extension', 'Lying Leg Curl'] },
          {
            type: 'superset',
            restSeconds: 30,
            timeEstimate: 8,
            exercises: [
              { name: 'Seated Calf Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Standing Calf Raise', 'Leg Press Calf Press'] },
              { name: 'Cable Crunch', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Plate-Weighted Decline Sit-Up', 'Hanging Leg Raise'] },
            ],
          },
        ],
      },
      {
        name: 'Upper #2',
        exercises: [
          { name: 'Lat Pulldown', sets: 3, warmupSets: 1, workingSets: 2, reps: '10-12', earlySetRpe: 7, lastSetRpe: 10, restSeconds: 150, timeEstimate: 12, substitutions: ['Pull-Up', 'Chin-Up'], notes: 'Lengthened Partials (Extended Set)' },
          { name: 'Incline Dumbbell Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 90, timeEstimate: 12, substitutions: ['Dumbbell Shoulder Press (Standing)', 'Dumbbell Shoulder Press (Seated)'] },
          { name: 'Chest-Supported T-Bar Row', sets: 3, warmupSets: 1, workingSets: 2, reps: '10-12', earlySetRpe: 7, lastSetRpe: 10, restSeconds: 150, timeEstimate: 12, substitutions: ['Dumbbell Row', 'Barbell Row'], notes: 'Lengthened Partials (Extended Set)' },
          { name: 'Reverse Pec Deck', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Rope Facepull', 'Reverse Cable Fly'] },
          {
            type: 'superset',
            restSeconds: 30,
            timeEstimate: 8,
            exercises: [
              { name: 'Triceps Pressdown', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Triceps Kickback (Cable)', 'EZ-Bar Skullcrusher'] },
              { name: 'Cable Curl', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Incline Dumbbell Curl', 'Preacher Curl'] },
            ],
          },
        ],
      },
      {
        name: 'Lower #2',
        exercises: [
          { name: 'Leg Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 210, timeEstimate: 18, substitutions: ['Leg Press', 'Dumbbell Lunge'] },
          { name: '45° Back Extension', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 10, substitutions: ['Good Morning', 'Glute Ham Raise'] },
          { name: 'Leg Extension', sets: 3, warmupSets: 1, workingSets: 2, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 8, substitutions: ['Goblet Squat', 'Dumbbell Lunge'], notes: 'Lengthened Partials (Extended Set)' },
          { name: 'Seated Leg Curl', sets: 3, warmupSets: 1, workingSets: 2, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 8, substitutions: ['Lying Leg Curl', 'Nordic Ham Curl'], notes: 'Lengthened Partials (Extended Set)' },
          {
            type: 'superset',
            restSeconds: 30,
            timeEstimate: 8,
            exercises: [
              { name: 'Standing Calf Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Seated Calf Raise', 'Leg Press Calf Press'] },
              { name: 'Roman Chair Leg Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 4, substitutions: ['Hanging Leg Raise', 'Bent-Knee Leg Raise'] },
            ],
          },
        ],
      },
    ],
  },

  // PROGRAM 14: Upper/Lower/Push/Pull/Legs 5x/Week - Intermediate/Advanced
  {
    id: 'advanced-ulppl-5x',
    name: 'Ultimate Hypertrophy',
    description: 'Intermediate/Advanced ULPPL (Upper/Lower/Push/Pull/Legs) split for maximum muscle growth. 60-90 minute sessions, 5x per week.',
    frequency: '5x per week',
    level: 'Advanced',
    weeks: 12,
    timePerSession: 75,
    days: [
      {
        name: 'Upper #1 (Strength Focus)',
        exercises: [
          { name: 'Bench Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '3-5', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 210, timeEstimate: 22, substitutions: ['Machine Chest Press', 'Flat Dumbbell Press'] },
          { name: 'Barbell Row', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 16, substitutions: ['Pendlay Row', 'Dumbbell Row'] },
          { name: 'Dumbbell Lateral Raise', sets: 3, warmupSets: 0, workingSets: 2, reps: '8-10', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Cable Lateral Raise', 'Machine Lateral Raise'], notes: 'Lengthened Partials (Extended Set)' },
          { name: 'Pull-Up', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Lat Pulldown', 'Chin-Up'], notes: 'Optional Assistance' },
          { name: 'Pec Deck', sets: 3, warmupSets: 0, workingSets: 2, reps: '8-10', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Dumbbell Fly', 'Push-Up'], notes: 'Dropset' },
          {
            type: 'superset',
            restSeconds: 30,
            timeEstimate: 10,
            exercises: [
              { name: 'Preacher Curl', sets: 4, warmupSets: 0, workingSets: 3, reps: '8-10', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 5, substitutions: ['EZ-Bar Biceps Curl', 'Dumbbell Biceps Curl'] },
              { name: 'EZ-Bar Skullcrusher', sets: 4, warmupSets: 0, workingSets: 3, reps: '8-10', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 0, timeEstimate: 5, substitutions: ['Dumbbell Skullcrusher', 'Overhead Triceps Extension'] },
            ],
          },
        ],
      },
      {
        name: 'Lower #1 (Strength Focus)',
        exercises: [
          { name: 'Deadlift', sets: 5, warmupSets: 2, workingSets: 3, reps: '3-5', earlySetRpe: 6, lastSetRpe: 7, restSeconds: 270, timeEstimate: 22, substitutions: ['Romanian Deadlift', 'Hip Thrust'] },
          { name: 'Leg Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 210, timeEstimate: 18, substitutions: ['Barbell Front Squat', 'Dumbbell Lunge'] },
          { name: 'Glute Ham Raise', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 150, timeEstimate: 12, substitutions: ['45° Back Extension', 'Lying Leg Curl'] },
          { name: 'Seated Calf Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '8-10', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Standing Calf Raise', 'Leg Press Calf Press'] },
          { name: 'Cable Crunch', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Plate-Weighted Decline Sit-Up', 'Hanging Leg Raise'] },
        ],
      },
      {
        name: 'Push #1 (Hypertrophy Focus)',
        exercises: [
          { name: 'Overhead Barbell Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 210, timeEstimate: 22, substitutions: ['Dumbbell Shoulder Press (Standing)', 'Dumbbell Shoulder Press (Seated)'] },
          { name: 'Flat Dumbbell Press', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Dip', 'Bench Press'] },
          { name: 'Cable Lateral Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Machine Lateral Raise', 'Dumbbell Lateral Raise'] },
          { name: 'Cable Fly', sets: 3, warmupSets: 0, workingSets: 2, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Dumbbell Fly', 'Pec Deck'], notes: 'Myo-reps' },
          { name: 'Triceps Kickback (Cable)', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['EZ-Bar Skullcrusher', 'Triceps Pressdown'] },
          { name: 'Overhead Triceps Extension', sets: 4, warmupSets: 0, workingSets: 3, reps: '15-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['EZ-Bar Skullcrusher', 'Dumbbell Skullcrusher'] },
        ],
      },
      {
        name: 'Pull #1 (Hypertrophy Focus)',
        exercises: [
          { name: 'Lat Pulldown', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Pull-Up', 'Chin-Up'] },
          { name: 'Dumbbell Row', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Chest-Supported T-Bar Row', 'Barbell Row'] },
          { name: 'Cable Lat Pull-In', sets: 3, warmupSets: 0, workingSets: 2, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Cable Lat Pullover', 'Dumbbell Lat Pullover'], notes: 'Lengthened Partials (Extended Set)' },
          { name: 'Reverse Pec Deck', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Rope Facepull', 'Reverse Cable Fly'] },
          { name: 'Barbell Shrug', sets: 3, warmupSets: 0, workingSets: 2, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Dumbbell Shrug', 'Trap Bar Shrug'], notes: 'Cheat Reps' },
          { name: 'Hammer Curl', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Dumbbell Biceps Curl', 'EZ-Bar Biceps Curl'] },
          { name: 'Bayesian Cable Curl', sets: 4, warmupSets: 0, workingSets: 3, reps: '15-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Incline Dumbbell Curl', 'Preacher Curl'] },
        ],
      },
      {
        name: 'Legs #1 (Hypertrophy Focus)',
        exercises: [
          { name: 'Barbell Back Squat', sets: 5, warmupSets: 2, workingSets: 3, reps: '3-5', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 210, timeEstimate: 22, substitutions: ['Leg Press', 'Dumbbell Lunge'] },
          { name: '45° Back Extension', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Good Morning', 'Glute Ham Raise'] },
          { name: 'Leg Extension', sets: 3, warmupSets: 1, workingSets: 2, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 150, timeEstimate: 10, substitutions: ['Goblet Squat', 'Dumbbell Lunge'], notes: 'Lengthened Partials (Extended Set)' },
          { name: 'Seated Leg Curl', sets: 3, warmupSets: 1, workingSets: 2, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 150, timeEstimate: 10, substitutions: ['Lying Leg Curl', 'Nordic Ham Curl'], notes: 'Lengthened Partials (Extended Set)' },
          { name: 'Standing Calf Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Seated Calf Raise', 'Leg Press Calf Press'] },
          { name: 'Roman Chair Leg Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 30, timeEstimate: 6, substitutions: ['Hanging Leg Raise', 'Bent-Knee Leg Raise'] },
        ],
      },
    ],
  },

  // PROGRAM 16: Upper/Lower Split 6x/Week - Intermediate/Advanced
  {
    id: 'advanced-upperlower-6x',
    name: 'High Frequency Split',
    description: 'High-frequency upper/lower split for intermediate/advanced lifters. 60-90 minute sessions, 6x per week for maximum volume.',
    frequency: '6x per week',
    level: 'Advanced',
    weeks: 8,
    timePerSession: 70,
    days: [
      {
        name: 'Upper #1 (Strength Focus)',
        exercises: [
          { name: 'Bench Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '3-5', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 210, timeEstimate: 22, substitutions: ['Machine Chest Press', 'Flat Dumbbell Press'] },
          { name: 'Pull-Up', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Lat Pulldown', 'Chin-Up'], notes: 'Optional Assistance' },
          { name: 'Dumbbell Lateral Raise', sets: 3, warmupSets: 0, workingSets: 2, reps: '8-10', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Cable Lateral Raise', 'Machine Lateral Raise'], notes: 'Lengthened Partials (Extended Set)' },
          { name: 'Rope Facepull', sets: 4, warmupSets: 0, workingSets: 3, reps: '8-10', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Reverse Pec Deck', 'Reverse Cable Fly'] },
          { name: 'EZ-Bar Skullcrusher', sets: 4, warmupSets: 0, workingSets: 3, reps: '8-10', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Dumbbell Skullcrusher', 'Overhead Triceps Extension'] },
          { name: 'Preacher Curl', sets: 4, warmupSets: 0, workingSets: 3, reps: '8-10', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['EZ-Bar Biceps Curl', 'Dumbbell Biceps Curl'] },
        ],
      },
      {
        name: 'Lower #1 (Strength Focus)',
        exercises: [
          { name: 'Deadlift', sets: 5, warmupSets: 2, workingSets: 3, reps: '3-5', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 270, timeEstimate: 22, substitutions: ['Romanian Deadlift', 'Hip Thrust'] },
          { name: 'Leg Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 210, timeEstimate: 18, substitutions: ['Barbell Front Squat', 'Dumbbell Lunge'] },
          { name: 'Glute Ham Raise', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 150, timeEstimate: 12, substitutions: ['45° Back Extension', 'Lying Leg Curl'] },
          { name: 'Seated Calf Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '8-10', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Standing Calf Raise', 'Leg Press Calf Press'] },
          { name: 'Cable Crunch', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Plate-Weighted Decline Sit-Up', 'Hanging Leg Raise'] },
        ],
      },
      {
        name: 'Upper #2 (Hypertrophy Focus)',
        exercises: [
          { name: 'Barbell Row', sets: 5, warmupSets: 2, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 16, substitutions: ['Pendlay Row', 'Dumbbell Row'] },
          { name: 'Overhead Barbell Press', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 210, timeEstimate: 22, substitutions: ['Dumbbell Shoulder Press (Standing)', 'Dumbbell Shoulder Press (Seated)'] },
          { name: 'Cable Lat Pullover', sets: 3, warmupSets: 0, workingSets: 2, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Dumbbell Lat Pullover', 'Cable Lat Pull-In'], notes: 'Lengthened Partials (Extended Set)' },
          { name: 'Cable Fly', sets: 3, warmupSets: 0, workingSets: 2, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Dumbbell Fly', 'Pec Deck'], notes: 'Myo-reps' },
          { name: 'Hammer Curl', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Dumbbell Biceps Curl', 'EZ-Bar Biceps Curl'] },
          { name: 'Triceps Kickback (Cable)', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['EZ-Bar Skullcrusher', 'Triceps Pressdown'] },
        ],
      },
      {
        name: 'Lower #2 (Hypertrophy Focus)',
        exercises: [
          { name: 'Barbell Back Squat', sets: 5, warmupSets: 2, workingSets: 3, reps: '3-5', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 210, timeEstimate: 22, substitutions: ['Leg Press', 'Dumbbell Lunge'] },
          { name: '45° Back Extension', sets: 4, warmupSets: 1, workingSets: 3, reps: '8-10', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Good Morning', 'Glute Ham Raise'] },
          { name: 'Leg Extension', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 150, timeEstimate: 10, substitutions: ['Goblet Squat', 'Lunge (Barbell)'] },
          { name: 'Seated Leg Curl', sets: 3, warmupSets: 1, workingSets: 2, reps: '10-12', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 150, timeEstimate: 10, substitutions: ['Lying Leg Curl', 'Nordic Ham Curl'], notes: 'Lengthened Partials (Extended Set)' },
          { name: 'Standing Calf Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Seated Calf Raise', 'Leg Press Calf Press'] },
          { name: 'Roman Chair Leg Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '10-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 30, timeEstimate: 6, substitutions: ['Hanging Leg Raise', 'Bent-Knee Leg Raise'] },
        ],
      },
      {
        name: 'Upper #3 (Muscle Endurance Focus)',
        exercises: [
          { name: 'Flat Dumbbell Press', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Dip', 'Bench Press'] },
          { name: 'Lat Pulldown', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Pull-Up', 'Chin-Up'] },
          { name: 'Cable Lateral Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Machine Lateral Raise', 'Dumbbell Lateral Raise'] },
          { name: 'Dumbbell Row', sets: 4, warmupSets: 1, workingSets: 3, reps: '12-15', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['Chest-Supported T-Bar Row', 'Barbell Row'] },
          { name: 'Overhead Triceps Extension', sets: 4, warmupSets: 0, workingSets: 3, reps: '15-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['EZ-Bar Skullcrusher', 'Dumbbell Skullcrusher'] },
          { name: 'Bayesian Cable Curl', sets: 4, warmupSets: 0, workingSets: 3, reps: '15-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Incline Dumbbell Curl', 'Preacher Curl'] },
        ],
      },
      {
        name: 'Lower #3 (Muscle Endurance Focus)',
        exercises: [
          { name: 'Lunge (Barbell)', sets: 5, warmupSets: 2, workingSets: 3, reps: '6-8', earlySetRpe: 7, lastSetRpe: 8, restSeconds: 150, timeEstimate: 18, substitutions: ['Dumbbell Lunge', 'Leg Press'] },
          { name: 'Good Morning', sets: 4, warmupSets: 1, workingSets: 3, reps: '10-12', earlySetRpe: 7, lastSetRpe: 9, restSeconds: 150, timeEstimate: 12, substitutions: ['45° Back Extension', 'Glute Ham Raise'] },
          { name: 'Goblet Squat', sets: 4, warmupSets: 1, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 150, timeEstimate: 12, substitutions: ['Leg Extension', 'Front Squat'] },
          { name: 'Cable Hip Abduction', sets: 4, warmupSets: 0, workingSets: 3, reps: '12-15', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Machine Hip Abduction', 'Weighted Hip Abduction'] },
          { name: 'Standing Calf Raise', sets: 4, warmupSets: 0, workingSets: 3, reps: '15-20', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['Seated Calf Raise', 'Leg Press Calf Press'] },
          { name: 'Plank', sets: 4, warmupSets: 0, workingSets: 3, reps: '30-60s', earlySetRpe: 9, lastSetRpe: 10, restSeconds: 90, timeEstimate: 6, substitutions: ['LLPT Plank', 'Cable Crunch'] },
        ],
      },
    ],
  },
]

export function getProgramById(id: string): Program | undefined {
  return PROGRAMS.find((p) => p.id === id)
}

export function getProgramsByLevel(level: Program['level']): Program[] {
  return PROGRAMS.filter((p) => p.level === level)
}

export function getProgramsByFrequency(frequency: string): Program[] {
  return PROGRAMS.filter((p) => p.frequency.includes(frequency))
}
