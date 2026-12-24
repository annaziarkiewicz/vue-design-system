import type { Meta, StoryObj } from '@storybook/vue3-vite'

import ScreenMouse from '@/components/screen-mouse/ScreenMouse.vue'

const meta = {
    title: 'Components/ScreenMouse',
    component: ScreenMouse,
    parameters: {
        docs: {
            description: {
                component: 'A decorative mouse illustration with exactly one highlighted button for game instructions. The SVG is hidden from assistive technology. No slots or events.'
            }
        }
    },
    args: {
        button: 'left'
    },
    argTypes: {
        button: {
            control: 'select',
            options: ['left', 'middle', 'right'],
            description: 'The single highlighted mouse button: left in mint, middle in navy or right in rose.'
        }
    }
} satisfies Meta<typeof ScreenMouse>

export default meta

type Story = StoryObj<typeof meta>

export const LeftButton: Story = {}

export const MiddleButton: Story = {
    args: { button: 'middle' }
}

export const RightButton: Story = {
    args: { button: 'right' }
}