import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Copyright from '@/components/copyright/Copyright.vue'

const meta = {
    title: 'Components/Copyright',
    component: Copyright,
    parameters: {
        docs: {
            description: {
                component: 'Displays the author credit and link outside an iframe. In iframe mode the author credit is hidden, but the optional credits slot remains visible. No events.'
            }
        }
    },
    args: {
        credits: '',
        isIframe: false,
        technology: 'Vue.js'
    },
    argTypes: {
        credits: {
            control: 'text',
            description: 'Optional additional credits.',
            table: { category: 'Slots' }
        },
        isIframe: {
            control: 'boolean',
            description: 'Optional override of automatic iframe detection.'
        },
        technology: {
            control: 'text',
            description: 'Technology used to create the application.',
            table: { defaultValue: { summary: 'Vue.js' } }
        }
    },
    render: (args) => ({
        components: { Copyright },
        setup: () => ({ args }),
        template: `
            <Copyright
                style="margin-inline: auto;"
                :is-iframe="args.isIframe"
                :technology="args.technology"
            >
                <template v-if="args.credits" #credits>{{ args.credits }}</template>
            </Copyright>
        `
    })
} satisfies Meta<typeof Copyright>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const CustomTechnology: Story = {
    args: { technology: 'Vue.js and PHP' }
}

export const WithCredits: Story = {
    args: {
        credits: 'This application uses data provided by an external API.'
    }
}

export const InsideIframe: Story = {
    args: {
        isIframe: true
    }
}

export const IframeWithCredits: Story = {
    args: {
        credits: 'This application uses data provided by an external API.',
        isIframe: true
    }
}