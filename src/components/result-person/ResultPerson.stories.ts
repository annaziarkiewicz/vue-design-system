import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, fn } from 'storybook/test'

import ResultPerson from '@/components/result-person/ResultPerson.vue'

const image = new URL('../../assets/arrow.svg', import.meta.url).href

const meta = {
    title: 'Components/ResultPerson',
    component: ResultPerson,
    parameters: {
        docs: {
            description: {
                component: 'A 48 px avatar, heading and optional description. Set clickable to emit select using a native button.'
            }
        }
    },
    args: {
        avatar: image,
        clickable: false,
        heading: 'Alex Grey',
        description: 'Author',
        fallbackText: 'No image',
        onSelect: fn()
    },
    render: (args) => ({
        components: { ResultPerson },
        setup: () => ({ args }),
        template: `
            <div style="width: 100%; max-width: 960px; margin-inline: auto; padding: 24px; background: #B6B6AF;">
                <ResultPerson
                    :avatar="args.avatar"
                    :clickable="args.clickable"
                    :heading="args.heading"
                    :description="args.description"
                    :fallback-text="args.fallbackText"
                    @select="args.onSelect"
                />
            </div>
        `
    })
} satisfies Meta<typeof ResultPerson>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Clickable: Story = {
    args: { avatar: null, clickable: true },
    play: async ({ args, canvas, userEvent }) => {
        const button = canvas.getByRole('button')

        button.focus()
        await userEvent.keyboard('{Enter}')
        await expect(args.onSelect).toHaveBeenCalledTimes(1)
    }
}