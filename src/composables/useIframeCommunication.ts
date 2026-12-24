import { onBeforeUnmount, onMounted, readonly, ref } from 'vue'

type ModalOpenedBy = 'keyboard' | 'mouse'
type Theme = 'art' | 'light' | 'dark'

export const focusableSelector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
].join(',')

const iframeTheme = ref<Theme>('art')

let mountedConsumers = 0

const getIsIframe = () => typeof window !== 'undefined' && window.parent !== window

const getParentOrigin = (): string | null => {
    if (typeof document === 'undefined' || !document.referrer) return null

    try {
        return new URL(document.referrer).origin
    } catch {
        return null
    }
}

const focusFirstElement = (openedBy?: ModalOpenedBy): void => {
    const focusableElements = Array.from(
        document.querySelectorAll<HTMLElement>(`:is(${focusableSelector}):not([inert], [inert] *)`)
    ).filter(element => !element.hidden && element.getClientRects().length > 0)
    const firstFocusableElement = focusableElements[0]

    if (!firstFocusableElement) return

    if (openedBy === 'keyboard' || openedBy === 'mouse') {
        firstFocusableElement.dispatchEvent(new CustomEvent('ad2m:focus-origin', {
            detail: openedBy
        }))
    }

    if (openedBy === 'mouse') {
        firstFocusableElement.focus({ focusVisible: false })
        return
    }

    if (openedBy === 'keyboard') {
        firstFocusableElement.focus({ focusVisible: true })
        return
    }

    firstFocusableElement.focus()
}

const handleMessage = (event: MessageEvent): void => {
    const parentOrigin = getParentOrigin()

    if (
        !getIsIframe()
        || !parentOrigin
        || event.source !== window.parent
        || event.origin !== parentOrigin
        || event.data?.type !== 'ad2m:modal-ready'
    ) return

    const theme = event.data.theme
    iframeTheme.value = theme === 'light' || theme === 'dark' ? theme : 'art'

    focusFirstElement(event.data.openedBy)
}

const closeModal = (): void => {
    const parentOrigin = getParentOrigin()

    if (!getIsIframe() || !parentOrigin) return

    window.parent.postMessage(
        { type: 'ad2m:modal-close' },
        parentOrigin
    )
}

const handleKeydown = (event: KeyboardEvent): void => {
    if (
        event.key !== 'Escape'
        || event.defaultPrevented
    ) return

    closeModal()
}

export const useIframeCommunication = () => {
    const isIframe = getIsIframe()

    let listening = false

    onMounted(() => {
        if (!isIframe) return

        listening = true

        if (mountedConsumers === 0) {
            window.addEventListener('message', handleMessage)
            document.addEventListener('keydown', handleKeydown)
        }

        mountedConsumers += 1
    })

    onBeforeUnmount(() => {
        if (!listening) return

        mountedConsumers -= 1

        if (mountedConsumers === 0) {
            window.removeEventListener('message', handleMessage)
            document.removeEventListener('keydown', handleKeydown)
            iframeTheme.value = 'art'
        }

        listening = false
    })

    return {
        closeModal,
        iframeTheme: readonly(iframeTheme),
        isIframe
    }
}