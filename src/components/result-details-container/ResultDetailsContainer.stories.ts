import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, fn } from 'storybook/test'

import ResultDetailsContainer from '@/components/result-details-container/ResultDetailsContainer.vue'
import ResultDetailsText from '@/components/result-details-text/ResultDetailsText.vue'

const meta = {
    title: 'Components/ResultDetailsContainer',
    component: ResultDetailsContainer,
    parameters: {
        docs: {
            description: {
                component: 'A labelled scroll region for the default slot. Set loading or error to replace it. Retry emits a request to the parent.'
            }
        }
    },
    args: {
        ariaLabel: 'Book details',
        error: null,
        loading: false,
        retryEnabled: true,
        onRetry: fn()
    },
    render: (args) => ({
        components: { ResultDetailsContainer, ResultDetailsText },
        setup: () => ({ args }),
        template: `
            <div style="width: 100%; max-width: 960px; margin-inline: auto; padding: 24px; background: #B6B6AF;">
                <div style="height: 260px; display: flex;">
                    <ResultDetailsContainer
                        :aria-label="args.ariaLabel"
                        :error="args.error"
                        :loading="args.loading"
                        :retry-enabled="args.retryEnabled"
                        @retry="args.onRetry"
                    >
                        <ResultDetailsText v-for="i in 8" :key="i" :heading="'Chapter ' + i" description="Coastal habitats" />
                    </ResultDetailsContainer>
                </div>
            </div>
        `
    })
} satisfies Meta<typeof ResultDetailsContainer>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Loading: Story = {
    args: { loading: true }
}

export const ErrorWithRetry: Story = {
    args: { error: 'Details unavailable.' },
    play: async ({ args, canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Retry' }))
        await expect(args.onRetry).toHaveBeenCalledTimes(1)
        await expect(canvas.getByRole('region')).toHaveFocus()
    }
}

export const ErrorWithoutRetry: Story = {
    args: { error: 'Details unavailable.', retryEnabled: false }
}