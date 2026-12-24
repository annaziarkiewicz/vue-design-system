import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useDelay } from '@/composables/useDelay'

beforeEach(() => {
    vi.useFakeTimers()
})

afterEach(() => {
    vi.clearAllTimers()
    vi.useRealTimers()
})

describe('useDelay', () => {
    it('runs an action once after the requested delay', () => {
        const { schedule } = useDelay()
        const action = vi.fn()

        schedule(action, 100)
        vi.advanceTimersByTime(99)
        expect(action).not.toHaveBeenCalled()

        vi.advanceTimersByTime(1)
        vi.advanceTimersByTime(100)
        expect(action).toHaveBeenCalledOnce()
    })

    it('resumes with the remaining delay after a pause', () => {
        const { pauseScheduledAction, resumeScheduledAction, schedule } = useDelay()
        const action = vi.fn()

        schedule(action, 100)
        vi.advanceTimersByTime(40)
        pauseScheduledAction()
        vi.advanceTimersByTime(500)
        expect(action).not.toHaveBeenCalled()

        resumeScheduledAction()
        vi.advanceTimersByTime(59)
        expect(action).not.toHaveBeenCalled()

        vi.advanceTimersByTime(1)
        expect(action).toHaveBeenCalledOnce()
    })

    it('does not resume while the supplied condition is false', () => {
        let allowed = false
        const { resumeScheduledAction, schedule } = useDelay(() => allowed)
        const action = vi.fn()

        schedule(action, 100)
        vi.advanceTimersByTime(200)
        expect(action).not.toHaveBeenCalled()

        allowed = true
        resumeScheduledAction()
        resumeScheduledAction()
        vi.advanceTimersByTime(100)
        expect(action).toHaveBeenCalledOnce()
    })

    it('replaces an earlier scheduled action', () => {
        const { schedule } = useDelay()
        const first = vi.fn()
        const second = vi.fn()

        schedule(first, 100)
        schedule(second, 50)
        vi.advanceTimersByTime(100)

        expect(first).not.toHaveBeenCalled()
        expect(second).toHaveBeenCalledOnce()
    })

    it('clears a pending or paused action', () => {
        const { clearScheduledAction, pauseScheduledAction, resumeScheduledAction, schedule } = useDelay()
        const action = vi.fn()

        schedule(action, 100)
        pauseScheduledAction()
        clearScheduledAction()
        resumeScheduledAction()
        vi.advanceTimersByTime(200)
        expect(action).not.toHaveBeenCalled()

        schedule(action, 100)
        clearScheduledAction()
        vi.advanceTimersByTime(200)
        expect(action).not.toHaveBeenCalled()
    })
})