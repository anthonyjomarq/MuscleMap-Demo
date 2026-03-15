import { Audio } from 'expo-av'

let enabled = true

export function setSoundEnabled(value: boolean): void {
  enabled = value
}

let currentSound: Audio.Sound | null = null

export async function playTimerComplete(): Promise<void> {
  if (!enabled) return

  try {
    // Unload previous sound if still active
    if (currentSound) {
      try { await currentSound.unloadAsync() } catch {}
      currentSound = null
    }

    const { sound } = await Audio.Sound.createAsync(
      require('../../assets/timer-complete.mp3'),
      { shouldPlay: true }
    )
    currentSound = sound

    // Fallback cleanup: unload after 5 seconds regardless
    const cleanup = setTimeout(() => {
      try { sound.unloadAsync() } catch {}
      if (currentSound === sound) currentSound = null
    }, 5000)

    sound.setOnPlaybackStatusUpdate((status) => {
      if (status.isLoaded && status.didJustFinish) {
        clearTimeout(cleanup)
        try { sound.unloadAsync() } catch {}
        if (currentSound === sound) currentSound = null
      }
    })
  } catch {
    // Silently fail if sound can't be played
  }
}
