import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect } from 'storybook/test'

import ResultDetailsText from '@/components/result-details-text/ResultDetailsText.vue'

const meta = {
    title: 'Components/ResultDetailsText',
    component: ResultDetailsText,
    parameters: {
        docs: {
            description: {
                component: 'Text section with a heading and a responsive end inset. Empty text hides the entire section.'
            }
        }
    },
    args: {
        heading: 'Description',
        description: 'An illustrated guide to the plants of the Baltic coast.'
    },
    render: (args) => ({
        components: { ResultDetailsText },
        setup: () => ({ args }),
        template: `
            <div style="width: 100%; max-width: 960px; margin-inline: auto; padding: 24px; background: #B6B6AF;">
                <ResultDetailsText :heading="args.heading" :description="args.description" />
            </div>
        `
    })
} satisfies Meta<typeof ResultDetailsText>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const History: Story = {
    args: { heading: 'History', description: 'First published in 1986.' }
}

export const Empty: Story = {
    args: { description: '' },
    play: async ({ canvas }) => {
        await expect(canvas.queryByRole('heading', { level: 3 })).toBeNull()
    }
}