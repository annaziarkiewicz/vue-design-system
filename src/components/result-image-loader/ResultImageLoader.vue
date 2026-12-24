<template>
    <div class="az-result-image-loader" :aria-busy="loading">
        <LoaderRings v-if="loading" :size="loaderSize" />

        <img
            v-if="src && !missing"
            v-show="!loading"
            :key="src"
            class="az-result-image-loader__image"
            :alt="alt"
            :crossorigin="crossorigin"
            :src="src"
            :style="{ objectPosition: imagePosition }"
            @error="onError"
            @load="onLoad"
        >

        <slot v-else name="fallback">
            <span
                class="az-result-image-loader__placeholder"
                :class="placeholderColor && `az-result-image-loader__placeholder--${placeholderColor}`"
            >
                {{ fallbackText }}
            </span>
        </slot>
    </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'

import LoaderRings from '@/components/loader-rings/LoaderRings.vue'

export type PlaceholderColor = 'mint' | 'navy' | 'rose'

const props = withDefaults(defineProps<{
    alt?: string
    crossorigin?: 'anonymous' | 'use-credentials'
    fallbackText?: string
    imagePosition?: string
    loaderSize?: number
    placeholderColor?: PlaceholderColor
    src: string | null
}>(), {
    alt: '',
    crossorigin: undefined,
    fallbackText: 'No image',
    imagePosition: 'center',
    loaderSize: 24
})

const emit = defineEmits<{
    (event: 'error'): void
    (event: 'loaded', image: HTMLImageElement): void
}>()

const loading = ref(Boolean(props.src))
const missing = ref(false)

const onError = () => {
    missing.value = true
    loading.value = false
    emit('error')
}

const onLoad = (event: Event) => {
    loading.value = false
    emit('loaded', event.currentTarget as HTMLImageElement)
}

watch(() => props.src, (src) => {
    missing.value = false
    loading.value = Boolean(src)
})
</script>

<style lang="scss" scoped>
.az-result-image-loader {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;

    &[aria-busy="true"] {
        @include themes(background, $art: $color-milk-300, $dark: $color-grey-300);
    }

    &__placeholder {
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 12px;
        line-height: 1em;
        color: $color-grey-300;
        text-align: center;
        text-transform: uppercase;

        &--mint {
            @include themes(background, $art: $color-mint-200, $dark: $extra-mint-300);
            color: $color-mint-400;
        }

        &--navy {
            @include themes(background, $art: $color-navy-100, $dark: $extra-navy-300);
            color: $color-navy-300;
        }

        &--rose {
            @include themes(background, $art: $color-rose-100, $dark: $extra-rose-300);
            color: $color-rose-300;
        }
    }

    &__image {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
}
</style>