import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect } from 'storybook/test'

import Dashboard from '@/components/dashboard/Dashboard.vue'
import DashboardTimer from '@/components/dashboard-timer/DashboardTimer.vue'
import DashboardTurn from '@/components/dashboard-turn/DashboardTurn.vue'

const meta = {
    title: 'Components/DashboardTurn',
    component: DashboardTurn,
    parameters: {
        docs: {
            description: {
                component: 'Displays whose turn it is in a game against AI. The parent supplies the current turn. No slots or events.'
            }
        }
    },
    args: {
        currentTurn: 'player'
    },
    argTypes: {
        currentTurn: {
            control: 'select',
            options: ['player', 'ai'],
            description: 'Current turn: the player or AI.'
        }
    },
    render: (args) => ({
        components: { Dashboard, DashboardTimer, DashboardTurn },
        setup: () => ({ args }),
        template: `
            <div style="overflow-x: auto; width: 100%;">
                <Dashboard application-layout="landscape" style="width: 960px; margin-inline: auto;">
                    <template #start>Matched pairs: <b>3</b></template>
                    <template #center>
                        <DashboardTurn :current-turn="args.currentTurn" />
                    </template>
                    <template #end>
                        <DashboardTimer :time="90" />
                    </template>
                </Dashboard>
            </div>
        `
    })
} satisfies Meta<typeof DashboardTurn>

export default meta

type Story = StoryObj<typeof meta>

export const Player: Story = {
    name: 'Your turn',
    play: async ({ canvas }) => {
        await expect(canvas.getByText('Your turn', { selector: '.az-turn' })).toBeVisible()
    }
}

export const Ai: Story = {
    name: 'AI\'s turn',
    args: { currentTurn: 'ai' },
    play: async ({ canvas }) => {
        await expect(canvas.getByText('AI\'s turn', { selector: '.az-turn' })).toBeVisible()
    }
}