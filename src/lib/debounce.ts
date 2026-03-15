// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type DebouncedFn<T extends (...args: any[]) => any> = ((...args: Parameters<T>) => void) & {
  flush: () => void
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delayMs: number
): DebouncedFn<T> {
  let timeoutId: ReturnType<typeof setTimeout> | null = null
  let pendingArgs: Parameters<T> | null = null

  const debounced = (...args: Parameters<T>) => {
    pendingArgs = args
    if (timeoutId !== null) {
      clearTimeout(timeoutId)
    }
    timeoutId = setTimeout(() => {
      fn(...args)
      timeoutId = null
      pendingArgs = null
    }, delayMs)
  }

  debounced.flush = () => {
    if (timeoutId !== null && pendingArgs !== null) {
      clearTimeout(timeoutId)
      timeoutId = null
      fn(...pendingArgs)
      pendingArgs = null
    }
  }

  return debounced as DebouncedFn<T>
}
