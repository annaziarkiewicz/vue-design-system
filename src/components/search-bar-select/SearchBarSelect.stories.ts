import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'

import SearchBarSelect from '@/components/search-bar-select/SearchBarSelect.vue'

const meta = {
    title: 'Components/SearchBarSelect',
    component: SearchBarSelect,
    parameters: {
        docs: {
            description: {
                component: 'A select control intended for the prepend slot of SearchBar. The parent supplies the options and controls the selected value. Supports keyboard navigation and outside-click dismissal.'
            }
        }
    },
    args: {
        ariaLabel: 'Search type',
        modelValue: 'all',
        options: [
            { label: 'All', value: 'all' },
            { label: 'Movies', value: 'movies' },
            { label: 'TV shows', value: 'series' },
            { label: 'People', value: 'people' }
        ],
        'onUpdate:modelValue': fn()
    },
    argTypes: {
        ariaLabel: { control: 'text', description: 'Accessible label.' },
        modelValue: { control: 'text', description: 'Selected option value.' },
        options: { control: 'object', description: 'Options with label and value.' },
        'onUpdate:modelValue': { control: false, description: 'Emits the selected value.', table: { category: 'Events' } }
    },
    render: (args) => {
        const [, updateArgs] = useArgs()

        return {
            components: { SearchBarSelect },
            setup: () => {
                const select = (value: string) => {
                    updateArgs({ modelValue: value })
                    args['onUpdate:modelValue']?.(value)
                }

                return { args, select }
            },
            template: `
                <div style="width: 100%; max-width: 480px; min-height: 280px; margin-inline: auto; padding: 24px; background: #B6B6AF;">
                    <div style="position: relative; width: fit-content;">
                        <SearchBarSelect :aria-label="args.ariaLabel" :model-value="args.modelValue" :options="args.options" @update:model-value="select" />
                    </div>
                </div>
            `
        }
    }
} satisfies Meta<typeof SearchBarSelect>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Selected: Story = {
    args: { modelValue: 'series' }
}