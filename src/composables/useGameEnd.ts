import { computed, onScopeDispose, ref } from 'vue'

import { useDelay } from './useDelay'

type GameEndScreen = 'menu' | 'highScores'
type GameEndPhase = 'idle' | 'freeze' | 'input' | 'result'

const freezeDuration = 500
const resultDuration = 2000

export const useGameEnd = (onFinish: (screen: GameEndScreen) => void) => {
    const { clearScheduledAction, schedule } = useDelay()
    const phase = ref<GameEndPhase>('idle')

    const isEnding = computed(() => phase.value !== 'idle')
    const showInput = computed(() => phase.value === 'input')
    const showResultOverlay = computed(() => phase.value === 'result')

    const resetGameEnd = () => {
        clearScheduledAction()
        phase.value = 'idle'
    }

    const finish = (screen: GameEndScreen) => {
        resetGameEnd()
        onFinish(screen)
    }

    const scoreSaved = () => {
        if (showInput.value) finish('highScores')
    }

    const closeInput = () => {
        if (showInput.value) finish('menu')
    }

    const beginGameEnd = (qualifiesForHighScores: boolean) => {
        if (isEnding.value) return

        phase.value = 'freeze'
        schedule(() => {
            if (qualifiesForHighScores) {
                phase.value = 'input'
                return
            }

            phase.value = 'result'
            schedule(() => finish('menu'), resultDuration)
        }, freezeDuration)
    }

    onScopeDispose(clearScheduledAction)

    return {
        isEnding,
        showInput,
        showResultOverlay,
        beginGameEnd,
        scoreSaved,
        closeInput,
        resetGameEnd
    }
}