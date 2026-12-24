<template>
    <div
        ref="containerRef"
        :aria-busy="loading"
        :aria-label="ariaLabel"
        class="az-result-details-container"
        role="region"
        :tabindex="isScrollable ? 0 : -1"
    >
        <div ref="contentRef" class="az-result-details-container__content">
            <LoaderDots v-if="loading" />

            <div v-else-if="error" class="az-result-details-container__error">
                <Error class="az-result-details-container__message" label-color="rose" :message="error" />

                <Button
                    v-if="retryEnabled"
                    class="az-result-details-container__retry"
                    variant="rose"
                    @click="retry"
                >
                    Retry
                </Button>
            </div>

            <slot v-else />
        </div>
    </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

import Button from '@/components/button/Button.vue'
import Error from '@/components/error/Error.vue'
import LoaderDots from '@/components/loader-dots/LoaderDots.vue'

withDefaults(defineProps<{
    ariaLabel: string
    error?: string | null
    loading?: boolean
    retryEnabled?: boolean
}>(), {
    error: null,
    loading: false,
    retryEnabled: true
})

const emit = defineEmits<{
    (event: 'retry'): void
}>()

const containerRef = ref<HTMLElement | null>(null)
const contentRef = ref<HTMLElement | null>(null)
const isScrollable = ref(false)

let observer: ResizeObserver | undefined

const updateScroll = () => {
    const element = containerRef.value

    if (element) {
        isScrollable.value = element.scrollHeight > element.clientHeight
    }
}

const retry = () => {
    containerRef.value?.focus({ preventScroll: true })
    emit('retry')
}

onMounted(() => {
    if (!containerRef.value || !contentRef.value) return

    observer = new ResizeObserver(updateScroll)
    observer.observe(containerRef.value)
    observer.observe(contentRef.value)
    updateScroll()
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<style lang="scss" scoped>
.az-result-details-container {
    overflow-y: auto;
    padding-block: 8px 4px;
    flex: 1;

    @media (max-width: 767px) {
        overflow: visible;
        flex: none;
    }

    &__content {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 24px;
    }

    &__message {
        color: $color-milk-100;
    }

    &::-webkit-scrollbar {
        width: 8px;
    }

    &::-webkit-scrollbar-track {
        @include themes(background, $art: $color-milk-400, $dark: $color-grey-300);
        border-radius: 4px;
    }

    &::-webkit-scrollbar-thumb {
        @include themes(background, $art: $color-milk-200, $dark: $color-milk-600);
        border-radius: 4px;
    }

    &:focus-visible {
        @include themes(--focus-ring-color, $art: $color-grey-300, $dark: $color-sand-100);
        @include focus-ring(var(--focus-ring-color), 4px);
    }

    &__error {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 24px;
    }

    &__retry:focus-visible {
        @include focus-ring($color-grey-300, 8px);
    }
}
</style>