import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Cardboard from '@/layouts/cardboard/Cardboard.vue'

const meta = {
    title: 'Layouts/Cardboard/Docs',
    component: Cardboard,
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component: 'Cardboard wraps your page content and centers it horizontally. The global styles in main.scss set the background and text color on the body element.'
            },
            story: { inline: false, height: '320px' }
        }
    },
    args: {
        default: 'Game content'
    },
    argTypes: {
        default: {
            control: 'text',
            description: 'Content placed inside the centered layout.',
            table: { category: 'Slots' }
        }
    },
    render: (args) => ({
        components: { Cardboard },
        setup: () => ({ args }),
        template: `
            <Cardboard>
                <div style="padding: 24px; background: #E7E7E3; color: #5D5D55;">
                    {{ args.default }}
                </div>
            </Cardboard>
        `
    })
} satisfies Meta<typeof Cardboard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
    tags: ['!dev']
}