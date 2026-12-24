import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Board from '@/components/board/Board.vue'
import TileWall from '@/components/tile-wall/TileWall.vue'

const meta = {
    title: 'Components/TileWall',
    component: TileWall,
    parameters: { layout: 'centered' },
    args: { tileSize: 48 },
    argTypes: {
        tileSize: {
            control: 'select',
            options: [24, 48, 72],
            description: 'Size in pixels of the square tile.'
        }
    }
} satisfies Meta<typeof TileWall>

export default meta

type Story = StoryObj<typeof meta>

export const SingleTile: Story = {}

export const WallGrid: Story = {
    render: (args) => ({
        components: { Board, TileWall },
        setup: () => ({ args }),
        template: `
            <Board
                style="display: grid; grid-template-columns: repeat(3, 1fr);"
                :border="false"
                :cols="3"
                :rows="3"
                :tile-size="args.tileSize"
            >
                <TileWall v-for="tile in 9" :key="tile" :tile-size="args.tileSize" />
            </Board>
        `
    })
}