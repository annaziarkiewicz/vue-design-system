import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect } from 'storybook/test'

import StoryColors from '../../.storybook/components/StoryColors.vue'

import allowed from '../../.storybook/styles/_allowed.scss?raw'
import { colors } from '../../.storybook/colors'

const allowedColors = Array.from(allowed.matchAll(/#[\da-f]{6}/gi), ([value]) => ({ value }))
const groups = Object.entries(Object.groupBy(colors, color =>
    color.name.replace(/^\$(?:color-)?/, '').replace(/-\d+$/, '')
)).map(([name, entries]) => ({
    key: name,
    name: name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
    colors: entries ?? []
}))

const meta = {
    title: 'Styles/Colors/Color Palette',
    parameters: { docsOnlyPage: true }
} satisfies Meta

export default meta

export const Palette: StoryObj<typeof meta> = {
    tags: ['!dev'],
    render: (_, { globals }) => ({
        components: { StoryColors },
        setup: () => ({ allowedColors, globals, groups }),
        template: `
            <div class="ds-story-theme" :data-theme="globals.backgrounds?.value || 'art'">
                <div class="ds-docs">
                    <header class="ds-docs__header">
                        <h1 class="ds-docs__header-title">Color Palette</h1>
                        <div class="ds-docs__header-subtitle">
                            This palette shows the colors used in our design system.
                            Click a swatch to copy its SCSS variable name or, if it has none, its hex code.
                            To copy a hex code directly, click the code.
                        </div>
                    </header>
                    <div class="ds-docs__content">
                        <StoryColors v-for="group in groups" :key="group.key" :group="group.key" :heading="group.name" :colors="group.colors" />
                        <StoryColors heading="Allowed Hex Colors" :colors="allowedColors" mini />
                    </div>
                </div>
            </div>
        `
    }),
    play: async ({ canvas }) => {
        await expect(canvas.getAllByRole('listitem')).toHaveLength(colors.length + allowedColors.length)

        for (const color of colors) {
            await expect(canvas.getByText(color.name, { exact: true })).toBeVisible()
        }

        for (const color of allowedColors) {
            await expect(canvas.getByText(color.value, { exact: true })).toBeVisible()
        }
    }
}