import { ref } from 'vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { fn } from 'storybook/test'

import SearchBarPanel from '@/components/search-bar-panel/SearchBarPanel.vue'
import SearchBarSuggestions from '@/components/search-bar-suggestions/SearchBarSuggestions.vue'

const meta = {
    title: 'Components/SearchBarSuggestions',
    component: SearchBarSuggestions,
    parameters: {
        docs: {
            description: {
                component: 'Keyboard-navigable suggestion options for SearchBarPanel. Supports image shapes, missing images, an empty state and an optional footer. Search and data fetching stay in the application.'
            }
        }
    },
    args: {
        ariaLabel: 'Search suggestions',
        emptyMessage: 'No results found',
        imageRounded: true,
        imageShape: 'square',
        suggestions: [
            { id: 1, label: 'Result one', description: 'First suggestion' },
            { id: 2, label: 'Result two', description: 'Second suggestion' },
            { id: 3, label: 'Result three', description: 'Third suggestion' }
        ],
        withSelect: false,
        onClose: fn(),
        'onLoad-more': fn(),
        onSelect: fn()
    },
    argTypes: {
        ariaLabel: { control: 'text', description: 'Label for the parent listbox.' },
        countLabel: { control: 'text', description: 'Noun after the loaded and total counts.' },
        loadingMore: { control: 'boolean', description: 'Prevents repeated requests while loading.' },
        loadMoreError: { control: 'text', description: 'Error displayed above the retry button.' },
        loadMoreLabel: { control: 'text', description: 'Show the built-in footer when a button label is provided.' },
        'onLoad-more': { control: false, description: 'Request another page.', table: { category: 'Events' } },
        emptyMessage: { control: 'text', description: 'Text displayed when no suggestions exist.' },
        id: { control: 'text', description: 'Identifier for the parent listbox.' },
        imageRounded: { control: 'boolean', description: 'Rounds the suggestion image.' },
        imageShape: { control: 'select', options: ['square', 'landscape', 'portrait'], description: 'Image aspect ratio.' },
        suggestions: { control: 'object', description: 'Items with unique id, label and optional description and image.' },
        totalOptions: { control: { type: 'number', min: 0 }, description: 'Total number of available options, including unloaded results.' },
        withSelect: { control: 'boolean', description: 'Layout with a prepended select.' },
        footer: { control: false, description: 'Optional footer after the options.', table: { category: 'Slots' } },
        onClose: { control: false, description: 'Emits close when Escape is pressed.', table: { category: 'Events' } },
        onSelect: { control: false, description: 'Emits the selected suggestion.', table: { category: 'Events' } }
    },
    render: (args, { parameters }) => ({
        components: { SearchBarPanel, SearchBarSuggestions },
        setup: () => ({ args, showFooter: parameters.showFooter === true }),
        template: `
            <div style="width: 100%; max-width: 960px; margin-inline: auto; padding: 24px 36px; background: #B6B6AF;">
                <SearchBarPanel :aria-label="args.ariaLabel" :id="args.id" :with-select="args.withSelect">
                    <SearchBarSuggestions v-bind="args">
                        <template v-if="showFooter" #footer>
                            <div style="padding: 12px 32px;">Showing {{ args.suggestions.length }} results</div>
                        </template>
                    </SearchBarSuggestions>
                </SearchBarPanel>
            </div>
        `
    })
} satisfies Meta<typeof SearchBarSuggestions>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Landscape: Story = {
    args: { imageRounded: false, imageShape: 'landscape' }
}

export const Portrait: Story = {
    args: { imageRounded: false, imageShape: 'portrait' }
}

export const Empty: Story = {
    args: { suggestions: [] }
}

export const Scrollable: Story = {
    args: {
        suggestions: Array.from({ length: 12 }, (_, index) => ({ id: index + 1, label: `Result ${index + 1}` }))
    },
    parameters: { showFooter: true }
}

export const LoadMore: Story = {
    args: { countLabel: 'people', loadMoreLabel: 'Load next 2 people', totalOptions: 5 },
    render: args => ({
        components: { SearchBarPanel, SearchBarSuggestions },
        setup: () => {
            const loaded = ref(false)
            const more = [{ id: 4, label: 'Result four' }, { id: 5, label: 'Result five' }]
            const loadMore = () => {
                loaded.value = true
            }

            return { args, loaded, more, loadMore }
        },
        template: `
            <SearchBarPanel :aria-label="args.ariaLabel">
                <SearchBarSuggestions
                    :count-label="args.countLabel"
                    :loading-more="args.loadingMore"
                    :load-more-error="args.loadMoreError"
                    :total-options="args.totalOptions"
                    :load-more-label="loaded ? undefined : args.loadMoreLabel"
                    :suggestions="loaded ? [...args.suggestions, ...more] : args.suggestions"
                    @load-more="loadMore"
                />
            </SearchBarPanel>
        `
    })
}