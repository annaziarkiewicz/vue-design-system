import { ref } from 'vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import { expect, fn } from 'storybook/test'

import ScreenContainer from '@/components/screen-container/ScreenContainer.vue'

const meta = {
    title: 'Components/ScreenContainer',
    component: ScreenContainer,
    parameters: {
        docs: {
            description: {
                component: 'A scrollable game screen container with a heading, optional subtitle, description and close button. Use the default slot for screen content. Optional settings actions display Save settings or the restart warning with Cancel and Continue. The parent controls the warning and handles all actions.'
            }
        }
    },
    args: {
        closeLabel: 'Close screen',
        default: 'Screen content',
        description: '',
        heading: 'Settings',
        onCancel: fn(),
        onClose: fn(),
        onContinue: fn(),
        'onSave-settings': fn(),
        settingsActions: false,
        settingsWarning: false,
        subtitle: '',
        variant: 'mint'
    },
    argTypes: {
        closeLabel: { control: 'text', description: 'Accessible label for the close button.' },
        default: { control: 'text', description: 'Content of the screen.', table: { category: 'Slots' } },
        description: { control: 'text', description: 'Optional introductory description above the default slot.' },
        heading: { control: 'text', description: 'Screen heading.' },
        onCancel: {
            control: false,
            description: 'Fires when Cancel is clicked.',
            table: { category: 'Events', type: { summary: '(event: MouseEvent) => void' } }
        },
        onClose: {
            control: false,
            description: 'Fires when the close button is activated (close).',
            table: { category: 'Events', type: { summary: '() => void' } }
        },
        onContinue: {
            control: false,
            description: 'Fires when Continue is clicked.',
            table: { category: 'Events', type: { summary: '(event: MouseEvent) => void' } }
        },
        'onSave-settings': {
            control: false,
            description: 'Fires when Save settings is clicked.',
            table: { category: 'Events', type: { summary: '(event: MouseEvent) => void' } }
        },
        settingsActions: { control: 'boolean', description: 'Show the settings action buttons.' },
        settingsWarning: { control: 'boolean', description: 'Replace Save settings with the restart warning and confirmation buttons.' },
        subtitle: { control: 'text', description: 'Optional text below the heading.' },
        variant: { control: 'select', options: ['mint', 'rose', 'navy'], description: 'Heading and close button color variant.' }
    },
    render: (args) => {
        const [, updateArgs] = useArgs()

        return {
            components: { ScreenContainer },
            setup: () => {
                const cancel = (event: MouseEvent) => {
                    args.onCancel?.(event)
                    updateArgs({ settingsWarning: false })
                }

                const confirm = (event: MouseEvent) => {
                    args.onContinue?.(event)
                    updateArgs({ settingsWarning: false })
                }

                const save = (event: MouseEvent) => {
                    args['onSave-settings']?.(event)
                    updateArgs({ settingsWarning: true })
                }

                return { args, cancel, confirm, save }
            },
            template: `
                <div style="position: relative; width: 100%; max-width: 960px; height: 576px;">
                    <ScreenContainer
                        :close-label="args.closeLabel"
                        :description="args.description"
                        :heading="args.heading"
                        :settings-actions="args.settingsActions"
                        :settings-warning="args.settingsWarning"
                        :subtitle="args.subtitle"
                        :variant="args.variant"
                        @cancel="cancel"
                        @close="args.onClose"
                        @continue="confirm"
                        @save-settings="save"
                    >
                        <p style="font-size: 20px; line-height: 1.5em; color: #5D5D55;">{{ args.default }}</p>
                    </ScreenContainer>
                </div>
            `
        }
    }
} satisfies Meta<typeof ScreenContainer>

export default meta

type Story = StoryObj<typeof meta>

export const Mint: Story = {}

export const Rose: Story = {
    args: { heading: 'High scores', subtitle: 'Local high score list', variant: 'rose' }
}

export const Navy: Story = {
    args: { heading: 'How to play', variant: 'navy' }
}

export const WithoutSubtitle: Story = {
    args: { subtitle: '' }
}

export const SettingsActions: Story = {
    args: {
        description: 'Customize the game to match your preferences before you start playing.',
        settingsActions: true
    }
}

export const SettingsWarning: Story = {
    args: {
        description: 'Customize the game to match your preferences before you start playing.',
        settingsActions: true,
        settingsWarning: true
    }
}

export const SettingsWarningNarrow: Story = {
    args: {
        description: 'Customize the game to match your preferences before you start playing.',
        settingsActions: true,
        settingsWarning: true
    },
    decorators: [(story) => ({
        components: { story },
        template: '<div style="width: 400px;"><story /></div>'
    })]
}

export const ConfirmSettings: Story = {
    tags: ['!dev', '!autodocs'],
    args: {
        description: 'Customize the game to match your preferences before you start playing.',
        settingsActions: true
    },
    render: (args) => ({
        components: { ScreenContainer },
        setup: () => {
            const warning = ref(false)

            const cancel = (event: MouseEvent) => {
                warning.value = false
                args.onCancel?.(event)
            }

            const confirm = (event: MouseEvent) => {
                warning.value = false
                args.onContinue?.(event)
            }

            const save = (event: MouseEvent) => {
                warning.value = true
                args['onSave-settings']?.(event)
            }

            return { args, cancel, confirm, save, warning }
        },
        template: `
            <div style="position: relative; width: 100%; max-width: 960px; height: 576px;">
                <ScreenContainer
                    :close-label="args.closeLabel"
                    :description="args.description"
                    :heading="args.heading"
                    :settings-actions="args.settingsActions"
                    :settings-warning="warning"
                    :variant="args.variant"
                    @cancel="cancel"
                    @continue="confirm"
                    @save-settings="save"
                >
                    <p>{{ args.default }}</p>
                </ScreenContainer>
            </div>
        `
    }),
    play: async ({ args, canvas, userEvent }) => {
        await expect(canvas.getByText(args.description ?? '')).toBeVisible()
        await userEvent.click(canvas.getByRole('button', { name: 'Save settings' }))

        await expect(args['onSave-settings']).toHaveBeenCalledOnce()
        await expect(await canvas.findByText('Changing these settings will restart your current game.')).toBeVisible()

        await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
        await expect(args.onCancel).toHaveBeenCalledOnce()
        await expect(await canvas.findByRole('button', { name: 'Save settings' })).toBeVisible()

        await userEvent.click(canvas.getByRole('button', { name: 'Save settings' }))
        await userEvent.click(await canvas.findByRole('button', { name: 'Continue' }))
        await expect(args.onContinue).toHaveBeenCalledOnce()
    }
}