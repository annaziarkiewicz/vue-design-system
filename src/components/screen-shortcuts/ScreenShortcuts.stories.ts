import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect } from 'storybook/test'

import ScreenShortcuts from '@/components/screen-shortcuts/ScreenShortcuts.vue'

const meta = {
    title: 'Components/ScreenShortcuts',
    component: ScreenShortcuts,
    args: {
        hasSettings: false
    },
    argTypes: {
        hasSettings: {
            control: 'boolean',
            description: 'Displays the settings shortcut.'
        }
    }
} satisfies Meta<typeof ScreenShortcuts>

export default meta

type Story = StoryObj<typeof meta>

export const WithoutSettings: Story = {
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { name: 'Keyboard shortcuts:' })).toBeVisible()
        await expect(canvas.getByText('M', { exact: true })).toBeVisible()
        await expect(canvas.getByText('P', { exact: true })).toBeVisible()
        await expect(canvas.getByText('R', { exact: true })).toBeVisible()
        await expect(canvas.getByText('open menu')).toBeVisible()
        await expect(canvas.getByText('pause / resume')).toBeVisible()
        await expect(canvas.getByText('restart game')).toBeVisible()
        await expect(canvas.queryByText('S', { exact: true })).not.toBeInTheDocument()
        await expect(canvas.queryByText('open settings')).not.toBeInTheDocument()
    }
}

export const WithSettings: Story = {
    args: { hasSettings: true },
    play: async ({ canvas }) => {
        await expect(canvas.getByText('M', { exact: true })).toBeVisible()
        await expect(canvas.getByText('P', { exact: true })).toBeVisible()
        await expect(canvas.getByText('R', { exact: true })).toBeVisible()
        await expect(canvas.getByText('S', { exact: true })).toBeVisible()
        await expect(canvas.getByText('open settings')).toBeVisible()
    }
}