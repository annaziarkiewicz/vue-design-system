import { describe, expect, it } from 'vitest'

import { useStorageKeys } from '@/composables/useStorageKeys'

describe('useStorageKeys', () => {
    it.each([
        ['Memory game', 'vue-memory-game'],
        ['  Super   Balls  ', 'vue-super-balls'],
        ['Binary Land', 'vue-binary-land'],
        ['TRAP THE CAT', 'vue-trap-the-cat'],
        ['Memory\tGame', 'vue-memory-game']
    ])('generates consistent keys for %s', (gameName, storageKey) => {
        expect(useStorageKeys(gameName)).toEqual({
            settingsKey: `${storageKey}-settings`,
            storageKey
        })
    })
})