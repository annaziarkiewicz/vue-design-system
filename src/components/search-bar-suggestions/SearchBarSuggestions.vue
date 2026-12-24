<template>
    <button
        v-for="(suggestion, index) in props.suggestions"
        :key="suggestion.id"
        ref="optionElements"
        class="az-search-bar-suggestions__option"
        :aria-posinset="index + 1"
        :aria-selected="index === activeOptionIndex"
        :aria-setsize="totalOptions ?? props.suggestions.length"
        :class="{
            'az-search-bar-suggestions__option--landscape': imageShape === 'landscape'
        }"
        :tabindex="index === activeOptionIndex ? 0 : -1"
        role="option"
        type="button"
        @mousedown.prevent
        @click="selectSuggestion(suggestion)"
        @focus="activeOptionIndex = index"
        @keydown="onOptionKeyDown($event, index)"
    >
        <img
            v-if="suggestion.image && !failedImageIds.has(suggestion.id)"
            class="az-search-bar-suggestions__image"
            alt=""
            :class="[
                `az-search-bar-suggestions__image--${imageShape}`,
                { 'az-search-bar-suggestions__image--rounded': imageRounded }
            ]"
            :src="suggestion.image"
            @error="onImageError(suggestion.id)"
        >

        <span
            v-else
            aria-hidden="true"
            class="az-search-bar-suggestions__image"
            :class="[
                `az-search-bar-suggestions__image--${imageShape}`,
                { 'az-search-bar-suggestions__image--rounded': imageRounded }
            ]"
        >
            No image
        </span>

        <span class="az-search-bar-suggestions__content">
            <span class="az-search-bar-suggestions__label">
                {{ suggestion.label }}
            </span>

            <span
                v-if="suggestion.description"
                class="az-search-bar-suggestions__description"
            >
                {{ suggestion.description }}
            </span>
        </span>
    </button>

    <div
        v-if="!props.suggestions.length"
        aria-disabled="true"
        class="az-search-bar-suggestions__empty"
        role="option"
    >
        {{ emptyMessage }}
    </div>

    <slot name="footer">
        <div v-if="loadMoreLabel" class="az-suggestions-footer">
            <div class="az-suggestions-footer__actions">
                <Error
                    v-if="loadMoreError"
                    class="az-suggestions-footer__error"
                    label-color="rose"
                    :message="loadMoreError"
                />

                <button
                    :aria-disabled="loadingMore"
                    class="az-suggestions-footer__button"
                    type="button"
                    @click="!loadingMore && emit('load-more')"
                    @keydown.esc.prevent.stop="closeSuggestions"
                >
                    {{ loadMoreLabel }}
                </button>
            </div>

            <span
                v-if="totalOptions"
                aria-atomic="true"
                aria-live="polite"
                class="az-suggestions-footer__count"
            >
                Showing <b>{{ props.suggestions.length }}</b> of <b>{{ totalOptions }}</b> {{ countLabel }}
            </span>
        </div>
    </slot>
</template>

<script lang="ts" setup>
import {
    nextTick,
    reactive,
    ref,
    watch
} from 'vue'

import Error from '@/components/error/Error.vue'

export type Suggestion = {
    description?: string
    id: number | string
    image?: string | null
    label: string
}

const props = withDefaults(defineProps<{
    ariaLabel?: string
    countLabel?: string
    emptyMessage?: string
    id?: string
    imageRounded?: boolean
    imageShape?: 'square' | 'landscape' | 'portrait'
    loadingMore?: boolean
    loadMoreError?: string | null
    loadMoreLabel?: string
    suggestions?: Suggestion[]
    totalOptions?: number
    withSelect?: boolean
}>(), {
    ariaLabel: 'Search suggestions',
    countLabel: 'results',
    emptyMessage: 'No results found',
    imageRounded: true,
    imageShape: 'square',
    suggestions: () => [],
    withSelect: false
})

const emit = defineEmits<{
    (event: 'close'): void
    (event: 'load-more'): void
    (event: 'select', suggestion: Suggestion): void
}>()

const activeOptionIndex = ref(0)
const failedImageIds = reactive(new Set<number | string>())
const optionElements = ref<HTMLButtonElement[]>([])

const focusOption = (index: number) => {
    const optionsCount = optionElements.value.length

    if (!optionsCount) {
        return
    }

    const nextIndex = (
        index
        + optionsCount
    ) % optionsCount

    activeOptionIndex.value = nextIndex
    optionElements.value[nextIndex]?.focus()
}

const focusSearchInput = () => {
    const searchInput = optionElements.value[0]
        ?.closest('form')
        ?.querySelector<HTMLInputElement>('input[name="search"]')

    nextTick(() => {
        searchInput?.focus()
    })
}

const closeSuggestions = () => {
    emit('close')
    focusSearchInput()
}

const selectSuggestion = (suggestion: Suggestion) => {
    emit('select', suggestion)
    focusSearchInput()
}

const onImageError = (id: number | string) => {
    failedImageIds.add(id)
}

const onOptionKeyDown = (
    event: KeyboardEvent,
    index: number
) => {
    if (event.key === 'Escape') {
        event.preventDefault()
        closeSuggestions()
        return
    }

    if (event.key === 'ArrowDown') {
        event.preventDefault()
        focusOption(index + 1)
        return
    }

    if (event.key === 'ArrowUp') {
        event.preventDefault()
        focusOption(index - 1)
        return
    }

    if (event.key === 'Home') {
        event.preventDefault()
        focusOption(0)
        return
    }

    if (event.key === 'End') {
        event.preventDefault()
        focusOption(optionElements.value.length - 1)
    }
}

watch(() => props.loadMoreLabel, async (label, previousLabel) => {
    if (label || !previousLabel) return

    const button = document.activeElement
    const list = optionElements.value[0]?.closest('[role="listbox"]')

    if (!button?.classList.contains('az-suggestions-footer__button') || !list?.contains(button)) return

    focusOption(-1)
    await nextTick()

    if (list.isConnected && list.contains(document.activeElement)) focusOption(-1)
})

watch(
    () => props.suggestions,
    () => {
        activeOptionIndex.value = 0
        failedImageIds.clear()
    },
    { deep: true }
)
</script>

<style lang="scss" scoped>
.az-search-bar-suggestions {
    &--with-select {
        .az-search-bar-suggestions__empty,
        .az-search-bar-suggestions__option {
            padding-inline-start: 24px;
        }
    }

    &__option {
        width: 100%;
        padding: 8px 32px;
        display: flex;
        align-items: center;
        gap: 12px;
        text-align: left;

        &:hover {
            @include themes(background, $art: $color-milk-600, $dark: $color-grey-500);
        }

        &:focus-visible {
            @include themes(background, $art: $color-grey-300, $dark: $extra-rose-300);

            .az-search-bar-suggestions__label {
                @include themes(color, $dark: #3B3B36);
            }

            .az-search-bar-suggestions__description {
                @include themes(color, $dark: $color-grey-500);
            }
        }

        &--landscape {
            height: 64px;
        }

        @media (min-width: 768px) {
            height: 64px;
        }
    }

    &__image {
        width: 48px;
        height: 48px;
        display: flex;
        flex-shrink: 0;
        justify-content: center;
        align-items: center;
        @include themes(background, $art: $color-milk-300, $dark: $color-grey-300);
        object-fit: cover;
        font-size: 9px;
        @include themes(color, $art: $color-milk-600, $dark: #D5D5CF);

        &--landscape {
            height: 32px;
            object-fit: contain;

            &:is(img) {
                height: auto;
                background: transparent;
            }
        }

        &--portrait {
            width: 32px;
        }

        &--rounded {
            border-radius: 50%;
        }
    }

    &__content {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    &__label {
        overflow: hidden;
        font-size: 20px;
        line-height: 1.25em;
        @include themes(color, $art: $color-milk-200, $dark: $color-sand-100);
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    &__description {
        overflow: hidden;
        font-size: 12px;
        line-height: 1em;
        @include themes(color, $art: $color-sand-400, $dark: $color-milk-300);
        text-transform: uppercase;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    &__empty {
        padding: 8px 32px;
        font-size: 20px;
        line-height: 1.5em;
        @include themes(color, $art: $color-milk-200, $dark: $color-rose-200);
    }
}

.az-suggestions-footer {
    margin-block-start: 12px;
    padding: 0 36px 20px 24px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    gap: 12px;

    @media (max-width: 768px) {
        flex-direction: column;
    }

    &__actions {
        min-width: 0;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;

        @media (max-width: 480px) {
            width: 100%;
        }
    }

    &__error {
        color: $color-milk-100;
        overflow-wrap: anywhere;
    }

    &__button {
        padding: 14.5px 24px;
        @include themes(background, $art: $color-milk-200, $dark: $extra-mint-300);
        border-radius: 22px;
        font-size: 15px;
        font-weight: 500;
        line-height: 1.25em;
        @include themes(color, $art: $color-sand-300, $dark: $color-grey-500);
        text-transform: uppercase;
        transition: .25s;

        @media (max-width: 480px) {
            width: 100%;
        }

        &:focus-visible {
            @include themes(--focus-ring-color, $art: $color-grey-300, $dark: $color-sand-100);
            @include focus-ring(var(--focus-ring-color), 22px);
        }

        &:hover {
            @include themes(background, $art: $color-milk-100, $dark: $extra-mint-200);
        }
    }

    &__count {
        font-size: 15px;
        line-height: 1.25em;
        @include themes(color, $art: $color-sand-400, $dark: $color-milk-300);
    }
}
</style>