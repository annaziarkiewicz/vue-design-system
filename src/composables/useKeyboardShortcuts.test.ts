import { onBeforeUnmount, onMounted, ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useKeyboardShortcuts } from '@/composables/useKeyboardShortcuts'

vi.mock('vue', async importOriginal => ({
    ...await importOriginal<typeof import('vue')>(),
    onBeforeUnmount: vi.fn(),
    onMounted: vi.fn()
}))

class TestElement {
    constructor(public isContentEditable = false, private input = false) {}

    matches = () => this.input
}

const addEventListener = vi.fn<(type: string, listener: (event: KeyboardEvent) => void) => void>()
const removeEventListener = vi.fn()

const start = () => {
    const gameScreen = ref('menu')
    const hasStartedGame = ref(false)
    const showInput = ref(false)
    const onMenu = vi.fn()
    const onPause = vi.fn()
    const onRestart = vi.fn()
    const onSettings = vi.fn()

    useKeyboardShortcuts({
        gameScreen,
        hasStartedGame,
        onMenu,
        onPause,
        onRestart,
        onSettings,
        showInput
    })

    vi.mocked(onMounted).mock.calls[0][0]()

    const listener = addEventListener.mock.calls[0][1]

    const press = (key: string, options: Partial<KeyboardEvent> = {}) => {
        const preventDefault = vi.fn()
        listener({ key, preventDefault, ...options } as KeyboardEvent)
        return preventDefault
    }

    return { gameScreen, hasStartedGame, onMenu, onPause, onRestart, onSettings, press, showInput }
}

beforeEach(() => {
    vi.clearAllMocks()
    vi.stubGlobal('HTMLElement', TestElement)
    vi.stubGlobal('window', { addEventListener, removeEventListener })
})

afterEach(() => {
    vi.unstubAllGlobals()
})

describe('useKeyboardShortcuts', () => {
    it('opens menu and settings case-insensitively', () => {
        const { onMenu, onSettings, press } = start()

        expect(press('M')).toHaveBeenCalledOnce()
        expect(onMenu).toHaveBeenCalledOnce()
        expect(press('s')).toHaveBeenCalledOnce()
        expect(onSettings).toHaveBeenCalledOnce()
    })

    it('allows pause and restart only in an active game', () => {
        const { gameScreen, hasStartedGame, onPause, onRestart, press } = start()

        expect(press('p')).not.toHaveBeenCalled()
        hasStartedGame.value = true
        expect(press('r')).not.toHaveBeenCalled()

        gameScreen.value = 'game'
        expect(press('P')).toHaveBeenCalledOnce()
        expect(press('R')).toHaveBeenCalledOnce()
        expect(onPause).toHaveBeenCalledOnce()
        expect(onRestart).toHaveBeenCalledOnce()
    })

    it('blocks shortcuts while a game input is showing', () => {
        const { onMenu, onSettings, press, showInput } = start()

        showInput.value = true

        expect(press('m')).not.toHaveBeenCalled()
        expect(press('s')).not.toHaveBeenCalled()
        expect(onMenu).not.toHaveBeenCalled()
        expect(onSettings).not.toHaveBeenCalled()
    })

    it.each([
        { repeat: true },
        { ctrlKey: true },
        { altKey: true },
        { metaKey: true },
        { isComposing: true },
        { defaultPrevented: true },
        { target: new TestElement(true) as unknown as EventTarget },
        { target: new TestElement(false, true) as unknown as EventTarget }
    ])('ignores protected keyboard events: %o', options => {
        const { onMenu, press } = start()

        expect(press('m', options)).not.toHaveBeenCalled()
        expect(onMenu).not.toHaveBeenCalled()
    })

    it('does not consume unsupported or unconfigured shortcuts', () => {
        useKeyboardShortcuts({ gameScreen: 'menu', hasStartedGame: false })
        vi.mocked(onMounted).mock.calls[0][0]()

        const listener = addEventListener.mock.calls[0][1]
        const preventDefault = vi.fn()

        for (const key of ['s', 'm', 'x']) {
            listener({ key, preventDefault } as unknown as KeyboardEvent)
        }

        expect(preventDefault).not.toHaveBeenCalled()
    })

    it('registers on mount and removes the same listener on unmount', () => {
        const { press } = start()

        expect(addEventListener).toHaveBeenCalledOnce()
        expect(press('x')).not.toHaveBeenCalled()

        vi.mocked(onBeforeUnmount).mock.calls[0][0]()

        expect(removeEventListener).toHaveBeenCalledWith('keydown', addEventListener.mock.calls[0][1])
    })
})