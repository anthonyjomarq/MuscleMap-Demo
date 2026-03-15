export const colors = {
  bg: {
    primary: '#09090b',
    secondary: '#18181b',
    tertiary: '#27272a',
  },
  border: '#3f3f46',
  text: {
    primary: '#fafafa',
    secondary: '#d4d4d8',
    muted: '#b4b4bc', // Increased brightness for WCAG AA contrast
  },
  accent: '#00f0ff',
  accentMuted: '#0891b2',
  danger: '#ef4444',
  success: '#22c55e',
  warning: '#f59e0b',

  heat: {
    0: '#1e3a5f',
    1: '#2563eb',
    2: '#7c3aed',
    3: '#db2777',
    4: '#ea580c',
    5: '#dc2626',
  } as Record<number, string>,

  // Gladiator rank colors
  rank: {
    novice: '#6b7280',      // Gray - just starting
    warrior: '#22c55e',     // Green - proven fighter
    gladiator: '#3b82f6',   // Blue - arena champion
    champion: '#a855f7',    // Purple - tournament winner
    titan: '#f97316',       // Orange - legendary strength
    conqueror: '#ec4899',   // Pink - empire builder
    legend: '#eab308',      // Gold - eternal fame
    immortal: '#ef4444',    // Red - godlike status
    // Achievement tier colors (kept for backwards compatibility)
    bronze: '#cd7f32',
    silver: '#c0c0c0',
    gold: '#ffd700',
    platinum: '#e5e4e2',
  },

  // GitHub-style calendar intensity (3 levels) - made more vibrant for positive feedback
  calendar: {
    empty: '#27272a',       // No workouts
    level1: '#4ade80',      // 1 workout - bright green (celebrate any effort!)
    level2: '#22c55e',      // 2+ workouts (full green)
    todayActive: '#86efac', // Today with workout - extra bright for celebration
  },

  intensity: {
    none: '#3A3A3C',
    low: '#4A90E2',
    medium: '#50C8E8',
    high: '#F5A623',
    higher: '#E85D4E',
    max: '#D0021B',
  },

  // Recovery-aware muscle states
  recovery: {
    undertrained: '#4ade80',  // Soft green - train me
    ready: '#60a5fa',         // Neutral blue - at target, recovered
    recovering: '#fb923c',    // Orange - trained recently
    fatigued: '#ef4444',      // Red - high volume, not recovered
    overreached: '#991b1b',   // Dark red - far above target
  },

  split: {
    push: '#ef4444',
    pull: '#3b82f6',
    legs: '#22c55e',
    core: '#f59e0b',
  },

  system: {
    shadow: '#000',
  },
}

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 }
export const fontSize = { xxs: 10, xs: 12, sm: 14, md: 16, lg: 20, xl: 24, xxl: 32, timer: 64 }
export const radius = { sm: 4, md: 8, lg: 12, xl: 16, xxl: 24 }

export const sizes = {
  controlButton: 64,
  timerRing: 240,
}

export const MIN_TOUCH_SIZE = 44
