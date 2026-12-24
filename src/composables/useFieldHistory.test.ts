import { describe, expect, it, vi } from 'vitest'

import { useFieldHistory, useFieldHistoryEvents } from '@/composables/useFieldHistory'

import type { FieldHistoryState } from '@/composables/useFieldHistory'

const state = (value: string): FieldHistoryState => ({
    direction: 'none',
    end: value.length,
    start: value.length,
    value
})

const createField = (numeric = false) => {
    const field = {
        disabled: false,
        readOnly: false,
        value: '1',
        selectionDirection: 'none',
        selectionStart: numeric ? null : 1,
        selectionEnd: numeric ? null : 1,
        setSelectionRange: vi.fn(),
        dispatchEvent: vi.fn()
    }
    const history = useFieldHistoryEvents(() => true)
    const edit = (value: string) => {
        history.onBeforeInput({ target: field, inputType: 'insertText' } as unknown as InputEvent)
        field.value = value
        history.onHistoryInput({ target: field, inputType: 'insertText' } as unknown as InputEvent)
    }
    const press = (key: string, options: Partial<KeyboardEvent> = {}) => {
        const preventDefault = vi.fn()

        history.onHistoryKeydown({ target: field, key, ctrlKey: true, preventDefault, ...options } as unknown as KeyboardEvent)

        return preventDefault
    }

    return { field, edit, press, history }
}

describe('useFieldHistory', () => {
    it('restores values and selections in both directions', () => {
        const history = useFieldHistory()
        const previous: FieldHistoryState = { value: 'abc', start: 0, end: 2, direction: 'backward' }
        history.recordFieldHistory(previous)

        expect(history.restoreFieldHistory(state('abcd'))).toEqual(previous)
        expect(history.restoreFieldHistory(previous, true)).toEqual(state('abcd'))
    })

    it('clears redo after a new edit and isolates history instances', () => {
        const history = useFieldHistory()
        const other = useFieldHistory()
        history.recordFieldHistory(state('a'))
        history.restoreFieldHistory(state('ab'))
        history.recordFieldHistory(state('a'))

        expect(history.hasFieldHistory(true)).toBe(false)
        expect(other.hasFieldHistory()).toBe(false)
        history.clearFieldHistory()
        expect(history.restoreFieldHistory(state('ac'))).toBeUndefined()
    })

    it('limits history to 24 states', () => {
        const history = useFieldHistory()
        Array.from({ length: 25 }, (_, index) => history.recordFieldHistory(state(String(index))))

        for (let index = 24; index >= 1; index -= 1) {
            expect(history.restoreFieldHistory(state(String(index + 1)))).toEqual(state(String(index)))
        }

        expect(history.hasFieldHistory()).toBe(false)
    })

    it('synchronizes a native undo with the recorded history', () => {
        const history = useFieldHistory()
        history.recordFieldHistory(state('a'))
        history.recordFieldHistory(state('ab'))
        history.synchronizeFieldHistory(state('abc'), state('a'))

        expect(history.hasFieldHistory()).toBe(false)
        expect(history.restoreFieldHistory(state('a'), true)).toEqual(state('ab'))
    })
})

describe('useFieldHistoryEvents', () => {
    it.each([false, true])('supports undo and redo with numeric field: %s', (numeric) => {
        const { field, edit, press } = createField(numeric)
        edit('12')
        expect(press('z')).toHaveBeenCalledOnce()
        expect(field.value).toBe('1')
        expect(press('y')).toHaveBeenCalledOnce()
        expect(field.value).toBe('12')
        press('z', { ctrlKey: false, metaKey: true })
        expect(field.value).toBe('1')
        press('Z', { ctrlKey: false, metaKey: true, shiftKey: true })
        expect(field.value).toBe('12')
        press('z')
        press('Z', { shiftKey: true })
        expect(field.value).toBe('12')
        expect(field.setSelectionRange).toHaveBeenCalledTimes(numeric ? 0 : 6)
        expect(field.dispatchEvent).toHaveBeenCalledTimes(6)
    })

    it('ignores shortcuts for readonly fields and unrelated modifiers', () => {
        const { field, edit, press } = createField()
        edit('12')
        expect(press('z', { altKey: true })).not.toHaveBeenCalled()
        field.readOnly = true
        expect(press('z')).not.toHaveBeenCalled()
        expect(field.value).toBe('12')
    })

    it('handles cancelable native history events', () => {
        const { field, edit, history } = createField()
        edit('12')
        const preventDefault = vi.fn()
        history.onBeforeInput({ target: field, inputType: 'historyUndo', cancelable: true, preventDefault } as unknown as InputEvent)

        expect(preventDefault).toHaveBeenCalledOnce()
        expect(field.value).toBe('1')
    })
})
