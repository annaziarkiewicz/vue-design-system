import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useTimer } from '@/composables/useTimer'

beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('window', { setInterval })
})

afterEach(() => {
    vi.clearAllTimers()
    vi.unstubAllGlobals()
    vi.useRealTimers()
})

describe('useTimer', () => {
    it('starts stopped with zero elapsed time', () => {
        const { isRunning, readElapsedMs } = useTimer(vi.fn())

        expect(isRunning()).toBe(false)
        expect(readElapsedMs()).toBe(0)
    })

    it('calls the callback at the default interval', () => {
        const onTick = vi.fn()
        const { isRunning, readElapsedMs, startTimer } = useTimer(onTick)

        startTimer()
        vi.advanceTimersByTime(99)
        expect(onTick).not.toHaveBeenCalled()

        vi.advanceTimersByTime(201)
        expect(onTick).toHaveBeenCalledTimes(3)
        expect(isRunning()).toBe(true)
        expect(readElapsedMs()).toBe(300)
    })

    it('supports a custom interval without starting a duplicate timer', () => {
        const onTick = vi.fn()
        const { startTimer } = useTimer(onTick, 50)

        startTimer()
        startTimer()
        vi.advanceTimersByTime(150)

        expect(onTick).toHaveBeenCalledTimes(3)
    })

    it('pauses and resumes without counting time spent paused', () => {
        const onTick = vi.fn()
        const { isRunning, pauseTimer, readElapsedMs, startTimer } = useTimer(onTick)

        startTimer()
        vi.advanceTimersByTime(250)
        expect(pauseTimer()).toBe(250)
        expect(isRunning()).toBe(false)

        vi.advanceTimersByTime(500)
        expect(readElapsedMs()).toBe(250)
        expect(onTick).toHaveBeenCalledTimes(2)

        startTimer()
        vi.advanceTimersByTime(150)
        expect(readElapsedMs()).toBe(400)
        expect(onTick).toHaveBeenCalledTimes(3)
    })

    it('resets elapsed time and stops further ticks', () => {
        const onTick = vi.fn()
        const { isRunning, readElapsedMs, resetTimer, startTimer } = useTimer(onTick)

        startTimer()
        vi.advanceTimersByTime(200)
        resetTimer()
        vi.advanceTimersByTime(300)

        expect(isRunning()).toBe(false)
        expect(readElapsedMs()).toBe(0)
        expect(onTick).toHaveBeenCalledTimes(2)
    })
})