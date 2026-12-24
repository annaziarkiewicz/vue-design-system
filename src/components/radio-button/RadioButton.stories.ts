import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import { expect, fn } from 'storybook/test'

import RadioButton from '@/components/radio-button/RadioButton.vue'

const meta = {
    title: 'Components/RadioButton',
    component: RadioButton,
    parameters: {
        docs: {
            description: {
                component: 'A native radio input with a visible label and mint, rose or navy styling. The parent owns the selected state. Use the same name for radios in one group and a unique id for each radio. The change event has no payload. No slots.'
            }
        }
    },
    args: {
        checked: false,
        id: 'storybook-radio-mint',
        label: 'Option',
        name: 'storybook-radio-mint-group',
        onChange: fn(),
        value: 'option',
        variant: 'mint'
    },
    argTypes: {
        checked: { control: 'boolean', description: 'Whether the radio is selected.' },
        id: { control: 'text', description: 'Unique input identifier, linked to the label.' },
        label: { control: 'text', description: 'Visible radio label.' },
        name: { control: 'text', description: 'Native radio group name.' },
        onChange: {
            control: false,
            description: 'Fires when the input selection changes (change).',
            table: { category: 'Events', type: { summary: '() => void' } }
        },
        value: { control: 'text', description: 'Native radio input value.' },
        variant: { control: 'select', options: ['mint', 'rose', 'navy'], description: 'Radio color variant.' }
    },
    render: (args) => {
        const [, updateArgs] = useArgs()

        return {
            components: { RadioButton },
            setup: () => {
                const select = () => {
                    updateArgs({ checked: true })
                    args.onChange?.()
                }

                return { args, select }
            },
            template: `
                <div style="padding: 16px; background: #E7E7E3; color: #5D5D55;">
                    <RadioButton
                        :checked="args.checked"
                        :id="args.id"
                        :label="args.label"
                        :name="args.name"
                        :value="args.value"
                        :variant="args.variant"
                        @change="select"
                    />
                </div>
            `
        }
    }
} satisfies Meta<typeof RadioButton>

export default meta

type Story = StoryObj<typeof meta>

export const Mint: Story = {}

export const Rose: Story = {
    args: { id: 'storybook-radio-rose', name: 'storybook-radio-rose-group', variant: 'rose' }
}

export const Navy: Story = {
    args: { id: 'storybook-radio-navy', name: 'storybook-radio-navy-group', variant: 'navy' }
}

export const Checked: Story = {
    args: { checked: true, id: 'storybook-radio-checked', name: 'storybook-radio-checked-group' }
}

export const Selection: Story = {
    tags: ['!dev', '!autodocs'],
    play: async ({ args, canvas, userEvent }) => {
        const radio = canvas.getByRole('radio', { name: args.label })

        await expect(radio).not.toBeChecked()
        await userEvent.click(radio)
        await expect(radio).toBeChecked()
        await expect(args.onChange).toHaveBeenCalledOnce()
    }
}