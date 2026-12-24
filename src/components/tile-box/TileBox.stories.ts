import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Board from '@/components/board/Board.vue'
import TileBox from '@/components/tile-box/TileBox.vue'

const variants = ['mint', 'rose', 'navy', 'milk', 'teal', 'cherry', 'sky', 'skin']

const meta = {
    title: 'Components/TileBox',
    component: TileBox,
    parameters: { layout: 'centered' },
    args: { appearance: 'classic', tileSize: 48, variant: 'mint' },
    argTypes: {
        appearance: {
            control: 'select',
            options: ['classic', 'beveled'],
            description: 'Choose classic or beveled edges for any tile color.'
        },
        tabIndex: {
            control: 'select',
            options: [undefined, 0, -1],
            description: 'Omit for a static tile. Use 0 for the active tab stop or -1 to move focus programmatically.'
        },
        tileSize: {
            control: 'select',
            options: [24, 36, 48, 72],
            description: 'Size in pixels of the square tile.'
        },
        variant: {
            control: 'select',
            options: variants,
            description: 'Color of the tile.'
        }
    }
} satisfies Meta<typeof TileBox>

export default meta

type Story = StoryObj<typeof meta>

export const SingleTile: Story = {}

export const Beveled: Story = {
    args: { appearance: 'beveled', tileSize: 36 }
}

export const ColorGrid: Story = {
    parameters: { controls: { exclude: ['variant'] } },
    argTypes: { tileSize: { options: [24, 48, 72] } },
    render: (args) => ({
        components: { Board, TileBox },
        setup: () => ({ args, variants }),
        template: `
            <Board
                style="display: grid; grid-template-columns: repeat(4, 1fr);"
                :border="false"
                :cols="4"
                :rows="2"
                :tile-size="args.tileSize"
            >
                <TileBox
                    v-for="(variant, index) in variants"
                    :key="variant"
                    :appearance="args.appearance"
                    :tab-index="index === 0 ? args.tabIndex : undefined"
                    :tile-size="args.tileSize"
                    :variant="variant"
                />
            </Board>
        `
    })
}

export const KeyboardFocus: Story = {
    ...ColorGrid,
    args: { tabIndex: 0 }
}