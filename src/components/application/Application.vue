<template>
    <section
        ref="applicationRef"
        :class="[
            wrapperClass,
            { [`${wrapperClass}--inside-iframe`]: insideIframe },
            { 'az-app--finder': props.type === 'app' && props.layout === 'landscape' && props.finder },
            props.type === 'app' ? [`az-app--${props.variant}`, `az-app--${props.layout}`] : undefined
        ]"
    >
        <slot />
    </section>
</template>

<script lang="ts" setup>
import { computed, onBeforeUnmount, ref, toRef, watchEffect } from 'vue'

import { provideApplicationLayout } from '@/composables/useApplicationLayout'
import { useIframeCommunication } from '@/composables/useIframeCommunication'

import type { ApplicationLayout } from '@/composables/useApplicationLayout'

type Theme = 'light' | 'dark'

const props = withDefaults(defineProps<{
    finder?: boolean
    isIframe?: boolean
    layout?: ApplicationLayout
    themes?: Theme | Theme[]
    type: 'app' | 'game'
    variant?: 'light' | 'dark'
}>(), {
    finder: false,
    isIframe: undefined,
    layout: 'square',
    variant: 'dark'
})

provideApplicationLayout(toRef(() => props.layout))
const { iframeTheme, isIframe: detectedIframe } = useIframeCommunication()

const applicationRef = ref<HTMLElement | null>(null)

const insideIframe = computed(() => props.isIframe ?? detectedIframe)
const wrapperClass = computed(() => props.type === 'game' ? 'az-game' : 'az-app')

watchEffect(() => {
    if (typeof document === 'undefined') return

    const theme = iframeTheme.value
    const themes = Array.isArray(props.themes) ? props.themes : [props.themes]
    const activeTheme = detectedIframe && theme !== 'art' && themes.includes(theme) ? theme : 'art'

    document.documentElement.style.setProperty('--theme', activeTheme)
})

onBeforeUnmount(() => {
    if (typeof document !== 'undefined') {
        document.documentElement.style.setProperty('--theme', 'art')
    }
})

defineExpose({
    applicationRef
})
</script>

<style lang="scss" scoped>
.az-app,
.az-game {
    position: relative;
}

.az-app {
    width: 100%;

    &:not(.az-app--inside-iframe) {
        margin-block-start: 24px;
    }

    &--portrait,
    &--landscape {
        min-height: 680px;
        display: flex;
        flex-direction: column;
    }

    &--portrait {
        max-width: 400px;
        padding-block-end: 36px;
        gap: 12px;

        @media (max-width: 360px) {
            padding-block-end: 24px;
        }
    }

    &--square {
        max-width: 648px;
    }

    &--landscape {
        max-width: 960px;
        padding: 24px 36px;
        justify-content: flex-start;

        @media (max-width: 767px) {
            padding-inline: 24px;
        }
    }

    &--finder {
        padding-block-start: 136px;
        justify-content: stretch;
        gap: 36px;

        @media (max-width: 480px) {
            &:has(> .az-search-bar--with-prepend) {
                padding-block-start: 204px;
            }
        }
    }

    &--light {
        @include themes(background, $art: $color-milk-200, $dark: $color-grey-400);
    }

    &--dark {
        @include themes(background, $art: $color-milk-500, $dark: $color-grey-400);
    }
}

.az-game {
    &:not(.az-game--inside-iframe) {
        margin-block-start: 24px;
    }
}
</style>