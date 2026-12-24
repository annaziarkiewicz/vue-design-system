<template>
    <section v-if="!insideIframe || $slots.credits" class="az-splinter">
        <div v-if="!insideIframe" class="az-splinter__author">
            Made with {{ technology }} by
            <a
                class="az-splinter__link"
                href="https://aniudomniemow.net"
                target="_blank"
            >
                Anna Ziarkiewicz
            </a>
        </div>

        <slot name="credits" />
    </section>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

import { useIframeCommunication } from '@/composables/useIframeCommunication'

const props = withDefaults(defineProps<{
    isIframe?: boolean
    technology?: string
}>(), {
    isIframe: undefined,
    technology: 'Vue.js'
})

const { isIframe: detectedIframe } = useIframeCommunication()

const insideIframe = computed(() => props.isIframe ?? detectedIframe)
</script>

<style lang="scss" scoped>
.az-splinter {
    width: 100%;
    max-width: 960px;
    padding: 24px 36px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    font-size: 15px;
    line-height: 1.25em;
    @include themes(color, $art: $color-milk-200, $dark: $color-milk-300);
    text-align: center;

    @media (max-width: 767px) {
        padding-inline: 24px;
    }

    &__link {
        @include themes(color, $art: $color-milk-100, $dark: $color-sand-100);
        transition: .25s;

        &:hover {
            @include themes(color, $art: $color-grey-300, $dark: $extra-mint-100);

            @container style(--theme: art) {
                text-shadow: 1px 1px $color-milk-400;
            }
        }

        &:focus-visible {
            @include focus-ring($color-grey-300, false);

            @container style(--theme: dark) {
                @include focus-ring($extra-mint-300, false);
            }
        }
    }
}
</style>