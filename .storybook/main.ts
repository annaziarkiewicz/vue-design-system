import { defineMain } from '@storybook/vue3-vite/node'
import { compile } from 'sass'

const managerStyles = compile(import.meta.dirname + '/styles/manager.scss').css

export default defineMain({
    managerHead: head => `${head}
        <style>${managerStyles}</style>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&display=swap">
    `,
    stories: ['../src/**/*.stories.ts', '../src/**/*.mdx'],
    storySorts: [
        { method: 'alphabetical', includeNames: false },
        (a, b) => a.title === b.title ? Number(b.type === 'docs') - Number(a.type === 'docs') : 0
    ],
    addons: ['@storybook/addon-docs'],
    framework: '@storybook/vue3-vite',
    viteFinal: (config, { configType }) => {
        if (configType !== 'PRODUCTION') return config

        return {
            ...config,
            base: '/applications/vue-design-system/'
        }
    }
})