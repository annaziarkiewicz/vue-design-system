import { onBeforeUnmount, onMounted } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useIframeCommunication } from '@/composables/useIframeCommunication'

vi.mock('vue', async importOriginal => ({
    ...await importOriginal<typeof import('vue')>(),
    onBeforeUnmount: vi.fn(),
    onMounted: vi.fn()
}))

const parentOrigin = 'https://example.com'
const parent = { postMessage: vi.fn() }
const addWindowListener = vi.fn<(type: string, listener: (event: MessageEvent) => void) => void>()
const removeWindowListener = vi.fn()
const addDocumentListener = vi.fn<(type: string, listener: (event: KeyboardEvent) => void) => void>()
const removeDocumentListener = vi.fn()
const focus = vi.fn()
const dispatchEvent = vi.fn()
const querySelectorAll = vi.fn()

const mockWindow = {
    addEventListener: addWindowListener,
    parent,
    removeEventListener: removeWindowListener
}

const mockDocument = {
    addEventListener: addDocumentListener,
    querySelectorAll,
    referrer: `${parentOrigin}/portfolio`,
    removeEventListener: removeDocumentListener
}

const mount = () => {
    const instance = useIframeCommunication()
    vi.mocked(onMounted).mock.calls.at(-1)?.[0]()
    return instance
}

beforeEach(() => {
    vi.clearAllMocks()
    mockWindow.parent = parent
    mockDocument.referrer = `${parentOrigin}/portfolio`
    querySelectorAll.mockReturnValue([
        { hidden: true, getClientRects: () => [1], focus: vi.fn() },
        { hidden: false, getClientRects: () => [1], focus, dispatchEvent }
    ])
    vi.stubGlobal('window', mockWindow)
    vi.stubGlobal('document', mockDocument)
})

afterEach(() => {
    vi.mocked(onBeforeUnmount).mock.calls.forEach(([unmount]) => unmount())
    vi.unstubAllGlobals()
})

describe('useIframeCommunication', () => {
    it('does not register listeners or send messages outside an iframe', () => {
        vi.stubGlobal('window', { ...mockWindow, get parent() { return this } })

        const instance = mount()

        expect(instance.isIframe).toBe(false)
        expect(instance.iframeTheme.value).toBe('art')
        instance.closeModal()

        expect(addWindowListener).not.toHaveBeenCalled()
        expect(addDocumentListener).not.toHaveBeenCalled()
        expect(parent.postMessage).not.toHaveBeenCalled()
    })

    it('posts the close event only to the referrer origin', () => {
        const instance = mount()

        expect(instance.isIframe).toBe(true)
        instance.closeModal()

        expect(parent.postMessage).toHaveBeenCalledWith({ type: 'ad2m:modal-close' }, parentOrigin)
    })

    it('does not post when the parent origin is unavailable', () => {
        mockDocument.referrer = ''
        mount().closeModal()

        expect(parent.postMessage).not.toHaveBeenCalled()
    })

    it('responds to Escape unless already prevented', () => {
        mount()

        const listener = addDocumentListener.mock.calls[0][1]

        listener({ key: 'a', defaultPrevented: false } as KeyboardEvent)
        listener({ key: 'Escape', defaultPrevented: true } as KeyboardEvent)
        expect(parent.postMessage).not.toHaveBeenCalled()

        listener({ key: 'Escape', defaultPrevented: false } as KeyboardEvent)
        expect(parent.postMessage).toHaveBeenCalledOnce()
    })

    it('ignores messages from other origins, sources or types', () => {
        const instance = mount()

        const listener = addWindowListener.mock.calls[0][1]
        const message = {
            data: { type: 'ad2m:modal-ready', openedBy: 'keyboard', theme: 'dark' },
            origin: parentOrigin,
            source: parent
        }

        for (const invalid of [
            { ...message, origin: 'https://another.example' },
            { ...message, source: {} },
            { ...message, data: { type: 'other' } }
        ]) {
            listener(invalid as unknown as MessageEvent)
        }

        expect(focus).not.toHaveBeenCalled()
        expect(instance.iframeTheme.value).toBe('art')

        listener(message as unknown as MessageEvent)

        expect(instance.iframeTheme.value).toBe('dark')
        expect(focus).toHaveBeenCalledWith({ focusVisible: true })
        expect(dispatchEvent).toHaveBeenCalledWith(expect.objectContaining({
            type: 'ad2m:focus-origin',
            detail: 'keyboard'
        }))
    })

    it('receives all valid themes and falls back to art for missing or invalid values', () => {
        const instance = mount()
        const listener = addWindowListener.mock.calls[0][1]

        for (const [theme, expected] of [
            ['dark', 'dark'],
            ['light', 'light'],
            ['art', 'art'],
            ['dark', 'dark'],
            [undefined, 'art'],
            ['dark', 'dark'],
            ['unknown', 'art']
        ]) {
            listener({
                data: { type: 'ad2m:modal-ready', theme },
                origin: parentOrigin,
                source: parent
            } as unknown as MessageEvent)

            expect(instance.iframeTheme.value).toBe(expected)
        }
    })

    it('shares listeners and themes and resets after the last consumer unmounts', () => {
        const first = mount()
        const listener = addWindowListener.mock.calls[0][1]

        listener({
            data: { type: 'ad2m:modal-ready', theme: 'dark' },
            origin: parentOrigin,
            source: parent
        } as unknown as MessageEvent)

        const second = mount()

        expect(first.iframeTheme.value).toBe('dark')
        expect(second.iframeTheme.value).toBe('dark')

        expect(addWindowListener).toHaveBeenCalledOnce()
        expect(addDocumentListener).toHaveBeenCalledOnce()

        vi.mocked(onBeforeUnmount).mock.calls[0][0]()
        expect(removeWindowListener).not.toHaveBeenCalled()
        expect(second.iframeTheme.value).toBe('dark')

        vi.mocked(onBeforeUnmount).mock.calls[1][0]()
        expect(removeWindowListener).toHaveBeenCalledWith('message', addWindowListener.mock.calls[0][1])
        expect(removeDocumentListener).toHaveBeenCalledWith('keydown', addDocumentListener.mock.calls[0][1])
        expect(second.iframeTheme.value).toBe('art')
    })
})