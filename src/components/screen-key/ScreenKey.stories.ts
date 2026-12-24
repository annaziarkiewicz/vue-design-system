import type { Meta, StoryObj } from '@storybook/vue3-vite'

import ScreenKey from '@/components/screen-key/ScreenKey.vue'

const meta = {
    title: 'Components/ScreenKey',
    component: ScreenKey,
    parameters: {
        docs: {
            description: {
                component: 'A non-interactive keyboard-key illustration for game instructions. The arrows variant renders the four arrow keys automatically; the other variants display the content of the default slot. No events.'
            }
        }
    },
    args: {
        default: 'P',
        keyType: 'letter'
    },
    argTypes: {
        default: { control: 'text', description: 'Key label; ignored by the arrows variant.', table: { category: 'Slots' } },
        keyType: { control: 'select', options: ['arrow', 'arrows', 'letter', 'word'], description: 'Keyboard illustration variant.' }
    },
    render: (args) => ({
        components: { ScreenKey },
        setup: () => ({ args }),
        template: `
            <ScreenKey :key-type="args.keyType">{{ args.default }}</ScreenKey>
        `
    })
} satisfies Meta<typeof ScreenKey>

export default meta

type Story = StoryObj<typeof meta>

export const Letter: Story = {}

export const Arrow: Story = {
    args: { default: '▲', keyType: 'arrow' }
}

export const Arrows: Story = {
    args: { default: '', keyType: 'arrows' }
}

export const Word: Story = {
    args: { default: 'SPACE', keyType: 'word' },
    render: (args) => ({
        components: { ScreenKey },
        setup: () => ({ args }),
        template: `
            <ScreenKey :key-type="args.keyType" :style="args.keyType === 'word' ? { width: '120px' } : undefined">
                {{ args.default }}
            </ScreenKey>
        `
    })
}