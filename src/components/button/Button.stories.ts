import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Button from '@/components/button/Button.vue'

const meta = {
    title: 'Components/Button',
    component: Button,
    parameters: { layout: 'centered' },
    args: {
        disabled: false,
        size: 'md',
        variant: 'milk'
    },
    render: args => ({
        components: { Button },
        setup: () => ({ args }),
        template: '<Button v-bind="args">Button</Button>'
    })
} satisfies Meta<typeof Button>

export default meta

export const Default: StoryObj<typeof meta> = {}