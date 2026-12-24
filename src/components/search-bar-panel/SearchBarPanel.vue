<template>
    <div
        class="az-search-panel"
        :class="[
            {
                'az-search-panel--with-prepend': withPrepend,
                'az-search-filters': panelType === 'filters',
                'az-search-bar-suggestions': panelType === 'suggestions',
                'az-search-bar-suggestions--with-select':
                    panelType === 'suggestions' && withSelect
            }
        ]"
        :aria-label="panelType === 'filters' ? ariaLabel : undefined"
        :role="panelType === 'filters' ? 'region' : undefined"
    >
        <div
            v-if="panelType === 'suggestions'"
            class="az-search-bar-suggestions__viewport"
            :class="{ 'az-search-bar-suggestions--scrollable': scrollbarVisible }"
        >
            <div
                ref="suggestionsRef"
                :id="id"
                class="az-search-bar-suggestions__list"
                :aria-label="ariaLabel"
                role="listbox"
                @scroll="updateScrollbar"
            >
                <div ref="contentRef" role="presentation">
                    <slot />
                </div>
            </div>

            <div
                v-if="scrollbarVisible"
                aria-hidden="true"
                class="az-search-bar-suggestions__scrollbar"
            >
                <div
                    class="az-search-bar-suggestions__scrollbar-thumb"
                    :style="{
                        height: `${scrollbarThumbHeight}px`,
                        transform: `translateY(${scrollbarThumbOffset}px)`
                    }"
                    @mousedown.prevent="startScrollbarDrag"
                />
            </div>
        </div>

        <slot v-else />
    </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'

withDefaults(defineProps<{
    ariaLabel?: string
    id?: string
    panelType?: 'filters' | 'suggestions'
    withPrepend?: boolean
    withSelect?: boolean
}>(), {
    ariaLabel: 'Search panel',
    panelType: 'suggestions',
    withPrepend: false,
    withSelect: false
})

const scrollbarBottom = 24
const scrollbarTop = 12

const contentRef = ref<HTMLElement | null>(null)
const scrollbarThumbHeight = ref(0)
const scrollbarThumbOffset = ref(0)
const scrollbarVisible = ref(false)
const suggestionsRef = ref<HTMLElement | null>(null)

let draggingScrollbar = false
let dragStartScrollTop = 0
let dragStartY = 0

const resetScrollbar = () => {
    scrollbarThumbHeight.value = 0
    scrollbarThumbOffset.value = 0
    scrollbarVisible.value = false
}

const updateScrollbar = () => {
    const suggestionsElement = suggestionsRef.value

    if (!suggestionsElement) {
        resetScrollbar()
        return
    }

    const {
        clientHeight,
        scrollHeight,
        scrollTop
    } = suggestionsElement

    scrollbarVisible.value = scrollHeight > clientHeight

    if (!scrollbarVisible.value) {
        resetScrollbar()
        return
    }

    const trackHeight =
        clientHeight
        - scrollbarTop
        - scrollbarBottom

    const thumbHeight = Math.max(
        32,
        trackHeight * (clientHeight / scrollHeight)
    )

    const maxScrollTop = scrollHeight - clientHeight
    const maxThumbOffset = trackHeight - thumbHeight

    scrollbarThumbHeight.value = thumbHeight

    scrollbarThumbOffset.value = maxScrollTop > 0
        ? (scrollTop / maxScrollTop) * maxThumbOffset
        : 0
}

const startScrollbarDrag = (event: MouseEvent) => {
    const suggestionsElement = suggestionsRef.value

    if (!suggestionsElement) {
        return
    }

    draggingScrollbar = true
    dragStartScrollTop = suggestionsElement.scrollTop
    dragStartY = event.clientY
}

const onScrollbarDrag = (event: MouseEvent) => {
    if (!draggingScrollbar) {
        return
    }

    const suggestionsElement = suggestionsRef.value

    if (!suggestionsElement) {
        return
    }

    const {
        clientHeight,
        scrollHeight
    } = suggestionsElement

    const trackHeight =
        clientHeight
        - scrollbarTop
        - scrollbarBottom

    const maxThumbOffset =
        trackHeight - scrollbarThumbHeight.value

    const maxScrollTop =
        scrollHeight - clientHeight

    if (maxThumbOffset <= 0) {
        return
    }

    const deltaY = event.clientY - dragStartY

    suggestionsElement.scrollTop =
        dragStartScrollTop
        + (deltaY / maxThumbOffset) * maxScrollTop
}

const stopScrollbarDrag = () => {
    draggingScrollbar = false
}

watch(suggestionsRef, (list, _previousList, onCleanup) => {
    if (!list || !contentRef.value) return

    const observer = new ResizeObserver(updateScrollbar)

    observer.observe(list)
    observer.observe(contentRef.value)
    window.addEventListener('mousemove', onScrollbarDrag)
    window.addEventListener('mouseup', stopScrollbarDrag)

    onCleanup(() => {
        observer.disconnect()
        window.removeEventListener('mousemove', onScrollbarDrag)
        window.removeEventListener('mouseup', stopScrollbarDrag)
        stopScrollbarDrag()
        resetScrollbar()
    })
}, { flush: 'post' })
</script>

<style lang="scss" scoped>
.az-search-panel {
    position: relative;
    overflow-x: hidden;
    overflow-y: auto;
    width: calc(100% + 28px);
    min-height: 0;
    margin: 10px -12px 0 -16px;
    display: flex;
    flex-direction: column;
    flex: 0 0 calc(100% + 28px);
    border-top: 1px solid $color-milk-400;
    @include themes(scrollbar-color, $art: $color-milk-200 $color-milk-400, $dark: $color-milk-600 $color-grey-300);
    scrollbar-width: thin;

    &::-webkit-scrollbar {
        width: 12px;
    }

    &::-webkit-scrollbar-track {
        @include themes(background, $art: $color-milk-400, $dark: $color-grey-300);
        border-right: 4px solid;
        @include themes(border-right-color, $art: $color-milk-500, $dark: $color-grey-400);
    }

    &::-webkit-scrollbar-thumb {
        @include themes(background, $art: $color-milk-200, $dark: $color-milk-600);
        border-radius: 4px;
    }

    @media (max-width: 480px) {
        margin-block-start: 2px;
    }

    &--with-prepend {
        position: absolute;
        top: -12px;
        left: -12px;
        right: -16px;
        z-index: 1;
        width: auto;
        max-height: none;
        margin: 0;
        padding-block-start: 70px;
        @include themes(background, $art: $color-milk-500, $dark: $color-grey-400);
        @include themes(
            box-shadow,
            $art: 0 0 48px -24px $color-grey-200,
            $dark: 0 0 48px -24px $color-grey-600
        );
        border-radius: 0 38px 38px 38px;
        border: 4px solid;
        @include themes(border-color, $art: $color-milk-200, $dark: $color-milk-600);

        &:before {
            content: '';
            position: absolute;
            top: 68px;
            left: 0;
            right: 0;
            height: 1px;
            background: $color-milk-400;
            pointer-events: none;
        }

        @media (max-width: 480px) {
            top: -4px;
            left: -20px;
            right: -16px;
            margin: 0;
            padding-block-start: 68px;
            border-radius: 0 0 34px 34px;
        }
    }

    &.az-search-bar-suggestions {
        overflow: clip;

        &:not(.az-search-panel--with-prepend) {
            border-top: 0;
        }

        &:before {
            content: none;
        }
    }

    &.az-search-filters {
        @media (min-width: 768px) {
            overflow: visible;
        }

        min-width: 0;
        min-height: 0;
        padding: 16px 32px;
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        align-content: start;
        gap: 24px;

        @media (max-width: 767px) {
            max-height: calc(100vh - 48px);
        }

        @media (max-width: 959px) {
            grid-template-columns: repeat(4, minmax(0, 1fr));
        }

        @media (max-width: 480px) {
            height: 100%;
            max-height: none;
            grid-template-columns: minmax(0, 1fr);
            padding-inline: 32px;
        }

        &:not(.az-search-panel--with-prepend) {
            padding-block-start: 18px;
            @include themes(border-top-color, $dark: $color-sand-600);
        }

        &.az-search-panel--with-prepend:before {
            @include themes(background, $dark: $color-sand-600);
        }
    }
}

.az-search-bar-suggestions {
    &__viewport {
        position: relative;
    }

    &--scrollable {
        :deep(.az-search-bar-suggestions__option:last-child) {
            margin-block-end: 24px;
        }
    }

    &__list {
        overflow-y: auto;
        max-height: 385px;
        border-top: 1px solid;
        @include themes(border-top-color, $art: $color-milk-300, $dark: $color-sand-600);
        scrollbar-width: none;

        &::-webkit-scrollbar {
            display: none;
        }
    }

    &__scrollbar {
        position: absolute;
        top: 12px;
        bottom: 24px;
        right: 0;
        width: 12px;
        @include themes(background, $art: $color-milk-400, $dark: $color-grey-300);
        border-right: 4px solid;
        @include themes(border-right-color, $art: $color-milk-500, $dark: $color-grey-400);

        &-thumb {
            width: 8px;
            @include themes(background, $art: $color-milk-200, $dark: $color-milk-600);
            border-radius: 4px;
            cursor: grab;

            &:active {
                cursor: grabbing;
            }
        }
    }
}
</style>