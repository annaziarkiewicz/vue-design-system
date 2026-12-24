import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, fn } from 'storybook/test'

import ResultActionList from '@/components/result-action-list/ResultActionList.vue'
import ResultCard from '@/components/result-card/ResultCard.vue'

const meta = {
    title: 'Components/ResultCard',
    component: ResultCard,
    parameters: {
        docs: {
            description: {
                component: 'The image slot and heading form one selectable card. The description slot replaces the text and can contain independent actions. The exposed focus(options?) method focuses the title button and returns whether focus succeeded.'
            }
        }
    },
    args: {
        heading: 'Norwegian Forest Cat',
        description: 'Norway',
        onSelect: fn()
    },
    render: (args) => ({
        components: { ResultActionList, ResultCard },
        setup: () => ({ args }),
        template: `
            <div style="width: 100%; max-width: 960px; margin-inline: auto; padding: 24px; background: #B6B6AF;">
                <ResultCard :heading="args.heading" :description="args.description" @select="args.onSelect">
                    <template #image>
                        <div style="background: #CFCFC9; height: 108px;"></div>
                    </template>
                    <template #description>
                        <ResultActionList :items="[{ id: 1, label: args.description }]" />
                    </template>
                </ResultCard>
            </div>
        `
    })
} satisfies Meta<typeof ResultCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    play: async ({ args, canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Norway' }))
        await expect(args.onSelect).not.toHaveBeenCalled()
        await userEvent.click(canvas.getByRole('button', { name: args.heading }))
        await expect(args.onSelect).toHaveBeenCalledTimes(1)
    }
}