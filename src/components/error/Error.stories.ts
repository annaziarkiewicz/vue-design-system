import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Error from '@/components/error/Error.vue'

const meta = {
    title: 'Components/Error',
    component: Error,
    parameters: {
        docs: {
            description: {
                component: 'Displays an alert message with an adjustable label and label color. A leading Error: prefix is removed from the message. No slots or events.'
            }
        }
    },
    args: {
        align: 'center',
        label: 'Error',
        labelColor: 'milk',
        message: 'Unable to load the results. Please try again.'
    },
    argTypes: {
        align: {
            control: 'select',
            options: ['left', 'center', 'right'],
            description: 'Horizontal alignment of the label and message.',
            table: { defaultValue: { summary: 'center' } }
        },
        label: { control: 'text', description: 'Text displayed before the message.' },
        labelColor: { control: 'select', options: ['milk', 'rose'], description: 'Label color: milk-100 or rose-200.' },
        message: { control: 'text', description: 'Alert message.' }
    },
    render: (args) => ({
        components: { Error },
        setup: () => ({ args }),
        template: `
            <div style="width: 100%; max-width: 960px; margin-inline: auto; padding: 24px; background: #B6B6AF;">
                <Error :align="args.align" :label="args.label" :label-color="args.labelColor" :message="args.message" />
            </div>
        `
    })
} satisfies Meta<typeof Error>

export default meta

type Story = StoryObj<typeof meta>

export const Milk: Story = {}

export const Rose: Story = {
    args: { labelColor: 'rose' }
}

export const CustomLabel: Story = {
    args: { label: 'Notice', message: 'No results found.' }
}