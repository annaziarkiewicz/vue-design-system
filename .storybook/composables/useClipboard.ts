import { onScopeDispose, ref } from 'vue'

export const useClipboard = () => {
    const status = ref<'idle' | 'copied' | 'error'>('idle')
    let timer: ReturnType<typeof setTimeout> | undefined
    let request = 0

    const copyToClipboard = async (value: string) => {
        const current = ++request

        clearTimeout(timer)
        status.value = 'idle'

        try {
            await navigator.clipboard.writeText(value)
            if (current !== request) return
            status.value = 'copied'
        } catch {
            if (current !== request) return
            status.value = 'error'
        }

        timer = setTimeout(() => {
            status.value = 'idle'
        }, 1500)
    }

    onScopeDispose(() => {
        request++
        clearTimeout(timer)
    })

    return { copyToClipboard, status }
}