import type { Meta, StoryObj } from '@storybook/vue3-vite'

import ResultHeader from '@/components/result-header/ResultHeader.vue'

const meta = {
    title: 'Components/ResultHeader',
    component: ResultHeader,
    parameters: {
        docs: {
            description: {
                component: 'Heading and optional description above it. The description slot accepts interactive content. The heading leaves room for the modal close button.'
            }
        }
    },
    args: {
        heading: 'Baltic coast',
        description: 'First published 1986'
    },
    render: (args) => ({
        components: { ResultHeader },
        setup: () => ({ args }),
        template: `
            <div style="width: 100%; max-width: 960px; margin-inline: auto; padding: 24px; background: #B6B6AF;">
                <ResultHeader :heading="args.heading" :description="args.description" />
            </div>
        `
    })
} satisfies Meta<typeof ResultHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const HeadingOnly: Story = {
    args: { description: '' }
}