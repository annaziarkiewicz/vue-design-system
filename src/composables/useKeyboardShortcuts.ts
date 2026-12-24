import { onBeforeUnmount, onMounted, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'

type KeyboardShortcutsOptions = {
    gameScreen: MaybeRefOrGetter<string>
    hasStartedGame: MaybeRefOrGetter<boolean>
    onMenu?: (event: KeyboardEvent) => void
    onPause?: (event: KeyboardEvent) => void
    onRestart?: (event: KeyboardEvent) => void
    onSettings?: (event: KeyboardEvent) => void
    showInput?: MaybeRefOrGetter<boolean>
}

export const useKeyboardShortcuts = (options: KeyboardShortcutsOptions): void => {
    const handleKeyShortcut = (event: KeyboardEvent) => {
        if (toValue(options.showInput) || event.defaultPrevented || event.isComposing) return
        if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return
        if (event.target instanceof HTMLElement && (
            event.target.isContentEditable
            || event.target.matches('input:not([type="radio"]), textarea, select')
        )) return

        const key = event.key.toLowerCase()

        if (['p', 'r'].includes(key) && (
            !toValue(options.hasStartedGame)
            || toValue(options.gameScreen) !== 'game'
        )) return

        const shortcuts = {
            m: options.onMenu,
            p: options.onPause,
            r: options.onRestart,
            s: options.onSettings
        }

        if (key !== 'm' && key !== 'p' && key !== 'r' && key !== 's') return

        const shortcut = shortcuts[key]

        if (!shortcut) return

        event.preventDefault()
        shortcut(event)
    }

    onMounted(() => {
        window.addEventListener('keydown', handleKeyShortcut)
    })

    onBeforeUnmount(() => {
        window.removeEventListener('keydown', handleKeyShortcut)
    })
}