import { ref } from 'vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Input from '@/components/input/Input.vue'

const meta = {
    title: 'Components/Input',
    component: Input,
    args: { label: 'Input', modelValue: '' },
    render: (args) => ({
        components: { Input },
        setup: () => ({ args, value: ref(args.modelValue) }),
        template: `<Input v-bind="args" v-model="value" />`
    })
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithoutHistory: Story = { args: { history: false } }

export const Number: Story = { args: { type: 'number', min: 0, modelValue: 12 } }