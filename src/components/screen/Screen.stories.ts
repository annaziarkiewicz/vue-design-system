import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, fn } from 'storybook/test'

import Application from '@/components/application/Application.vue'
import Board from '@/components/board/Board.vue'
import Dashboard from '@/components/dashboard/Dashboard.vue'
import DashboardLives from '@/components/dashboard-lives/DashboardLives.vue'
import Screen from '@/components/screen/Screen.vue'
import ScreenIllustrations from '@/components/screen-illustrations/ScreenIllustrations.vue'

import screenCenter from '@/components/screen/images/screen-center.png'
import screenLeft from '@/components/screen/images/screen-left.png'
import screenRight from '@/components/screen/images/screen-right.png'

const meta = {
    title: 'Components/Screen',
    component: Screen,
    parameters: {
        docs: {
            description: {
                component: 'The game menu overlay. Displays the game title and any enabled action buttons, emitting the corresponding event when clicked. The parent decides how to change screens. Optional default and illustrations slots provide additional content.'
            }
        }
    },
    args: {
        buttonBackToGame: false,
        buttonHighScores: true,
        buttonHowToPlay: true,
        buttonPlayGame: true,
        buttonSettings: true,
        default: '',
        gameName: 'Game title',
        illustrations: '',
        'onBack-to-game': fn(),
        'onPlay-game': fn(),
        'onShow-high-scores': fn(),
        'onShow-how-to-play': fn(),
        'onShow-settings': fn()
    },
    argTypes: {
        buttonBackToGame: { control: 'boolean', description: 'Show the Back to game button.' },
        buttonHighScores: { control: 'boolean', description: 'Show the High scores button.' },
        buttonHowToPlay: { control: 'boolean', description: 'Show the How to play button.' },
        buttonPlayGame: { control: 'boolean', description: 'Show the Play game button.' },
        buttonSettings: { control: 'boolean', description: 'Show the Settings button.' },
        default: { control: 'text', description: 'Additional content after the illustrations slot.', table: { category: 'Slots' } },
        gameName: { control: 'text', description: 'Required, non-empty game title.' },
        illustrations: { control: 'text', description: 'Illustrations or other decorative content after the menu.', table: { category: 'Slots' } },
        'onBack-to-game': {
            control: false,
            description: 'Emits back-to-game with the click event.',
            table: { category: 'Events', type: { summary: '(event: MouseEvent) => void' } }
        },
        'onPlay-game': {
            control: false,
            description: 'Emits play-game with the click event.',
            table: { category: 'Events', type: { summary: '(event: MouseEvent) => void' } }
        },
        'onShow-high-scores': { control: false, description: 'Emits show-high-scores.', table: { category: 'Events' } },
        'onShow-how-to-play': { control: false, description: 'Emits show-how-to-play.', table: { category: 'Events' } },
        'onShow-settings': { control: false, description: 'Emits show-settings.', table: { category: 'Events' } }
    },
    render: (args, { parameters }) => ({
        components: { Application, Board, Dashboard, DashboardLives, Screen, ScreenIllustrations },
        setup: () => ({ args, images: parameters.screenImages }),
        template: `
            <Application layout="landscape" type="game">
                <Dashboard inert>
                    <template #start>Score: <b>0</b></template>
                    <template #center>Level: <b>1</b></template>
                    <template #end>
                        <DashboardLives :lives="{ current: 3, max: 3 }" />
                    </template>
                </Dashboard>

                <Board
                    border
                    :cols="19"
                    :rows="13"
                    :tile-size="48"
                    variant="dark"
                />

                <Screen
                    :button-back-to-game="args.buttonBackToGame"
                    :button-high-scores="args.buttonHighScores"
                    :button-how-to-play="args.buttonHowToPlay"
                    :button-play-game="args.buttonPlayGame"
                    :button-settings="args.buttonSettings"
                    :game-name="args.gameName"
                    @back-to-game="args['onBack-to-game']"
                    @play-game="args['onPlay-game']"
                    @show-high-scores="args['onShow-high-scores']"
                    @show-how-to-play="args['onShow-how-to-play']"
                    @show-settings="args['onShow-settings']"
                >
                    <template v-if="images || args.illustrations" #illustrations>
                        <ScreenIllustrations v-if="images" v-bind="images" />
                        <template v-else>{{ args.illustrations }}</template>
                    </template>
                    <template v-if="args.default" #default>{{ args.default }}</template>
                </Screen>
            </Application>
        `
    })
} satisfies Meta<typeof Screen>

export default meta

type Story = StoryObj<typeof meta>

export const MainMenu: Story = {
    args: { buttonSettings: false }
}

export const MenuWithSettings: Story = {
    name: 'Menu with Settings'
}

export const MenuWithIllustration: Story = {
    name: 'Menu with Illustration',
    args: { buttonSettings: true, gameName: 'Memory game' },
    parameters: {
        screenImages: {
            mint: { url: screenLeft, top: 120, left: 24, width: 240, height: 293 },
            rose: { url: screenCenter, bottom: 2, right: 160, width: 320, height: 204 },
            navy: { url: screenRight, top: 12, right: 12, width: 264, height: 268 }
        }
    },
    argTypes: { illustrations: { table: { disable: true } } }
}

export const MenuActions: Story = {
    tags: ['!dev', '!autodocs'],
    play: async ({ args, canvas, userEvent }) => {
        await expect(canvas.getByRole('heading', { name: args.gameName })).toBeVisible()

        await userEvent.click(canvas.getByRole('button', { name: 'Play game' }))
        await expect(args['onPlay-game']).toHaveBeenCalledOnce()

        await userEvent.click(canvas.getByRole('button', { name: 'High scores' }))
        await expect(args['onShow-high-scores']).toHaveBeenCalledOnce()

        await userEvent.click(canvas.getByRole('button', { name: 'How to play' }))
        await expect(args['onShow-how-to-play']).toHaveBeenCalledOnce()

        await userEvent.click(canvas.getByRole('button', { name: 'Settings' }))
        await expect(args['onShow-settings']).toHaveBeenCalledOnce()
    }
}