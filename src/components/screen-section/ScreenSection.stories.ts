import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, within } from 'storybook/test'
import { ref } from 'vue'

import ScreenKey from '@/components/screen-key/ScreenKey.vue'
import ScreenSection from '@/components/screen-section/ScreenSection.vue'
import Slider from '@/components/slider/Slider.vue'

const meta = {
    title: 'Components/ScreenSection',
    component: ScreenSection,
    parameters: {
        docs: {
            description: {
                component: 'A shared section for game instructions or settings. Provides a heading, optional description and a default slot for custom content.'
            }
        }
    },
    args: {
        heading: 'Game controls:'
    },
    argTypes: {
        heading: { control: 'text', description: 'Section heading.' },
        description: { control: 'text', description: 'Optional section description.' }
    }
} satisfies Meta<typeof ScreenSection>

export default meta

type Story = StoryObj<typeof meta>

export const Instructions: Story = {
    render: args => ({
        components: { ScreenKey, ScreenSection },
        setup: () => ({ args }),
        template: `
            <div style="width: 320px; max-width: 100%; color: #51514B;">
                <ScreenSection :heading="args.heading" :description="args.description">
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <ScreenKey key-type="arrows" />
                        <div>Move between cards</div>
                    </div>
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <ScreenKey key-type="word">Enter / Space</ScreenKey>
                        <div>Reveal the selected card</div>
                    </div>
                </ScreenSection>
            </div>
        `
    }),
    play: async ({ canvas }) => {
        const group = canvas.getByRole('group', { name: 'Game controls:' })

        await expect(within(group).getByRole('heading', { name: 'Game controls:' })).toBeVisible()
        await expect(within(group).getByText('Move between cards')).toBeVisible()
        await expect(group).not.toHaveAttribute('aria-describedby')
    }
}

export const Settings: Story = {
    args: {
        description: 'Choose how many matching pairs to find.',
        heading: 'Number of pairs:'
    },
    render: args => ({
        components: { ScreenSection, Slider },
        setup: () => ({
            args,
            options: [
                { label: '4 pairs', value: 4 },
                { label: '6 pairs', value: 6 },
                { label: '8 pairs', value: 8 }
            ],
            selectedPairCount: ref(6)
        }),
        template: `
            <div style="width: 320px; max-width: 100%; color: #5D5D55;">
                <ScreenSection :heading="args.heading" :description="args.description">
                    <Slider color="rose" v-model="selectedPairCount" :options="options" />
                </ScreenSection>
            </div>
        `
    }),
    play: async ({ canvas }) => {
        const group = canvas.getByRole('group', { name: 'Number of pairs:' })

        await expect(group).toHaveAccessibleDescription('Choose how many matching pairs to find.')
        await expect(within(group).getByRole('radio', { name: '6 pairs' })).toBeChecked()
    }
}