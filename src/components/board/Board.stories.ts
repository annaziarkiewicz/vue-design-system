import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Board from '@/components/board/Board.vue'

const meta = {
    title: 'Components/Board',
    component: Board,
    parameters: {
        docs: {
            description: {
                component: 'A position-relative game board surface without game logic. Its dimensions are calculated from the column and row counts, tile size and optional 24 px border on each side. The default configuration measures 960 × 672 px, including the border. The checkerboard uses CSS gradients without individual cell elements or borders. Place game content and overlays inside the default slot. No events.'
            }
        }
    },
    args: {
        background: 'checkerboard',
        border: true,
        cols: 19,
        default: '',
        grid: false,
        overflowHidden: false,
        rows: 13,
        tileSize: 48,
        variant: 'dark'
    },
    argTypes: {
        background: {
            control: 'select',
            options: ['checkerboard', 'solid'],
            description: 'Background pattern.',
            table: { defaultValue: { summary: 'checkerboard' } }
        },
        border: {
            control: 'boolean',
            description: 'Includes a 24 px milk-200 outer border on every side.',
            table: { defaultValue: { summary: 'true' } }
        },
        cols: {
            control: { type: 'number', min: 1, step: 1 },
            description: 'Number of tile columns inside the border.',
            table: { defaultValue: { summary: '19' } }
        },
        default: {
            control: 'text',
            description: 'Game elements and overlays placed inside the board.',
            table: { category: 'Slots' }
        },
        grid: {
            control: 'boolean',
            description: 'Use CSS Grid for board content. The default layout is flexbox.',
            table: { defaultValue: { summary: 'false' } }
        },
        overflowHidden: {
            control: 'boolean',
            description: 'Clip content at the inner edge of the board border.',
            table: { defaultValue: { summary: 'false' } }
        },
        rows: {
            control: { type: 'number', min: 1, step: 1 },
            description: 'Number of tile rows inside the border.',
            table: { defaultValue: { summary: '13' } }
        },
        tileSize: {
            control: 'select',
            options: [24, 48, 72],
            description: 'Size in pixels of one square tile.',
            table: { defaultValue: { summary: '48' } }
        },
        variant: {
            control: 'select',
            options: ['light', 'dark'],
            description: 'Light or dark background colors.',
            table: { defaultValue: { summary: 'dark' } }
        }
    },
    render: (args) => ({
        components: { Board },
        setup: () => ({ args }),
        template: `
            <Board
                style="margin-inline: auto;"
                :background="args.background"
                :border="args.border"
                :cols="args.cols"
                :grid="args.grid"
                :overflow-hidden="args.overflowHidden"
                :rows="args.rows"
                :tile-size="args.tileSize"
                :variant="args.variant"
            >
                {{ args.default }}
            </Board>
        `
    })
} satisfies Meta<typeof Board>

export default meta

type Story = StoryObj<typeof meta>

export const DarkCheckerboard: Story = {}

export const LightCheckerboard: Story = {
    args: { variant: 'light' }
}

export const DarkSolid: Story = {
    args: { background: 'solid' }
}

export const LightSolid: Story = {
    args: { background: 'solid', variant: 'light' }
}

export const SmallTiles: Story = {
    args: { cols: 38, rows: 26, tileSize: 24 }
}

export const WithoutBorder: Story = {
    args: { border: false, cols: 9, rows: 9, tileSize: 72, variant: 'light' }
}