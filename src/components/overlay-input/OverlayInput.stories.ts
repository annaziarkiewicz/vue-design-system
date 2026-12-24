import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, fn } from 'storybook/test'

import Board from '@/components/board/Board.vue'
import OverlayInput from '@/components/overlay-input/OverlayInput.vue'

const meta = {
    title: 'Components/OverlayInput',
    component: OverlayInput,
    parameters: {
        docs: {
            description: {
                component: 'A modal name-entry overlay with an automatically focused input and keyboard focus management. Press Enter to submit a non-empty trimmed name (up to 45 characters), or click the close button. The parent decides what happens after either event. No slots.'
            },
            story: { inline: false, height: '704px' }
        }
    },
    args: {
        heading: 'New high score',
        onClose: fn(),
        onSubmit: fn(),
        placeholder: 'Enter your name'
    },
    argTypes: {
        heading: { control: 'text', description: 'Heading of the dialog.' },
        onClose: {
            control: false,
            description: 'Fires when the close button is activated (close).',
            table: { category: 'Events', type: { summary: '() => void' } }
        },
        onSubmit: {
            control: false,
            description: 'Fires on Enter with a validated, trimmed name (submit).',
            table: { category: 'Events', type: { summary: '(name: string) => void' } }
        },
        placeholder: { control: 'text', description: 'Placeholder shown in the name input.' }
    },
    render: (args) => ({
        components: { Board, OverlayInput },
        setup: () => ({ args }),
        template: `
            <Board style="margin-inline: auto;">
                <OverlayInput
                    :heading="args.heading"
                    :placeholder="args.placeholder"
                    @close="args.onClose"
                    @submit="args.onSubmit"
                />
            </Board>
        `
    })
} satisfies Meta<typeof OverlayInput>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const SubmitName: Story = {
    tags: ['!dev', '!autodocs'],
    play: async ({ args, canvas, userEvent }) => {
        const input = canvas.getByRole('textbox', { name: 'Your name' })

        await expect(input).toHaveFocus()
        await userEvent.keyboard('{Enter}')
        await expect(args.onSubmit).not.toHaveBeenCalled()

        await userEvent.type(input, '  Anna  ')
        await userEvent.keyboard('{Enter}')
        await expect(args.onSubmit).toHaveBeenCalledWith('Anna')

        await userEvent.click(canvas.getByRole('button', { name: 'Close score input' }))
        await expect(args.onClose).toHaveBeenCalledOnce()
    }
}