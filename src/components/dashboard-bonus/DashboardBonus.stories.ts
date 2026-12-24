import type { Meta, StoryObj } from '@storybook/vue3-vite'

import icon from '@/assets/arrow.svg'
import DashboardBonus from '@/components/dashboard-bonus/DashboardBonus.vue'

const meta = {
    title: 'Components/DashboardBonus',
    component: DashboardBonus,
    args: {
        available: true,
        blocked: false,
        icon,
        label: 'Extra move',
        tooltip: 'Take an extra move',
        width: 24
    },
    parameters: {
        docs: {
            description: {
                component: 'Emits activate when available and unblocked. The default slot replaces the icon. Use az-dashboard-bonus__icon for repeated icons and az-dashboard-bonus__icon--disabled for empty positions.'
            }
        }
    }
} satisfies Meta<typeof DashboardBonus>

export default meta
type Story = StoryObj<typeof meta>

export const Available: Story = {}
export const Unavailable: Story = { args: { available: false, count: 0 } }
export const Blocked: Story = { args: { blocked: true } }
export const WithCount: Story = { args: { count: 3, pressed: true, width: 18 } }
export const Colored: Story = { args: { color: '#488E89' } }
export const Multiple: Story = {
    render: args => ({
        components: { DashboardBonus },
        setup: () => ({ args }),
        template: `
            <DashboardBonus v-bind="args">
                <span class="az-dashboard-bonus__icon" />
                <span class="az-dashboard-bonus__icon az-dashboard-bonus__icon--disabled" />
            </DashboardBonus>
        `
    })
}