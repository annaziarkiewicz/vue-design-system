import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, fn } from 'storybook/test'

import ResultImageLoader from '@/components/result-image-loader/ResultImageLoader.vue'

const image = new URL('../../assets/arrow.svg', import.meta.url).href

const meta = {
    title: 'Components/ResultImageLoader',
    component: ResultImageLoader,
    parameters: {
        docs: {
            description: {
                component: 'Fills its parent. The loaded event returns the image element. The loading background disappears once the image loads. Missing or broken sources show a neutral or colored placeholder. The fallback slot overrides it.'
            }
        }
    },
    argTypes: {
        placeholderColor: {
            control: 'select',
            options: [undefined, 'mint', 'navy', 'rose'],
            description: 'Optional background and text palette for the built-in placeholder.'
        }
    },
    args: {
        alt: 'Arrow',
        fallbackText: 'No image',
        imagePosition: 'center',
        loaderSize: 24,
        src: image,
        onLoaded: fn(),
        onError: fn()
    },
    render: (args) => ({
        components: { ResultImageLoader },
        setup: () => ({ args }),
        template: `
            <div style="width: 100%; max-width: 960px; margin-inline: auto; padding: 24px; background: #B6B6AF;">
                <div style="width: 120px; height: 120px;">
                    <ResultImageLoader
                        :alt="args.alt"
                        :crossorigin="args.crossorigin"
                        :fallback-text="args.fallbackText"
                        :image-position="args.imagePosition"
                        :loader-size="args.loaderSize"
                        :placeholder-color="args.placeholderColor"
                        :src="args.src"
                        @error="args.onError"
                        @loaded="args.onLoaded"
                    />
                </div>
            </div>
        `
    })
} satisfies Meta<typeof ResultImageLoader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Missing: Story = {
    args: { src: null }
}

export const Broken: Story = {
    args: { src: 'data:image/png;base64,AAAA' },
    play: async ({ args, canvas }) => {
        await expect(await canvas.findByText('No image')).toBeVisible()
        await expect(args.onError).toHaveBeenCalled()
    }
}

export const Mint: Story = {
    args: { placeholderColor: 'mint', src: null }
}

export const Navy: Story = {
    args: { fallbackText: 'No cover', placeholderColor: 'navy', src: null }
}

export const Rose: Story = {
    args: { fallbackText: 'No poster', placeholderColor: 'rose', src: null }
}