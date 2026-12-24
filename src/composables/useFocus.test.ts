import { effectScope, nextTick, ref, shallowRef } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useFocus } from '@/composables/useFocus'

class TestElement {
    constructor(private elementClass = 'tile') {}

    blur = vi.fn()
    classList = { contains: (name: string) => name === this.elementClass }
    focus = vi.fn()
}

const start = () => {
    const cols = ref(3)
    const elementsInert = ref(false)
    const elements = Array.from({ length: 6 }, () => new TestElement())
    const board = {
        contains: (element: TestElement) => elements.includes(element),
        querySelector: vi.fn(() => elements[0]),
        querySelectorAll: vi.fn(() => elements)
    }
    const gameBoardRef = shallowRef(board as unknown as HTMLElement)
    const scope = effectScope()
    const focus = scope.run(() => useFocus({
        cols,
        elementClass: 'tile',
        elementsInert,
        gameBoardRef
    }))!
    const press = (key: string, index: number, options: Partial<KeyboardEvent> = {}) => {
        const preventDefault = vi.fn()

        focus.handleNavigation({
            key,
            target: elements[index],
            preventDefault,
            ...options
        } as unknown as KeyboardEvent)

        return preventDefault
    }

    return { ...focus, board, cols, elements, elementsInert, press, scope }
}

let active: ReturnType<typeof start>
let mockDocument: { activeElement: TestElement | null }

beforeEach(() => {
    mockDocument = { activeElement: null }
    vi.stubGlobal('HTMLElement', TestElement)
    vi.stubGlobal('document', mockDocument)
    active = start()
})

afterEach(() => {
    active.scope.stop()
    vi.unstubAllGlobals()
})

describe('useFocus', () => {
    it('focuses the active keyboard element when the board is unlocked', async () => {
        active.focusActiveElement()
        await nextTick()

        expect(active.board.querySelector).toHaveBeenCalledWith('.tile[tabindex="0"]')
        expect(active.elements[0].focus).toHaveBeenCalledOnce()
    })

    it('updates the focused index when an element receives focus', () => {
        active.updateFocusedElement({ target: active.elements[4] } as unknown as FocusEvent)

        expect(active.focusedIndex.value).toBe(4)
    })

    it('stays on the last element of an incomplete row when moving right', async () => {
        active.elements.pop()
        active.updateFocusedElement({ target: active.elements[4] } as unknown as FocusEvent)
        active.press('ArrowRight', 4)
        await nextTick()

        expect(active.focusedIndex.value).toBe(4)
    })

    it.each([
        ['ArrowRight', 1, 2],
        ['ArrowLeft', 1, 0],
        ['ArrowDown', 1, 4],
        ['ArrowUp', 4, 1]
    ] as const)('moves focus on %s', async (key, from, to) => {
        expect(active.press(key, from)).toHaveBeenCalledOnce()
        await nextTick()

        expect(active.focusedIndex.value).toBe(to)
        expect(active.elements[to].focus).toHaveBeenCalledOnce()
    })

    it('does not wrap at the edges of a complete grid', async () => {
        active.updateFocusedElement({ target: active.elements[2] } as unknown as FocusEvent)
        expect(active.press('ArrowRight', 2)).toHaveBeenCalledOnce()
        await nextTick()

        expect(active.focusedIndex.value).toBe(2)
        expect(active.elements.every(element => element.focus.mock.calls.length === 0)).toBe(true)
    })

    it('ignores unsupported keys and modifier combinations', () => {
        expect(active.press('Enter', 0)).not.toHaveBeenCalled()
        expect(active.press('ArrowRight', 0, { ctrlKey: true })).not.toHaveBeenCalled()
        expect(active.focusedIndex.value).toBe(0)
    })

    it('blurs the focused board element and blocks navigation when locked', async () => {
        mockDocument.activeElement = active.elements[0]
        active.elementsInert.value = true
        await nextTick()

        expect(active.elements[0].blur).toHaveBeenCalledOnce()
        expect(active.press('ArrowRight', 0)).not.toHaveBeenCalled()

        active.focusActiveElement()
        await nextTick()
        expect(active.elements[0].focus).not.toHaveBeenCalled()
    })

    it('does not blur an element outside the board', async () => {
        const outside = new TestElement()
        mockDocument.activeElement = outside
        active.elementsInert.value = true
        await nextTick()

        expect(outside.blur).not.toHaveBeenCalled()
    })
})