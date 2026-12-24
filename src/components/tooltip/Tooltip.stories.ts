import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Tooltip from '@/components/tooltip/Tooltip.vue'

const meta = {
    title: 'Components/Tooltip',
    component: Tooltip,
    parameters: {
        docs: {
            description: {
                component: 'Displays explanatory text for the default slot on hover or keyboard focus. The followCursor prop enables a tooltip that follows pointer movement.'
            }
        }
    },
    args: {
        followCursor: false,
        text: 'Additional information'
    },
    argTypes: {
        followCursor: { control: 'boolean', description: 'Whether the tooltip follows the cursor.' },
        text: { control: 'text', description: 'Tooltip text.' },
        default: { control: false, description: 'The element that triggers the tooltip.', table: { category: 'Slots' } }
    },
    render: (args) => ({
        components: { Tooltip },
        setup: () => ({ args }),
        template: `
            <div style="min-height: 120px; display: grid; justify-content: center; align-items: center;">
                <div style="position: relative;">
                    <Tooltip :follow-cursor="args.followCursor" :text="args.text">
                        <button type="button" style="padding: 12px 24px; background: #E7E7E3; border-radius: 12px; color: #5D5D55;">Hover me</button>
                    </Tooltip>
                </div>
            </div>
        `
    })
} satisfies Meta<typeof Tooltip>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const FollowCursor: Story = {
    args: { followCursor: true }
}