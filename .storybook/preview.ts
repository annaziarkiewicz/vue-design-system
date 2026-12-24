import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/vue3-vite'
import { themes } from 'storybook/theming'

import '@/styles/main.scss'
import './styles/main.scss'
import { backgrounds } from './colors'
import { typography } from './theme'

export default definePreview({
    addons: [addonDocs()],
    decorators: [
        (story, { globals, name, parameters, viewMode }) => {
            if (viewMode === 'docs' || parameters.docsOnlyPage) return story()

            return {
                components: { story },
                setup: () => ({ globals, name }),
                template: `
                    <div class="ds-story-theme" :data-theme="globals.backgrounds?.value || 'art'">
                        <div class="ds-story">
                            <h2 class="ds-story__title">{{ name }}</h2>
                            <div class="ds-story__content">
                                <story />
                            </div>
                        </div>
                    </div>
                `
            }
        }
    ],
    parameters: {
        backgrounds,
        layout: 'fullscreen',
        docs: {
            source: { dark: true },
            theme: { ...themes.light, ...typography }
        }
    }
})