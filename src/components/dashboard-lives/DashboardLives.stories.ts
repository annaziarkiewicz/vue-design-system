import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Dashboard from '@/components/dashboard/Dashboard.vue'
import DashboardLives from '@/components/dashboard-lives/DashboardLives.vue'

const meta = {
    title: 'Components/DashboardLives',
    component: DashboardLives,
    parameters: {
        docs: {
            description: {
                component: 'Displays remaining and lost lives as filled and empty heart icons. Receives the current and maximum number of lives from the parent. No slots or events.'
            }
        }
    },
    args: {
        lives: { current: 5, max: 5 }
    },
    argTypes: {
        lives: {
            control: 'object',
            description: 'An object with current and max numbers. Max determines the total number of hearts; current determines the filled hearts.'
        }
    },
    render: (args) => ({
        components: { Dashboard, DashboardLives },
        setup: () => ({ args }),
        template: `
            <div style="overflow-x: auto; width: 100%;">
                <Dashboard application-layout="landscape" style="width: 960px; margin-inline: auto;">
                    <template #start>Score: <b>120</b></template>
                    <template #center>Level: <b>1</b></template>
                    <template #end>
                        <DashboardLives :lives="args.lives" />
                    </template>
                </Dashboard>
            </div>
        `
    })
} satisfies Meta<typeof DashboardLives>

export default meta

type Story = StoryObj<typeof meta>

export const Full: Story = {}

export const PartiallyLost: Story = {
    args: { lives: { current: 3, max: 5 } }
}

export const Empty: Story = {
    args: { lives: { current: 0, max: 5 } }
}