import { ref } from 'vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Application from '@/components/application/Application.vue'
import Board from '@/components/board/Board.vue'
import Dashboard from '@/components/dashboard/Dashboard.vue'
import DashboardLives from '@/components/dashboard-lives/DashboardLives.vue'
import SearchBar from '@/components/search-bar/SearchBar.vue'
import SearchBarSelect from '@/components/search-bar-select/SearchBarSelect.vue'

const meta = {
    title: 'Components/Application',
    component: Application,
    parameters: {
        docs: {
            description: {
                component: 'Shared wrapper for applications and games. Detects iframe usage automatically through useIframeCommunication. The optional isIframe prop overrides detection for demonstrations or explicit embedding. The optional themes prop enables light, dark or both for a theme received from the parent iframe. Without a supported theme or outside an iframe, art is always used. Exposes applicationRef for access to the root section. No events.'
            }
        }
    },
    args: {
        finder: false,
        isIframe: false,
        layout: 'square',
        type: 'game',
        variant: 'dark'
    },
    argTypes: {
        default: {
            control: false,
            description: 'Application or game content.',
            table: { category: 'Slots' }
        },
        finder: {
            control: 'boolean',
            description: 'Landscape apps only. Reserves 136px above results, or 204px up to 480px wide when a direct SearchBar child has a prepend slot.'
        },
        isIframe: {
            control: 'boolean',
            description: 'Optional override of automatic iframe detection; removes the outer top margin when true.'
        },
        layout: {
            control: 'select',
            options: ['portrait', 'square', 'landscape'],
            description: 'Maximum app width: portrait 400px, square 648px, landscape 960px. Portrait and landscape apps have a minimum height of 680px. Ignored for games.',
            table: { defaultValue: { summary: 'square' } }
        },
        themes: {
            control: 'select',
            options: ['art', 'light', 'dark', 'both'],
            mapping: { art: undefined, both: ['light', 'dark'] },
            description: 'Optional theme or array of themes supported in an iframe. Art is always supported. Defaults to art.'
        },
        type: { control: 'select', options: ['app', 'game'], description: 'Selects the application or game wrapper class.' },
        variant: { control: 'select', options: ['light', 'dark'], description: 'Background variant for apps. Art and light use the selected milk color; dark uses grey-400.' }
    },
    render: (args, { parameters }) => ({
        components: { Application, Board, Dashboard, DashboardLives, SearchBar, SearchBarSelect },
        setup: () => {
            const query = ref('')
            const searchType = ref('all')
            const options = [
                { label: 'All', value: 'all' },
                { label: 'Title', value: 'title' }
            ]

            return { args, options, query, searchType, withPrepend: parameters.withPrepend }
        },
        template: `
            <div style="overflow-x: auto; width: 100%;">
                <Application
                    :style="{ width: args.type === 'game' ? 'fit-content' : undefined, marginInline: 'auto' }"
                    :finder="args.finder"
                    :is-iframe="args.isIframe"
                    :layout="args.layout"
                    :themes="args.themes"
                    :type="args.type"
                    :variant="args.variant"
                >
                    <template v-if="args.type === 'game'">
                        <Dashboard application-layout="landscape">
                            <template #start>Score: <b>120</b></template>
                            <template #center>Level: <b>1</b></template>
                            <template #end>
                                <DashboardLives :lives="{ current: 5, max: 5 }" />
                            </template>
                        </Dashboard>
                        <Board />
                    </template>
                    <template v-else>
                        <SearchBar
                            v-if="args.finder && args.layout === 'landscape'"
                            v-model="query"
                            button-label="Search"
                            placeholder="Search..."
                        >
                            <template v-if="withPrepend" #prepend>
                                <SearchBarSelect v-model="searchType" :options="options" />
                            </template>
                        </SearchBar>
                        <div>Application content</div>
                    </template>
                </Application>
            </div>
        `
    })
} satisfies Meta<typeof Application>

export default meta

type Story = StoryObj<typeof meta>

export const Game: Story = {}

export const App: Story = {
    args: { type: 'app' }
}

export const InsideIframe: Story = {
    args: { isIframe: true }
}

export const AppInsideIframe: Story = {
    args: { isIframe: true, type: 'app' }
}

export const AppLight: Story = { args: { type: 'app', variant: 'light' } }

export const Portrait: Story = {
    args: { layout: 'portrait', type: 'app', variant: 'light' }
}

export const Landscape: Story = {
    args: { layout: 'landscape', type: 'app' }
}

export const Finder: Story = {
    args: { finder: true, layout: 'landscape', type: 'app' }
}

export const FinderWithPrepend: Story = {
    args: Finder.args,
    parameters: { withPrepend: true }
}