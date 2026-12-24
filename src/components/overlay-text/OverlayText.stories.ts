import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Board from '@/components/board/Board.vue'
import OverlayText from '@/components/overlay-text/OverlayText.vue'

const meta = {
    title: 'Components/OverlayText',
    component: OverlayText,
    parameters: {
        docs: {
            description: {
                component: 'A centered, animated text overlay for game messages such as PAUSED or GAME OVER. No slots or events.'
            }
        }
    },
    args: {
        color: 'milk',
        text: 'PAUSED'
    },
    argTypes: {
        color: {
            control: 'select',
            options: ['milk', 'mint', 'rose', 'navy'],
            description: 'Text color variant.',
            table: { defaultValue: { summary: 'milk' } }
        },
        text: { control: 'text', description: 'Message displayed in the overlay.' }
    },
    render: (args) => ({
        components: { Board, OverlayText },
        setup: () => ({ args }),
        template: `
            <Board style="margin-inline: auto;" :variant="args.color === 'milk' ? 'dark' : 'light'">
                <OverlayText :color="args.color" :text="args.text" />
            </Board>
        `
    })
} satisfies Meta<typeof OverlayText>

export default meta

type Story = StoryObj<typeof meta>

export const Milk: Story = {}

export const Mint: Story = {
    args: { color: 'mint', text: 'LEVEL COMPLETE' }
}

export const Rose: Story = {
    args: { color: 'rose', text: 'GAME OVER' }
}

export const Navy: Story = {
    args: { color: 'navy', text: 'READY' }
}