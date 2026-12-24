import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, fn } from 'storybook/test'

import ResultActionList from '@/components/result-action-list/ResultActionList.vue'

const meta = {
    title: 'Components/ResultActionList',
    component: ResultActionList,
    parameters: {
        docs: {
            description: {
                component: 'Comma-separated actions. Compact mode collapses more than two actions to the first and a count. Select returns the item and hover-change reports pointer presence.'
            }
        }
    },
    args: {
        compact: false,
        items: [
            { id: 1, label: 'Poland' },
            { id: 2, label: 'Sweden' },
            { id: 3, label: 'Denmark' }
        ],
        onSelect: fn(),
        'onHover-change': fn()
    },
    render: (args) => ({
        components: { ResultActionList },
        setup: () => ({ args }),
        template: `
            <div style="width: 100%; max-width: 960px; margin-inline: auto; padding: 24px; background: #B6B6AF;">
                <ResultActionList
                    :compact="args.compact"
                    :items="args.items"
                    @hover-change="args['onHover-change']"
                    @select="args.onSelect"
                />
            </div>
        `
    })
} satisfies Meta<typeof ResultActionList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    play: async ({ args, canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Sweden' }))
        await expect(args.onSelect).toHaveBeenCalledWith(args.items[1])
    }
}

export const Compact: Story = {
    args: { compact: true },
    play: async ({ canvas }) => {
        await expect(canvas.getAllByRole('button')).toHaveLength(1)
        await expect(canvas.getByText('+2')).toBeVisible()
    }
}