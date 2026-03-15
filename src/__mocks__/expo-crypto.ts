let counter = 0

export function randomUUID(): string {
  counter++
  return `mock-uuid-${counter}-${Math.random().toString(36).slice(2, 10)}`
}
