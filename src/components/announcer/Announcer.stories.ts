import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Announcer from '@/components/announcer/Announcer.vue'

const meta = {
    title: 'Components/Announcer',
    component: Announcer,
    parameters: {
        docs: {
            description: {
                component: 'Announcer lets screen readers report game events, such as losing a life or matching a pair of cards, without moving keyboard focus. Mount Announcer once in GameBoard with an empty message and keep it mounted throughout the game. For each new announcement, update the reactive value bound to the text prop instead of adding another Announcer.'
            }
        }
    },
    args: {
        text: 'Game started'
    },
    argTypes: {
        text: {
            control: 'text',
            description: 'Message announced by the live region when its content changes.'
        }
    },
    render: (args) => ({
        components: { Announcer },
        setup: () => ({ args }),
        template: `
            <div>
                <p style="color: #5D5D55;">Announcement: {{ args.text }}</p>
                <Announcer :text="args.text" />
            </div>
        `
    })
} satisfies Meta<typeof Announcer>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}