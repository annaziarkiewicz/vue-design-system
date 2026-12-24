import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import { expect, fn } from 'storybook/test'

import Board from '@/components/board/Board.vue'
import Slider from '@/components/slider/Slider.vue'

const meta = {
    title: 'Components/Slider',
    component: Slider,
    parameters: {
        docs: {
            description: {
                component: 'A discrete slider composed of native radio inputs. Each option has a label and a number, string or null value. The selected value is controlled by the parent via modelValue and update:modelValue. No slots.'
            }
        }
    },
    args: {
        color: 'mint',
        modelValue: 4,
        options: [
            { label: '3', value: 3 },
            { label: '4', value: 4 },
            { label: '5', value: 5 },
            { label: '6', value: 6 },
            { label: '7', value: 7 }
        ],
        'onUpdate:modelValue': fn()
    },
    argTypes: {
        color: { control: 'select', options: ['mint', 'rose', 'navy'], description: 'Color of the selected point.' },
        modelValue: { control: 'object', description: 'The currently selected option value, matched by strict equality.' },
        options: { control: 'object', description: 'Ordered options with a unique label and a value of type number, string or null.' },
        'onUpdate:modelValue': {
            control: false,
            description: 'Emits update:modelValue with the selected option value.',
            table: { category: 'Events', type: { summary: '(value: number | string | null) => void' } }
        }
    },
    render: (args) => {
        const [, updateArgs] = useArgs()

        return {
            components: { Board, Slider },
            setup: () => {
                const select = (value: number | string | null) => {
                    updateArgs({ modelValue: value })
                    args['onUpdate:modelValue']?.(value)
                }

                return { args, select }
            },
            template: `
                <Board
                    style="margin-inline: auto; display: flex; align-items: center;"
                    :background="'solid'"
                    :cols="10"
                    :rows="2"
                    variant="light"
                >
                    <Slider
                        :color="args.color"
                        :model-value="args.modelValue"
                        :options="args.options"
                        @update:model-value="select"
                    />
                </Board>
            `
        }
    }
} satisfies Meta<typeof Slider>

export default meta

type Story = StoryObj<typeof meta>

export const Mint: Story = {}

export const Rose: Story = {
    args: { color: 'rose' }
}

export const Navy: Story = {
    args: { color: 'navy' }
}

export const StringOptions: Story = {
    args: {
        modelValue: 'normal',
        options: [
            { label: 'Easy', value: 'easy' },
            { label: 'Normal', value: 'normal' },
            { label: 'Hard', value: 'hard' }
        ]
    }
}

export const NullOption: Story = {
    args: {
        modelValue: null,
        options: [
            { label: 'Off', value: null },
            { label: 'Low', value: 'low' },
            { label: 'High', value: 'high' }
        ]
    }
}

export const Selection: Story = {
    tags: ['!dev', '!autodocs'],
    play: async ({ args, canvas, userEvent }) => {
        await expect(canvas.getByRole('radio', { name: '4' })).toBeChecked()
        await userEvent.click(canvas.getByRole('radio', { name: '6' }))
        await expect(canvas.getByRole('radio', { name: '6' })).toBeChecked()
        await expect(args['onUpdate:modelValue']).toHaveBeenCalledWith(6)
    }
}