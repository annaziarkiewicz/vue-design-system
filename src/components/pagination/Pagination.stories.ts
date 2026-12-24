import { ref } from 'vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import { expect, fn } from 'storybook/test'

import Pagination from '@/components/pagination/Pagination.vue'

const meta = {
    title: 'Components/Pagination',
    component: Pagination,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Responsive pagination with previous and next buttons, numbered pages and ellipses for long lists. The parent controls the current page. No slots.'
            }
        }
    },
    args: {
        currentPage: 1,
        disabled: false,
        totalPages: 12,
        'onPage-change': fn()
    },
    argTypes: {
        currentPage: { control: { type: 'number', min: 1 }, description: 'Current page number.' },
        disabled: { control: 'boolean', description: 'Prevents changing the page.' },
        totalPages: { control: { type: 'number', min: 1 }, description: 'Total number of pages.' },
        'onPage-change': { control: false, description: 'Emits the selected page number.', table: { category: 'Events' } }
    },
    render: (args) => {
        const [, updateArgs] = useArgs()

        return {
            components: { Pagination },
            setup: () => {
                const changePage = (page: number) => {
                    updateArgs({ currentPage: page })
                    args['onPage-change']?.(page)
                }

                return { args, changePage }
            },
            template: `
                <Pagination :current-page="args.currentPage" :disabled="args.disabled" :total-pages="args.totalPages" @page-change="changePage" />
            `
        }
    }
} satisfies Meta<typeof Pagination>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const MiddlePage: Story = {
    args: { currentPage: 6 }
}

export const LastPage: Story = {
    args: { currentPage: 12 }
}

export const Disabled: Story = {
    args: { disabled: true }
}

export const Navigate: Story = {
    tags: ['!dev', '!autodocs'],
    render: (args) => ({
        components: { Pagination },
        setup: () => {
            const currentPage = ref(args.currentPage)

            const changePage = (page: number) => {
                currentPage.value = page
                args['onPage-change']?.(page)
            }

            return { args, changePage, currentPage }
        },
        template: `
            <Pagination
                :current-page="currentPage"
                :disabled="args.disabled"
                :total-pages="args.totalPages"
                @page-change="changePage"
            />
        `
    }),
    play: async ({ args, canvas, userEvent }) => {
        await expect(canvas.getByRole('button', { name: 'Previous page' })).toBeDisabled()

        await userEvent.click(canvas.getByRole('button', { name: 'Next page' }))
        await expect(args['onPage-change']).toHaveBeenCalledWith(2)
        await expect(canvas.getByText('2', { selector: '[aria-current="page"]' })).toBeVisible()

        await userEvent.click(canvas.getByRole('button', { name: 'Previous page' }))
        await expect(args['onPage-change']).toHaveBeenCalledWith(1)
    }
}