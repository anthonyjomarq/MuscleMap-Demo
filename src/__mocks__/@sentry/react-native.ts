export const init = jest.fn()
export const captureException = jest.fn()
export const withScope = jest.fn((callback: (scope: unknown) => void) => {
  callback({ setExtras: jest.fn() })
})
export const setUser = jest.fn()
export const wrap = jest.fn((component: unknown) => component)
