import type { Meta, StoryObj } from '@storybook/vue3-vite'

import backIdle from '@/components/tile-character/images/cat-stas-back-idle.png'
import backJump1 from '@/components/tile-character/images/cat-stas-back-jump-1.png'
import backJump2 from '@/components/tile-character/images/cat-stas-back-jump-2.png'
import backJump3 from '@/components/tile-character/images/cat-stas-back-jump-3.png'
import backRun1 from '@/components/tile-character/images/cat-stas-back-run-1.png'
import backRun2 from '@/components/tile-character/images/cat-stas-back-run-2.png'
import backSad from '@/components/tile-character/images/cat-stas-back-sad.png'
import ballBack from '@/components/tile-character/images/ball-basia-back.png'
import ballFront from '@/components/tile-character/images/ball-basia-front.png'
import ballSide from '@/components/tile-character/images/ball-basia-side.png'
import frontIdle from '@/components/tile-character/images/cat-stas-front-idle.png'
import frontJump1 from '@/components/tile-character/images/cat-stas-front-jump-1.png'
import frontJump2 from '@/components/tile-character/images/cat-stas-front-jump-2.png'
import frontJump3 from '@/components/tile-character/images/cat-stas-front-jump-3.png'
import frontRun1 from '@/components/tile-character/images/cat-stas-front-run-1.png'
import frontRun2 from '@/components/tile-character/images/cat-stas-front-run-2.png'
import frontSad from '@/components/tile-character/images/cat-stas-front-sad.png'
import pillBack from '@/components/tile-character/images/pill-basia-back.png'
import pillFront from '@/components/tile-character/images/pill-basia-front.png'
import pillSide from '@/components/tile-character/images/pill-basia-side.png'
import TileCharacter from '@/components/tile-character/TileCharacter.vue'

import type { AnimatedImages, CharacterDirection } from '@/types/character'

type Controls = {
    action: 'none' | 'jump' | 'sad'
    direction: CharacterDirection
    moving: boolean
    paused: boolean
    stepDuration: number
    tileSize: 24 | 48 | 72
    view: 'front' | 'back'
}

const catImages = {
    actions: {
        jump: {
            back: [backJump1, backJump2, backJump3],
            duration: 380,
            front: [frontJump1, frontJump2, frontJump3],
            loop: false
        },
        sad: { back: [backSad], front: [frontSad] }
    },
    back: { idle: backIdle, run: [backRun1, backRun2] },
    front: { idle: frontIdle, run: [frontRun1, frontRun2] }
} satisfies AnimatedImages

const meta: Meta<Controls> = {
    title: 'Components/TileCharacter',
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: [
                    'Use pill for three static views. Animated characters accept walk or run frames per view.',
                    'Walk inserts idle between frames when available. Run plays consecutive frames.',
                    'Standard mirrors side for left. Rotate turns front and back for horizontal movement.',
                    'Mirror keeps the selected view and flips right. Actions override movement until cleared.'
                ].join(' ')
            }
        }
    },
    args: { direction: 'down', tileSize: 48 },
    argTypes: {
        action: { control: 'select', options: ['none', 'jump', 'sad'] },
        direction: { control: 'radio', options: ['down', 'up', 'left', 'right'] },
        moving: { control: 'boolean' },
        paused: { control: 'boolean' },
        stepDuration: { control: { type: 'range', min: 100, max: 1000, step: 20 } },
        tileSize: { control: 'radio', options: [24, 48, 72] },
        view: { control: 'radio', options: ['front', 'back'] }
    }
}

export default meta

type Story = StoryObj<Controls>

const basia = (images: Record<'back' | 'front' | 'side', string>): Story => ({
    parameters: { controls: { include: ['direction', 'tileSize'] } },
    render: args => ({
        components: { TileCharacter },
        setup: () => ({ args, images }),
        template: `
            <TileCharacter :direction="args.direction" :images="images" :tile-size="args.tileSize" variant="pill" />
        `
    })
})

export const Pill = { ...basia({ back: pillBack, front: pillFront, side: pillSide }), name: 'Pill — Basia' }

export const Ball = { ...basia({ back: ballBack, front: ballFront, side: ballSide }), name: 'Ball — Basia' }

export const Animated: Story = {
    name: 'Animated — Staś',
    args: { action: 'none', direction: 'left', moving: true, paused: false, stepDuration: 300, view: 'front' },
    argTypes: { direction: { control: 'radio', options: ['left', 'right'] } },
    render: args => ({
        components: { TileCharacter },
        setup: () => ({ args, catImages }),
        template: `
            <TileCharacter
                :action="args.action === 'none' ? undefined : args.action"
                :direction="args.direction"
                :images="catImages"
                :moving="args.moving"
                orientation="mirror"
                :paused="args.paused"
                :step-duration="args.stepDuration"
                :tile-size="args.tileSize"
                variant="animated"
                :view="args.view"
            />
        `
    })
}