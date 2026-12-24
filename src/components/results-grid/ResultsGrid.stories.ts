import type { Meta, StoryObj } from '@storybook/vue3-vite'

import ResultCard from '@/components/result-card/ResultCard.vue'
import ResultsGrid from '@/components/results-grid/ResultsGrid.vue'

const meta = {
    title: 'Components/ResultsGrid',
    component: ResultsGrid,
    parameters: {
        docs: {
            description: {
                component: 'Default slot for result cards. The grid uses three columns on desktop, two on tablet and one on mobile.'
            }
        }
    },
    args: {},
    render: (args) => ({
        components: { ResultCard, ResultsGrid },
        setup: () => ({ args }),
        template: `
            <div style="width: 100%; max-width: 960px; margin-inline: auto; padding: 24px; background: #B6B6AF;">
                <ResultsGrid>
                    <ResultCard v-for="name in ['Bengal', 'Siamese', 'Persian', 'Maine Coon']" :key="name" :heading="name" />
                </ResultsGrid>
            </div>
        `
    })
} satisfies Meta<typeof ResultsGrid>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}