import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useScores } from '@/composables/useScores'

const storageKey = 'vue-memory-game'
const storage = new Map<string, string>()

const score = (name: string, value: number, date = 1) => ({
    date,
    name,
    score: value
})

beforeEach(() => {
    storage.clear()

    vi.stubGlobal('localStorage', {
        getItem: vi.fn((key: string) => storage.get(key) ?? null),
        setItem: vi.fn((key: string, value: string) => storage.set(key, value))
    })
})

afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
})

describe('useScores', () => {
    it('returns an empty list when no ranking is stored', () => {
        expect(useScores(storageKey).getScores()).toEqual([])
    })

    it.each(['invalid JSON', '{}', 'null'])('handles invalid stored data: %s', value => {
        storage.set(storageKey, value)

        expect(useScores(storageKey).getScores()).toEqual([])
    })

    it('orders scores by score descending and date ascending for ties', () => {
        storage.set(storageKey, JSON.stringify([
            score('Late', 200, 3),
            score('First', 200, 1),
            score('Other', 100, 2)
        ]))

        expect(useScores(storageKey).getScores()).toEqual([
            score('First', 200, 1),
            score('Late', 200, 3),
            score('Other', 100, 2)
        ])
    })

    it('rejects invalid entries and permits names of 48 characters', () => {
        const valid = score('A'.repeat(48), 20)

        storage.set(storageKey, JSON.stringify([
            valid,
            score('A'.repeat(49), 100),
            score(' ', 99),
            score('Zero', 0),
            score('Negative', -1),
            score('Fraction', 1.5),
            score('Invalid date', 20, -1),
            null,
            {}
        ]))

        expect(useScores(storageKey).getScores()).toEqual([valid])
    })

    it('limits the ranking to eight results and requires a higher qualifying score when full', () => {
        const entries = Array.from({ length: 10 }, (_, index) => score(`Player ${index}`, index + 1))

        storage.set(storageKey, JSON.stringify(entries))

        const { getScores, isHighScore, maxItems } = useScores(storageKey)

        expect(maxItems).toBe(8)
        expect(getScores().map(item => item.score)).toEqual([10, 9, 8, 7, 6, 5, 4, 3])
        expect(isHighScore(3)).toBe(false)
        expect(isHighScore(4)).toBe(true)
    })

    it('adds a dated score only to the selected game ranking', () => {
        vi.spyOn(Date, 'now').mockReturnValue(1234)

        const ranking = useScores(storageKey)

        expect(ranking.isHighScore(100)).toBe(true)

        ranking.addScore({ name: 'Anna', score: 100 })

        expect(ranking.getScores()).toEqual([score('Anna', 100, 1234)])
        expect(useScores('vue-binary-land').getScores()).toEqual([])
    })

    it('handles inaccessible storage', () => {
        vi.stubGlobal('localStorage', {
            getItem: () => { throw new Error('Storage unavailable') },
            setItem: () => { throw new Error('Storage unavailable') }
        })

        const ranking = useScores(storageKey)

        expect(ranking.getScores()).toEqual([])
        expect(() => ranking.addScore({ name: 'Anna', score: 100 })).not.toThrow()
    })
})