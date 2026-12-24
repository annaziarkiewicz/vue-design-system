import { ref } from 'vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import { expect, fn } from 'storybook/test'

import SearchBar from '@/components/search-bar/SearchBar.vue'
import SearchBarSelect from '@/components/search-bar-select/SearchBarSelect.vue'
import SearchBarSuggestions from '@/components/search-bar-suggestions/SearchBarSuggestions.vue'

import type { Suggestion } from '@/components/search-bar-suggestions/SearchBarSuggestions.vue'

const meta = {
    title: 'Components/SearchBar',
    component: SearchBar,
    parameters: {
        docs: {
            description: {
                component: 'Shared search input and submit button with loading feedback, optional select, extra search controls and a panel for suggestions or filters. The parent owns the query and search logic. Exposes focusInput().'
            }
        }
    },
    args: {
        buttonLabel: 'Search',
        disabled: false,
        loading: false,
        modelValue: '',
        panelOpen: false,
        placeholder: 'Search...',
        suggestionsEnabled: false,
        suggestionsOpen: false,
        'onClose-panel': fn(),
        'onClose-suggestions': fn(),
        onSearch: fn(),
        'onUpdate:modelValue': fn()
    },
    argTypes: {
        buttonLabel: { control: 'text', description: 'Submit button label.' },
        disabled: { control: 'boolean', description: 'Disables the submit button.' },
        loading: { control: 'boolean', description: 'Shows the loading rings.' },
        modelValue: { control: 'text', description: 'Search query.' },
        panelAriaLabel: { control: 'text', description: 'Accessible label for the panel.' },
        panelOpen: { control: 'boolean', description: 'Controls whether the suggestions or filters panel is shown.' },
        placeholder: { control: 'text', description: 'Input placeholder and accessible name.' },
        suggestionsEnabled: { control: 'boolean', description: 'Enables suggestion keyboard navigation.' },
        suggestionsId: { control: 'text', description: 'Optional listbox id; generated automatically when omitted.' },
        suggestionsOpen: { control: 'boolean', description: 'Identifies the open panel as a suggestions list.' },
        prepend: { control: false, description: 'Content before the text input.', table: { category: 'Slots' } },
        search: { control: false, description: 'Additional search controls.', table: { category: 'Slots' } },
        panel: { control: false, description: 'Suggestions or filters panel. Receives suggestionsId and withSelect.', table: { category: 'Slots' } },
        suggestions: { control: false, description: 'Alternative slot for suggestions. Receives suggestionsId and withSelect.', table: { category: 'Slots' } },
        'onClose-panel': { control: false, description: 'Requests closing the panel.', table: { category: 'Events' } },
        'onClose-suggestions': { control: false, description: 'Requests closing suggestions.', table: { category: 'Events' } },
        onSearch: { control: false, description: 'Emitted on submit.', table: { category: 'Events' } },
        'onUpdate:modelValue': { control: false, description: 'Emits the updated query.', table: { category: 'Events' } }
    },
    render: (args, { parameters }) => {
        const [, updateArgs] = useArgs()

        return {
            components: { SearchBar, SearchBarSelect, SearchBarSuggestions },
            setup: () => {
                const searchType = ref('all')
                const showFilters = parameters.showFilters === true
                const showSelect = parameters.showSelect === true
                const options = [
                    { label: 'All', value: 'all' },
                    { label: 'Title', value: 'title' },
                    { label: 'Name', value: 'name' }
                ]
                const suggestions = Array.from({ length: 10 }, (_, index) => ({
                    id: index + 1,
                    label: `Result ${index + 1}`,
                    description: 'Search suggestion'
                }))

                const closePanel = () => updateArgs({ panelOpen: false, suggestionsOpen: false })
                const closeSuggestions = () => {
                    closePanel()
                    args['onClose-suggestions']?.()
                }
                const close = () => {
                    closePanel()
                    args['onClose-panel']?.()
                }
                const updateQuery = (value: string) => {
                    updateArgs({ modelValue: value })
                    args['onUpdate:modelValue']?.(value)
                }
                const selectSuggestion = (suggestion: Suggestion) => {
                    updateQuery(suggestion.label)
                    closePanel()
                }
                const toggleFilters = () => updateArgs({ panelOpen: !args.panelOpen, suggestionsOpen: false })

                return { args, close, closeSuggestions, options, searchType, selectSuggestion, showFilters, showSelect, suggestions, toggleFilters, updateQuery }
            },
            template: `
                <div style="position: relative; width: 100%; max-width: 960px; min-height: 540px; margin-inline: auto; background: #B6B6AF;">
                    <SearchBar
                        :button-label="args.buttonLabel"
                        :disabled="args.disabled"
                        :loading="args.loading"
                        :model-value="args.modelValue"
                        :panel-aria-label="args.panelAriaLabel"
                        :panel-open="args.panelOpen"
                        :placeholder="args.placeholder"
                        :suggestions-enabled="args.suggestionsEnabled"
                        :suggestions-id="args.suggestionsId"
                        :suggestions-open="args.suggestionsOpen"
                        @close-panel="close"
                        @close-suggestions="closeSuggestions"
                        @search="args.onSearch"
                        @update:model-value="updateQuery"
                    >
                        <template v-if="showSelect" #prepend>
                            <SearchBarSelect v-model="searchType" :options="options" />
                        </template>
                        <template v-if="showFilters" #search>
                            <button type="button" :aria-expanded="args.panelOpen" @click="toggleFilters">Filters</button>
                        </template>
                        <template v-if="args.panelOpen" #panel="{ withSelect }">
                            <SearchBarSuggestions
                                v-if="args.suggestionsEnabled && args.suggestionsOpen"
                                :suggestions="suggestions"
                                :with-select="withSelect"
                                @close="closeSuggestions"
                                @select="selectSuggestion"
                            />
                            <template v-else>
                                <label v-for="index in 6" :key="index">
                                    <input type="checkbox"> Filter {{ index }}
                                </label>
                            </template>
                        </template>
                    </SearchBar>
                </div>
            `
        }
    }
} satisfies Meta<typeof SearchBar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Loading: Story = {
    args: { loading: true }
}

export const WithSelect: Story = {
    parameters: { showSelect: true }
}

export const WithSuggestions: Story = {
    args: { modelValue: 'Result', panelOpen: true, suggestionsEnabled: true, suggestionsOpen: true }
}

export const WithSelectAndSuggestions: Story = {
    args: { modelValue: 'Result', panelOpen: true, suggestionsEnabled: true, suggestionsOpen: true },
    parameters: { showSelect: true }
}

export const WithFilters: Story = {
    args: { panelOpen: true },
    parameters: { showFilters: true }
}

export const SubmitQuery: Story = {
    tags: ['!dev', '!autodocs'],
    render: (args) => ({
        components: { SearchBar },
        setup: () => {
            const query = ref(args.modelValue)

            const updateQuery = (value: string) => {
                query.value = value
                args['onUpdate:modelValue']?.(value)
            }

            return { args, query, updateQuery }
        },
        template: `
            <SearchBar
                :button-label="args.buttonLabel"
                :disabled="args.disabled"
                :loading="args.loading"
                :model-value="query"
                :placeholder="args.placeholder"
                @search="args.onSearch"
                @update:model-value="updateQuery"
            />
        `
    }),
    play: async ({ args, canvas, userEvent }) => {
        const input = canvas.getByRole('textbox', { name: args.placeholder })

        await userEvent.type(input, 'Memory')
        await expect(input).toHaveValue('Memory')
        await expect(args['onUpdate:modelValue']).toHaveBeenLastCalledWith('Memory')

        await userEvent.click(canvas.getByRole('button', { name: args.buttonLabel }))
        await expect(args.onSearch).toHaveBeenCalledOnce()
    }
}