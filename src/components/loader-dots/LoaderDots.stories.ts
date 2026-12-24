import type { Meta, StoryObj } from '@storybook/vue3-vite'

import LoaderDots from '@/components/loader-dots/LoaderDots.vue'

const meta = {
    title: 'Components/LoaderDots',
    component: LoaderDots,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Three animated loading dots with an accessible Loading status. No props, slots or events.'
            }
        }
    }
} satisfies Meta<typeof LoaderDots>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}