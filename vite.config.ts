import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
    plugins: [vue()],
    resolve: {
        dedupe: ['vue'],
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        }
    },
    css: {
        preprocessorOptions: {
            scss: {
                additionalData: (source: string, filename: string) => filename.endsWith('/src/styles/main.scss')
                    ? source
                    : `
                    @use "@/styles/variables.scss" as *;
                    @use "@/styles/mixins.scss" as *;
                    ${source}
                `
            }
        }
    },
    build: mode === 'library'
        ? {
            outDir: 'dist/lib',
            lib: {
                entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
                formats: ['es'],
                fileName: 'index',
                cssFileName: 'style'
            },
            rolldownOptions: {
                external: ['vue']
            }
        }
        : undefined
}))