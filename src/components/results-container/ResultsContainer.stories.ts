import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, fn } from 'storybook/test'

import ResultCard from '@/components/result-card/ResultCard.vue'
import ResultsContainer from '@/components/results-container/ResultsContainer.vue'

const meta = {
    title: 'Components/ResultsContainer',
    component: ResultsContainer,
    parameters: {
        docs: {
            description: {
                component: 'Loading takes priority over errors. When ready, the default slot fills ResultsGrid. Set alternativeLabel to offer a different search after an error.'
            }
        }
    },
    args: {
        alternativeLabel: '',
        error: null,
        loading: false,
        onAlternative: fn()
    },
    render: (args) => ({
        components: { ResultCard, ResultsContainer },
        setup: () => ({ args }),
        template: `
            <div style="width: 100%; max-width: 960px; margin-inline: auto; padding: 24px; background: #B6B6AF;">
                <ResultsContainer v-bind="args">
                    <ResultCard heading="North" description="Movie" />
                    <ResultCard heading="South" description="Series" />
                </ResultsContainer>
            </div>
        `
    })
} satisfies Meta<typeof ResultsContainer>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Loading: Story = {
    args: { loading: true }
}

export const Alternative: Story = {
    args: { error: 'No movies found.', alternativeLabel: 'Search series' },
    play: async ({ args, canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Search series' }))
        await expect(args.onAlternative).toHaveBeenCalledTimes(1)
    }
}