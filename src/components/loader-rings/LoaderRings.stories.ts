import type { Meta, StoryObj } from '@storybook/vue3-vite'

import LoaderRings from '@/components/loader-rings/LoaderRings.vue'

const meta = {
    title: 'Components/LoaderRings',
    component: LoaderRings,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Three expanding animated loading rings. The size prop controls the width and height in pixels. No slots or events.'
            }
        }
    },
    args: { size: 48 },
    argTypes: {
        size: { control: { type: 'number', min: 1 }, description: 'Loader size in pixels.', table: { defaultValue: { summary: '48' } } }
    }
} satisfies Meta<typeof LoaderRings>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Small: Story = {
    args: { size: 24 }
}

export const Medium: Story = {
    args: { size: 32 }
}