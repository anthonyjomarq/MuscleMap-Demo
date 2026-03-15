import { debounce } from '../debounce'

beforeEach(() => {
  jest.useFakeTimers()
})

afterEach(() => {
  jest.useRealTimers()
})

describe('debounce', () => {
  it('calls function only once after rapid invocations', () => {
    const fn = jest.fn()
    const debounced = debounce(fn, 500)

    debounced()
    debounced()
    debounced()
    debounced()
    debounced()

    expect(fn).not.toHaveBeenCalled()

    jest.advanceTimersByTime(500)

    expect(fn).toHaveBeenCalledTimes(1)
  })

  it('calls function with the latest arguments', () => {
    const fn = jest.fn()
    const debounced = debounce(fn, 300)

    debounced('a')
    debounced('b')
    debounced('c')

    jest.advanceTimersByTime(300)

    expect(fn).toHaveBeenCalledWith('c')
  })

  it('allows subsequent calls after delay has passed', () => {
    const fn = jest.fn()
    const debounced = debounce(fn, 200)

    debounced()
    jest.advanceTimersByTime(200)
    expect(fn).toHaveBeenCalledTimes(1)

    debounced()
    jest.advanceTimersByTime(200)
    expect(fn).toHaveBeenCalledTimes(2)
  })

  it('flush() fires pending call immediately', () => {
    const fn = jest.fn()
    const debounced = debounce(fn, 1000)

    debounced('urgent')
    expect(fn).not.toHaveBeenCalled()

    debounced.flush()
    expect(fn).toHaveBeenCalledTimes(1)
    expect(fn).toHaveBeenCalledWith('urgent')
  })

  it('flush() is a no-op when nothing is pending', () => {
    const fn = jest.fn()
    const debounced = debounce(fn, 1000)

    debounced.flush()
    expect(fn).not.toHaveBeenCalled()
  })

  it('flush() prevents the scheduled call from double-firing', () => {
    const fn = jest.fn()
    const debounced = debounce(fn, 500)

    debounced('data')
    debounced.flush()
    expect(fn).toHaveBeenCalledTimes(1)

    jest.advanceTimersByTime(500)
    expect(fn).toHaveBeenCalledTimes(1)
  })
})
