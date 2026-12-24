import { nextTick, ref, shallowRef } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { useFieldAccessibility, useFieldFocus } from '@/composables/useField'

const lifecycle = vi.hoisted(() => ({
    attrs: {} as Record<string, unknown>,
    unmount: [] as (() => void)[],
    update: [] as (() => void)[]
}))

vi.mock('vue', async (importOriginal) => {
    const vue = await importOriginal<typeof import('vue')>()

    return {
        ...vue,
        onBeforeUnmount: (callback: () => void) => lifecycle.unmount.push(callback),
        onBeforeUpdate: (callback: () => void) => lifecycle.update.push(callback),
        useAttrs: () => lifecycle.attrs,
        useId: () => 'field-id'
    }
})

const createField = () => {
    const ownerDocument = Object.assign(new EventTarget(), { activeElement: null as EventTarget | null })
    const field = Object.assign(new EventTarget(), {
        ownerDocument,
        labels: null,
        focus: () => {
            ownerDocument.activeElement = field
            field.dispatchEvent(new Event('focus'))
        }
    })
    const fieldRef = shallowRef(field as unknown as HTMLInputElement | null)

    return { field, fieldRef, ownerDocument }
}

afterEach(() => {
    lifecycle.unmount.splice(0).forEach(callback => callback())
    lifecycle.update.splice(0)
    Object.keys(lifecycle.attrs).forEach(key => delete lifecycle.attrs[key])
    vi.restoreAllMocks()
})

describe('useFieldFocus', () => {
    it('tracks keyboard focus and clears it on blur', () => {
        const { field, fieldRef } = createField()
        const focus = useFieldFocus(fieldRef)

        focus.focusField('keyboard')
        expect(focus.keyboardFocused.value).toBe(true)
        expect(focus.getFocusOrigin()).toBe('keyboard')
        field.dispatchEvent(new Event('blur'))
        expect(focus.keyboardFocused.value).toBe(false)
    })

    it('distinguishes mouse and keyboard focus', () => {
        const { fieldRef } = createField()
        const focus = useFieldFocus(fieldRef)

        focus.focusField('mouse')
        expect(focus.getFocusOrigin()).toBe('mouse')
        focus.focusField('keyboard')
        expect(focus.getFocusOrigin()).toBe('keyboard')
    })

    it('detaches document listeners when the field is removed', async () => {
        const { fieldRef, ownerDocument } = createField()
        const removeListener = vi.spyOn(ownerDocument, 'removeEventListener')
        const focus = useFieldFocus(fieldRef)

        focus.focusField('keyboard')
        fieldRef.value = null
        await nextTick()

        expect(focus.keyboardFocused.value).toBe(false)
        expect(removeListener).toHaveBeenCalledWith('keydown', expect.any(Function), true)
        expect(removeListener).toHaveBeenCalledWith('pointerdown', expect.any(Function), true)
    })
})

describe('useFieldAccessibility', () => {
    it('generates an id and exposes error accessibility attributes', () => {
        const error = ref('')
        const field = useFieldAccessibility(() => error.value)

        expect(field.fieldId.value).toBe('field-id')
        expect(field.describedBy.value).toBeUndefined()
        expect(field.ariaInvalid.value).toBeUndefined()
        error.value = 'Invalid value'
        expect(field.describedBy.value).toBe('field-id-error')
        expect(field.ariaInvalid.value).toBe('true')
    })

    it('preserves supplied attributes and updates them', () => {
        Object.assign(lifecycle.attrs, { id: 'custom', 'aria-describedby': 'hint', 'aria-invalid': 'grammar' })
        const error = ref('')
        const field = useFieldAccessibility(() => error.value)

        expect(field.fieldId.value).toBe('custom')
        expect(field.ariaInvalid.value).toBe('grammar')
        error.value = 'Invalid value'
        expect(field.describedBy.value).toBe('hint custom-error')
        lifecycle.attrs.id = 'updated'
        lifecycle.update.forEach(callback => callback())
        expect(field.describedBy.value).toBe('hint updated-error')
    })

    it('does not reference a hidden error message', () => {
        const field = useFieldAccessibility(() => 'Invalid value', () => false)

        expect(field.errorDescriptionId.value).toBeUndefined()
        expect(field.describedBy.value).toBeUndefined()
        expect(field.ariaInvalid.value).toBe('true')
    })
})
