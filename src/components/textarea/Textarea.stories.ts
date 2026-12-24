import { ref } from 'vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Textarea from '@/components/textarea/Textarea.vue'

const meta = {
    title: 'Components/Textarea',
    component: Textarea,
    args: { label: 'Textarea', modelValue: '' },
    render: (args) => ({
        components: { Textarea },
        setup: () => ({ args, value: ref(args.modelValue) }),
        template: `<Textarea v-bind="args" v-model="value" />`
    })
} satisfies Meta<typeof Textarea>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithoutHistory: Story = { args: { history: false } }