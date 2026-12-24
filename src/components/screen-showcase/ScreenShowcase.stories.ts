import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect } from 'storybook/test'

import ScreenShowcase from '@/components/screen-showcase/ScreenShowcase.vue'
import SearchBar from '@/components/search-bar/SearchBar.vue'

const image = new URL('../../assets/arrow.svg', import.meta.url).href

const tile = (name: string) => ({ name, href: '#' + name, image })
const six = [tile('A'), tile('B'), tile('C'), tile('D'), tile('E'), tile('F')] as const
const twelve = [...six, tile('G'), tile('H'), tile('I'), tile('J'), tile('K'), tile('L')] as const

const meta = {
    title: 'Components/ScreenShowcase',
    component: ScreenShowcase,
    parameters: {
        docs: {
            description: {
                component: 'Fixed grids accept exactly six or twelve items. Invalid counts hide the grid. Select emits the item and original MouseEvent. Call preventDefault on that event for in-app navigation.'
            }
        }
    },
    args: {
        animatedBackground: true,
        items: six,
        variant: '3x2'
    },
    render: (args) => ({
        components: { ScreenShowcase, SearchBar },
        setup: () => ({ args }),
        template: `
            <div style="position: relative; max-width: 960px; margin-inline: auto; padding: 136px 36px 24px; display: flex; flex-direction: column; background: #B6B6AF;">
                <SearchBar placeholder="Search examples" disabled />
                <ScreenShowcase
                    :animated-background="args.animatedBackground"
                    :items="args.items"
                    :variant="args.variant"
                />
            </div>
        `
    })
} satisfies Meta<typeof ScreenShowcase>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    play: async ({ canvas }) => {
        await expect(canvas.getAllByRole('link')).toHaveLength(6)
    }
}

export const FourByThree: Story = {
    args: { animatedBackground: false, items: twelve, variant: '4x3' }
}

export const SixByTwo: Story = {
    args: { animatedBackground: false, items: twelve, variant: '6x2' }
}