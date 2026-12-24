import type { Meta, StoryObj } from '@storybook/vue3-vite'

import ResultDetailsList from '@/components/result-details-list/ResultDetailsList.vue'

const meta = {
    title: 'Components/ResultDetailsList',
    component: ResultDetailsList,
    parameters: {
        docs: {
            description: {
                component: 'Label and value pairs. Supply formatted strings or numbers. An empty array hides the heading.'
            }
        }
    },
    args: {
        heading: 'Details',
        items: [
            { label: 'Language', value: 'Polish' },
            { label: 'Pages', value: 240 }
        ]
    },
    render: (args) => ({
        components: { ResultDetailsList },
        setup: () => ({ args }),
        template: `
            <div style="width: 100%; max-width: 960px; margin-inline: auto; padding: 24px; background: #B6B6AF;">
                <ResultDetailsList :heading="args.heading" :items="args.items" />
            </div>
        `
    })
} satisfies Meta<typeof ResultDetailsList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Empty: Story = {
    args: { items: [] }
}