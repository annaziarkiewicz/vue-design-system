import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { applicationMaxWidths } from '@/composables/useApplicationLayout'

import Application from '@/components/application/Application.vue'
import Board from '@/components/board/Board.vue'
import Dashboard from '@/components/dashboard/Dashboard.vue'
import DashboardLives from '@/components/dashboard-lives/DashboardLives.vue'

import type { ApplicationLayout } from '@/composables/useApplicationLayout'

type DashboardArgs = {
    absolute: string
    absolutePosition: 'below' | 'overlay'
    center: string
    end: boolean
    layout: ApplicationLayout
    start: string
}

const meta = {
    title: 'Components/Dashboard',
    component: Dashboard,
    parameters: {
        docs: {
            description: {
                component: 'An application status bar with start, center and end slots. It supports center-only, two-column and three-column layouts. An additional absolute slot can appear below the dashboard or overlay it. No events.'
            }
        }
    },
    args: {
        absolute: '',
        absolutePosition: 'below',
        center: 'Level: 1',
        end: true,
        layout: 'square',
        start: 'Score: 120'
    },
    argTypes: {
        absolute: {
            control: 'text',
            description: 'Additional content positioned below or over the dashboard.',
            table: { category: 'Slots' }
        },
        absolutePosition: {
            control: 'select',
            options: ['below', 'overlay'],
            description: 'Placement of the absolute slot.',
            table: { defaultValue: { summary: 'below' } }
        },
        center: {
            control: 'text',
            description: 'Centered dashboard content.',
            table: { category: 'Slots' }
        },
        end: {
            control: false,
            description: 'End slot with the DashboardLives component.',
            table: { category: 'Slots' }
        },
        layout: {
            control: 'select',
            options: ['landscape', 'square', 'portrait'],
            description: 'Controls the side-column widths in the three-column layout. The story also adjusts the overall preview width to match the selected application layout.',
            table: { defaultValue: { summary: 'square' } }
        },
        start: {
            control: 'text',
            description: 'Content aligned to the start of the dashboard.',
            table: { category: 'Slots' }
        }
    },
    render: (args, { parameters }) => ({
        components: { Application, Board, Dashboard, DashboardLives },
        setup: () => {
            const showBoard = parameters.showBoard === true
            const widths = applicationMaxWidths

            const getLabel = (content: string) => {
                const separator = content.indexOf(':')

                return separator === -1 ? content : content.slice(0, separator + 1)
            }

            const getValue = (content: string) => {
                const separator = content.indexOf(':')

                return separator === -1 ? '' : content.slice(separator + 1).trim()
            }

            return { args, getLabel, getValue, showBoard, widths }
        },
        template: `
            <div style="overflow-x: auto; width: 100%;">
                <Application :layout="args.layout" type="game" style="min-height: 84px; margin-inline: auto;" :style="{ width: (showBoard ? widths.landscape : widths[args.layout]) + 'px' }">
                    <Dashboard :absolute-position="args.absolutePosition">
                        <template v-if="args.start" #start>
                            {{ getLabel(args.start) }} <b v-if="getValue(args.start)">{{ getValue(args.start) }}</b>
                        </template>
                        <template v-if="args.center" #center>
                            {{ getLabel(args.center) }} <b v-if="getValue(args.center)">{{ getValue(args.center) }}</b>
                        </template>
                        <template v-if="args.end" #end>
                            <DashboardLives :lives="{ current: 5, max: 5 }" />
                        </template>
                        <template v-if="args.absolute" #absolute>
                            <div
                                v-if="args.absolutePosition === 'overlay'"
                                style="height: 100%; display: flex; justify-content: center; align-items: center;"
                            >
                                <span>{{ getLabel(args.absolute) }} <b v-if="getValue(args.absolute)">{{ getValue(args.absolute) }}</b></span>
                            </div>
                            <span v-else>{{ getLabel(args.absolute) }} <b v-if="getValue(args.absolute)">{{ getValue(args.absolute) }}</b></span>
                        </template>
                    </Dashboard>
                    <Board v-if="showBoard" :cols="19" :rows="2" variant="dark" />
                </Application>
            </div>
        `
    })
} satisfies Meta<DashboardArgs>

export default meta

type Story = StoryObj<DashboardArgs>

export const Square: Story = {}

export const Portrait: Story = {
    args: { layout: 'portrait' }
}

export const Landscape: Story = {
    args: { layout: 'landscape' }
}

export const OneColumn: Story = {
    args: { center: 'App name', end: false, layout: 'portrait', start: '' }
}

export const TwoColumns: Story = {
    args: { center: '', layout: 'landscape' }
}

export const AbsoluteBelow: Story = {
    args: { absolute: 'Time: 01:30', layout: 'landscape' },
    parameters: { showBoard: true }
}

export const AbsoluteOverlay: Story = {
    args: { absolute: 'Time: 01:30', absolutePosition: 'overlay', center: '', layout: 'landscape' }
}