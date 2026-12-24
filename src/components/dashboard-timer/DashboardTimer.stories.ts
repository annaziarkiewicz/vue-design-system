import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Dashboard from '@/components/dashboard/Dashboard.vue'
import DashboardTimer from '@/components/dashboard-timer/DashboardTimer.vue'

const meta = {
    title: 'Components/DashboardTimer',
    component: DashboardTimer,
    parameters: {
        docs: {
            description: {
                component: 'Formats a supplied time in seconds as minutes and seconds (MM:SS). Fractional seconds round up; negative time is displayed as 00:00. The parent controls the timer; this component does not count down by itself. No slots or events.'
            }
        }
    },
    args: {
        align: 'right',
        label: 'Time',
        time: 90
    },
    argTypes: {
        align: {
            control: 'select',
            options: ['left', 'center', 'right'],
            description: 'Text alignment.',
            table: { defaultValue: { summary: 'right' } }
        },
        label: {
            control: 'text',
            description: 'Label displayed before the formatted time.',
            table: { defaultValue: { summary: 'Time' } }
        },
        time: {
            control: { type: 'number', min: 0 },
            description: 'Initial time in seconds. Changing this value restarts the countdown.'
        }
    },
    render: (args) => ({
        components: { Dashboard, DashboardTimer },
        setup: () => {
            const positions = { center: 'center', left: 'start', right: 'end' }
            const remainingTime = ref(args.time)
            const restartFocused = ref(false)

            let timer: ReturnType<typeof setInterval> | undefined

            const slotName = computed(() => positions[args.align ?? 'right'])

            const stop = () => {
                if (timer !== undefined) {
                    clearInterval(timer)
                    timer = undefined
                }
            }

            const restart = () => {
                stop()

                remainingTime.value = Math.max(0, args.time)

                if (remainingTime.value === 0) return

                const deadline = Date.now() + remainingTime.value * 1000

                timer = setInterval(() => {
                    remainingTime.value = Math.max(0, (deadline - Date.now()) / 1000)

                    if (remainingTime.value === 0) stop()
                }, 1000)
            }

            watch(() => args.time, restart)

            onMounted(restart)
            onUnmounted(stop)

            return { args, remainingTime, restart, restartFocused, slotName }
        },
        template: `
            <div style="overflow-x: auto; width: 100%;">
                <Dashboard application-layout="landscape" style="width: 960px; margin-inline: auto;">
                    <template #[slotName]>
                        <DashboardTimer v-bind="args" :time="remainingTime" />
                    </template>
                </Dashboard>
                <div style="width: 960px; margin-inline: auto; text-align: center;">
                    <button
                        type="button"
                        style="margin-block-start: 16px; padding: 8px 16px; background: #E7E7E3; color: #5D5D55;"
                        :style="{ boxShadow: restartFocused ? '0 0 0 4px #5D5D55' : 'none' }"
                        @blur="restartFocused = false"
                        @click="restart"
                        @focus="restartFocused = true"
                    >
                        Restart
                    </button>
                </div>
            </div>
        `
    })
} satisfies Meta<typeof DashboardTimer>

export default meta

type Story = StoryObj<typeof meta>

export const Right: Story = {}

export const Left: Story = {
    args: { align: 'left' }
}

export const Center: Story = {
    args: { align: 'center' }
}