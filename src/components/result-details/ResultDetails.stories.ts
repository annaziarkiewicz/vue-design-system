import { ref, watch } from 'vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, within } from 'storybook/test'

import ResultDetails from '@/components/result-details/ResultDetails.vue'
import ResultDetailsContainer from '@/components/result-details-container/ResultDetailsContainer.vue'
import ResultDetailsList from '@/components/result-details-list/ResultDetailsList.vue'
import ResultDetailsText from '@/components/result-details-text/ResultDetailsText.vue'
import ResultHeader from '@/components/result-header/ResultHeader.vue'
import ResultPerson from '@/components/result-person/ResultPerson.vue'

const meta = {
    title: 'Components/ResultDetails',
    component: ResultDetails,
    parameters: {
        docs: {
            description: {
                component: 'A controlled modal. The start slot uses 240 or 320 px on desktop. On mobile the header precedes the start slot and the default content.'
            }
        }
    },
    args: {
        modelValue: false,
        title: 'Book details',
        variant: 'wide'
    },
    render: (args) => ({
        components: {
            ResultDetails,
            ResultDetailsContainer,
            ResultDetailsList,
            ResultDetailsText,
            ResultHeader,
            ResultPerson
        },
        setup: () => {
            const open = ref(args.modelValue)

            watch(() => args.modelValue, value => {
                open.value = value
            })

            return { args, open }
        },
        template: `
            <div style="width: 100%; max-width: 960px; margin-inline: auto; padding: 24px; background: #B6B6AF;">
                <button type="button" @click="open = true">Open details</button>
                <ResultDetails v-model="open" :title="args.title" :variant="args.variant">
                    <template #start>
                        <ResultPerson heading="Alex Grey" description="Author" />
                    </template>
                    <template #header>
                        <ResultHeader heading="Baltic coast" description="First published 1986" />
                    </template>
                    <ResultDetailsContainer aria-label="Book information">
                        <ResultDetailsText description="An illustrated guide to coastal plants." />
                        <ResultDetailsList :items="[{ label: 'Pages', value: 240 }]" />
                    </ResultDetailsContainer>
                </ResultDetails>
            </div>
        `
    })
} satisfies Meta<typeof ResultDetails>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    play: async ({ canvas, canvasElement, userEvent }) => {
        const body = within(canvasElement.ownerDocument.body)

        await userEvent.click(canvas.getByRole('button', { name: 'Open details' }))
        await expect(await body.findByRole('dialog', { name: 'Book details' })).toBeVisible()
        await userEvent.keyboard('{Escape}')
        await expect(body.queryByRole('dialog')).toBeNull()
    }
}

export const Narrow: Story = {
    args: { variant: 'narrow' }
}