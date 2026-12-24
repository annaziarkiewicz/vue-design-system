import { computed, onScopeDispose, ref, watch } from 'vue'

import { useDelay } from '@/composables/useDelay'

import type { CharacterProps, CharacterView } from '@/types/character'

export const useCharacterAnimation = (props: Readonly<CharacterProps>) => {
    const delay = useDelay(() => !paused.value)
    const index = ref(0)
    const paused = computed(() => props.variant === 'animated' && props.paused)
    const direction = computed(() => props.direction ?? 'down')
    const orientation = computed(() => props.variant === 'animated' ? props.orientation ?? 'standard' : 'standard')
    const horizontal = computed(() => direction.value === 'left' || direction.value === 'right')
    const action = computed(() => {
        if (props.variant !== 'animated' || !props.action) return
        const actions = props.images.actions
        if (actions && Object.hasOwn(actions, props.action)) return actions[props.action]
    })
    const view = computed<CharacterView>(() => {
        const clip = action.value
        if (clip && 'frames' in clip) return clip.view
        if (orientation.value === 'mirror' && props.variant === 'animated') return props.view ?? 'front'
        if (!horizontal.value) return direction.value === 'up' ? 'back' : 'front'
        if (orientation.value === 'rotate') return direction.value === 'left' ? 'back' : 'front'
        return 'side'
    })
    const flipped = computed(() => orientation.value === 'mirror'
        ? direction.value === 'right'
        : view.value === 'side' && direction.value === 'left')
    const rotated = computed(() => orientation.value === 'rotate' && horizontal.value && view.value !== 'side')
    const sequence = computed(() => {
        if (props.variant === 'pill') return { frames: [props.images[view.value]] }
        const clip = action.value
        if (clip) {
            const frames = 'frames' in clip ? clip.frames : clip[view.value] ?? clip.front
            const duration = clip.duration ? clip.duration / frames.length : clip.frameDuration
            return { frames, duration, loop: clip.loop !== false }
        }

        const images = props.images[view.value] ?? props.images.front
        const run = props.motion === 'run' ? images.run : undefined
        const frames = run ?? images.walk ?? images.run!
        const idle = images.idle
        if (!props.moving) return { frames: [idle ?? frames[0]] }

        const cycle = !run && images.walk && idle ? frames.flatMap(frame => [idle, frame]) : frames
        return { frames: cycle, duration: (props.stepDuration ?? 400) / cycle.length, loop: true }
    })
    const src = computed(() => sequence.value.frames[index.value] ?? sequence.value.frames[0])

    const advance = () => {
        const { duration, frames, loop } = sequence.value
        if (frames.length < 2 || (!loop && index.value === frames.length - 1)) return

        delay.schedule(() => {
            index.value = (index.value + 1) % frames.length
            advance()
        }, duration && duration > 0 ? duration : 100)
    }

    watch(sequence, () => {
        delay.clearScheduledAction()
        index.value = 0
        advance()
    }, { immediate: true })

    watch(paused, value => {
        if (value) delay.pauseScheduledAction()
        else delay.resumeScheduledAction()
    })

    onScopeDispose(delay.clearScheduledAction)

    return { flipped, rotated, src }
}