jest.mock('@/lib/toast', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
    info: jest.fn(),
  },
}))

jest.mock('@react-native-async-storage/async-storage', () => {
  let store: Record<string, string> = {}
  return {
    __esModule: true,
    default: {
      setItem: jest.fn(async (key: string, value: string) => {
        store[key] = value
      }),
      getItem: jest.fn(async (key: string) => store[key] || null),
      removeItem: jest.fn(async (key: string) => {
        delete store[key]
      }),
      clear: jest.fn(async () => {
        store = {}
      }),
      multiRemove: jest.fn(async (keys: string[]) => {
        keys.forEach((k) => delete store[k])
      }),
    },
  }
})

import AsyncStorage from '@react-native-async-storage/async-storage'
import { saveSettings, loadSettings } from './storage'

beforeEach(async () => {
  await AsyncStorage.clear()
  jest.clearAllMocks()
})

describe('saveSettings / loadSettings', () => {
  it('persists and restores all 12 settings fields', async () => {
    const allSettings = {
      weightUnit: 'kg' as const,
      defaultRestTime: 120,
      soundEnabled: false,
      vibrationEnabled: false,
      keepAwake: true,
      plateCalculator: false,
      rpeTracking: true,
      autoRestTimer: true,
      showPreviousValues: false,
      smartSupersetScroll: true,
      inlineTimer: false,
      celebratePRs: false,
    }

    await saveSettings(allSettings)
    const loaded = await loadSettings()

    expect(loaded.weightUnit).toBe('kg')
    expect(loaded.defaultRestTime).toBe(120)
    expect(loaded.soundEnabled).toBe(false)
    expect(loaded.vibrationEnabled).toBe(false)
    expect(loaded.keepAwake).toBe(true)
    expect(loaded.plateCalculator).toBe(false)
    expect(loaded.rpeTracking).toBe(true)
    expect(loaded.autoRestTimer).toBe(true)
    expect(loaded.showPreviousValues).toBe(false)
    expect(loaded.smartSupersetScroll).toBe(true)
    expect(loaded.inlineTimer).toBe(false)
    expect(loaded.celebratePRs).toBe(false)
  })

  it('returns defaults when no settings saved', async () => {
    const loaded = await loadSettings()

    expect(loaded.weightUnit).toBe('lbs')
    expect(loaded.defaultRestTime).toBe(90)
    expect(loaded.soundEnabled).toBe(true)
    expect(loaded.vibrationEnabled).toBe(true)
    expect(loaded.keepAwake).toBe(false)
    expect(loaded.plateCalculator).toBe(true)
    expect(loaded.rpeTracking).toBe(false)
    expect(loaded.autoRestTimer).toBe(false)
    expect(loaded.showPreviousValues).toBe(true)
    expect(loaded.smartSupersetScroll).toBe(false)
    expect(loaded.inlineTimer).toBe(true)
    expect(loaded.celebratePRs).toBe(true)
  })

  it('handles partial settings from old schema gracefully', async () => {
    // Simulate old storage that only had weightUnit and defaultRestTime
    const oldData = JSON.stringify({
      schemaVersion: 1,
      data: { weightUnit: 'kg', defaultRestTime: 60 },
    })
    await AsyncStorage.setItem('musclemap_settings', oldData)

    const loaded = await loadSettings()

    // Old values preserved
    expect(loaded.weightUnit).toBe('kg')
    expect(loaded.defaultRestTime).toBe(60)
    // New fields get defaults
    expect(loaded.soundEnabled).toBe(true)
    expect(loaded.vibrationEnabled).toBe(true)
    expect(loaded.keepAwake).toBe(false)
  })

  it('migrates old livePersonalRecord to celebratePRs', async () => {
    const oldData = JSON.stringify({
      schemaVersion: 1,
      data: { weightUnit: 'lbs', defaultRestTime: 90, livePersonalRecord: false },
    })
    await AsyncStorage.setItem('musclemap_settings', oldData)

    const loaded = await loadSettings()
    expect(loaded.celebratePRs).toBe(false)
    expect((loaded as unknown as Record<string, unknown>).livePersonalRecord).toBeUndefined()
  })
})
