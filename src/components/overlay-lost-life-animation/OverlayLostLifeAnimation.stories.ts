import { ref } from 'vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Board from '@/components/board/Board.vue'
import OverlayLostLifeAnimation from '@/components/overlay-lost-life-animation/OverlayLostLifeAnimation.vue'

const meta = {
    title: 'Components/OverlayLostLifeAnimation',
    component: OverlayLostLifeAnimation,
    parameters: {
        docs: {
            description: {
                component: 'An animated broken heart that grows and fades out over one second. It plays when the component mounts. The Replay button belongs to the story only. No props, slots or events.'
            }
        }
    },
    render: () => ({
        components: { Board, OverlayLostLifeAnimation },
        setup: () => {
            const animationKey = ref(0)
            const replayFocused = ref(false)

            const replay = () => {
                animationKey.value += 1
            }

            return { animationKey, replay, replayFocused }
        },
        template: `
            <div style="width: fit-content; margin-inline: auto;">
                <button
                    type="button"
                    style="margin-block-end: 16px; padding: 8px 16px; background: #E7E7E3; color: #5D5D55;"
                    :style="{ boxShadow: replayFocused ? '0 0 0 4px #5D5D55' : 'none' }"
                    @blur="replayFocused = false"
                    @click="replay"
                    @focus="replayFocused = true"
                >
                    Replay animation
                </button>
                <Board>
                    <OverlayLostLifeAnimation :key="animationKey" />
                </Board>
            </div>
        `
    })
} satisfies Meta<typeof OverlayLostLifeAnimation>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}