import { ref } from 'vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import { expect, fn, within } from 'storybook/test'

import Modal from '@/components/modal/Modal.vue'

const meta = {
    title: 'Components/Modal',
    component: Modal,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A teleported dialog with dark and light backgrounds, focus trapping, scroll locking and Escape or backdrop dismissal. The parent controls visibility through v-model.'
            }
        }
    },
    args: {
        default: 'Modal content',
        modelValue: false,
        title: 'Example modal',
        variant: 'dark',
        'onUpdate:modelValue': fn()
    },
    argTypes: {
        default: { control: 'text', description: 'Dialog content.', table: { category: 'Slots' } },
        modelValue: { control: 'boolean', description: 'Whether the dialog is visible.' },
        title: { control: 'text', description: 'Accessible dialog name.' },
        variant: { control: 'select', options: ['dark', 'light'], description: 'Dark uses milk-500; light uses milk-200.' },
        'onUpdate:modelValue': { control: false, description: 'Requests a visibility change.', table: { category: 'Events' } }
    },
    render: (args) => {
        const [, updateArgs] = useArgs()

        return {
            components: { Modal },
            setup: () => {
                const setOpen = (value: boolean) => {
                    updateArgs({ modelValue: value })
                    args['onUpdate:modelValue']?.(value)
                }

                return { args, setOpen }
            },
            template: `
                <button type="button" style="padding: 12px 24px; background: #E7E7E3; color: #5D5D55;" @click="setOpen(true)">
                    Open modal
                </button>
                <Modal :model-value="args.modelValue" :title="args.title" :variant="args.variant" @update:model-value="setOpen">
                    <div :style="{ width: '100%', padding: '80px 48px', fontSize: '20px', color: args.variant === 'light' ? '#5D5D55' : '#F3F3F0' }">
                        {{ args.default }}
                    </div>
                </Modal>
            `
        }
    }
} satisfies Meta<typeof Modal>

export default meta

type Story = StoryObj<typeof meta>

export const Dark: Story = {}

export const Light: Story = {
    args: { variant: 'light' }
}

export const OpenAndClose: Story = {
    tags: ['!dev', '!autodocs'],
    render: (args) => ({
        components: { Modal },
        setup: () => {
            const open = ref(args.modelValue)

            const setOpen = (value: boolean) => {
                open.value = value
                args['onUpdate:modelValue']?.(value)
            }

            return { args, open, setOpen }
        },
        template: `
            <button type="button" @click="setOpen(true)">Open modal</button>
            <Modal :model-value="open" :title="args.title" :variant="args.variant" @update:model-value="setOpen">
                <div>{{ args.default }}</div>
            </Modal>
        `
    }),
    play: async ({ args, canvas, userEvent }) => {
        const body = within(document.body)

        await userEvent.click(canvas.getByRole('button', { name: 'Open modal' }))
        await expect(args['onUpdate:modelValue']).toHaveBeenCalledWith(true)

        const dialog = await body.findByRole('dialog', { name: args.title })
        await expect(dialog).toBeVisible()
        await userEvent.click(within(dialog).getByRole('button', { name: 'Close modal' }))

        await expect(args['onUpdate:modelValue']).toHaveBeenCalledWith(false)
        await expect(dialog).not.toBeVisible()
    }
}