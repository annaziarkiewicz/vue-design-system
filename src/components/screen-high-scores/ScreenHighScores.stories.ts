import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { fn } from 'storybook/test'

import ScreenHighScores from '@/components/screen-high-scores/ScreenHighScores.vue'

type ExampleScore = {
    date: number
    name: string
    score: number
}

const emptyStorageKey = 'storybook-screen-high-scores-empty'
const populatedStorageKey = 'storybook-screen-high-scores-populated'

const seedScores = (storageKey: string, scores: ExampleScore[]) => {
    const previousScores = localStorage.getItem(storageKey)

    localStorage.setItem(storageKey, JSON.stringify(scores))

    return () => {
        if (previousScores === null) {
            localStorage.removeItem(storageKey)
            return
        }

        localStorage.setItem(storageKey, previousScores)
    }
}

const meta = {
    title: 'Components/ScreenHighScores',
    component: ScreenHighScores,
    parameters: {
        docs: {
            description: {
                component: 'Displays the eight highest locally stored scores in descending order, using the supplied storage key. Empty positions show NO NAME and zero points. The examples use separate Storybook-only storage keys and restore their previous contents when the story is cleaned up. No slots; emits close when dismissed.'
            }
        }
    },
    args: {
        onClose: fn(),
        storageKey: emptyStorageKey
    },
    argTypes: {
        onClose: {
            control: false,
            description: 'Fires when the close button is activated (close).',
            table: { category: 'Events', type: { summary: '() => void' } }
        },
        storageKey: {
            control: false,
            description: 'Local storage key used by useScores. Fixed in these examples to isolate their sample data from real game scores.'
        }
    },
    render: (args) => ({
        components: { ScreenHighScores },
        setup: () => ({ args }),
        template: `
            <div style="position: relative; width: 960px; height: 684px; margin-inline: auto;">
                <ScreenHighScores :storage-key="args.storageKey" @close="args.onClose" />
            </div>
        `
    })
} satisfies Meta<typeof ScreenHighScores>

export default meta

type Story = StoryObj<typeof meta>

export const Empty: Story = {
    beforeEach: () => seedScores(emptyStorageKey, [])
}

export const WithScores: Story = {
    args: {
        storageKey: populatedStorageKey
    },
    beforeEach: () => seedScores(populatedStorageKey, [
        { date: 1, name: 'Alex', score: 1200 },
        { date: 2, name: 'Sam', score: 850 },
        { date: 3, name: 'Taylor', score: 500 },
        { date: 4, name: 'Jamie', score: 300 }
    ])
}