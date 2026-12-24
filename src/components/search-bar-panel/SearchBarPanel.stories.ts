import type { Meta, StoryObj } from '@storybook/vue3-vite'

import SearchBarPanel from '@/components/search-bar-panel/SearchBarPanel.vue'
import SearchBarSuggestions from '@/components/search-bar-suggestions/SearchBarSuggestions.vue'

const meta = {
    title: 'Components/SearchBarPanel',
    component: SearchBarPanel,
    parameters: {
        docs: {
            description: {
                component: 'Shared scrollable panel for search suggestions and filters. Supplies the listbox or region container and a default content slot.'
            }
        }
    },
    args: {
        ariaLabel: 'Search panel',
        id: 'storybook-search-panel',
        panelType: 'suggestions',
        withPrepend: false,
        withSelect: false
    },
    argTypes: {
        ariaLabel: { control: 'text', description: 'Accessible panel label.' },
        id: { control: 'text', description: 'Listbox identifier.' },
        panelType: { control: 'select', options: ['filters', 'suggestions'], description: 'Determines the role and layout.' },
        withPrepend: { control: 'boolean', description: 'Positions the panel below a prepended search control.' },
        withSelect: { control: 'boolean', description: 'Applies the suggestions layout with a select control.' },
        default: { control: false, description: 'Panel content.', table: { category: 'Slots' } }
    },
    render: (args) => ({
        components: { SearchBarPanel, SearchBarSuggestions },
        setup: () => {
            const suggestions = Array.from({ length: 10 }, (_, index) => ({
                id: index + 1,
                label: `Result ${index + 1}`,
                description: 'Search suggestion'
            }))

            return { args, suggestions }
        },
        template: `
            <div style="position: relative; width: 100%; max-width: 960px; min-height: 500px; margin-inline: auto; padding: 24px 36px; background: #B6B6AF;">
                <div style="position: relative; min-height: 72px;">
                    <SearchBarPanel v-bind="args">
                        <SearchBarSuggestions v-if="args.panelType === 'suggestions'" :suggestions="suggestions" />
                        <template v-else>
                            <label v-for="index in 6" :key="index">
                                <input type="checkbox"> Filter {{ index }}
                            </label>
                        </template>
                    </SearchBarPanel>
                </div>
            </div>
        `
    })
} satisfies Meta<typeof SearchBarPanel>

export default meta

type Story = StoryObj<typeof meta>

export const Suggestions: Story = {}

export const Filters: Story = {
    args: { ariaLabel: 'Search filters', panelType: 'filters' }
}

export const WithPrepend: Story = {
    args: { withPrepend: true, withSelect: true }
}