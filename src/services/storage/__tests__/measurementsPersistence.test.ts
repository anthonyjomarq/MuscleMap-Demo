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
import { saveMeasurements, loadMeasurements } from '../storage'

beforeEach(async () => {
  await AsyncStorage.clear()
  jest.clearAllMocks()
})

describe('saveMeasurements / loadMeasurements', () => {
  it('persists and restores measurement entries', async () => {
    const measurements = [
      {
        id: 'meas-1',
        date: '2025-01-15',
        weight: 185,
        chest: 42,
        waist: 34,
        createdAt: '2025-01-15T00:00:00.000Z',
        updatedAt: '2025-01-15T00:00:00.000Z',
      },
    ]

    await saveMeasurements(measurements)
    const loaded = await loadMeasurements()

    expect(loaded).toEqual(measurements)
  })

  it('returns empty array when nothing saved', async () => {
    const loaded = await loadMeasurements()
    expect(loaded).toEqual([])
  })
})
