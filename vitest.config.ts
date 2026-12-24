import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import path from 'node:path'
import { defineConfig, mergeConfig } from 'vitest/config'

import viteConfig from './vite.config'

export default defineConfig(configEnv => mergeConfig(viteConfig(configEnv), {
    test: {
        projects: [
            {
                extends: true,
                test: {
                    name: 'unit',
                    environment: 'node',
                    include: ['src/composables/*.test.ts']
                }
            },
            {
                extends: true,
                plugins: [
                    storybookTest({
                        configDir: path.resolve(import.meta.dirname, '.storybook'),
                        storybookScript: 'npm run dev'
                    })
                ],
                test: {
                    name: 'storybook',
                    browser: {
                        enabled: true,
                        headless: true,
                        provider: playwright(),
                        instances: [{ browser: 'chromium' }]
                    }
                }
            }
        ]
    }
}))