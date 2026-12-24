<template>
    <form
        ref="searchBarRef"
        class="az-search-bar"
        :class="{
            'az-search-bar--input-keyboard-focus': inputKeyboardFocused,
            'az-search-bar--with-prepend': hasPrepend,
            'az-search-bar--with-search': $slots.search,
            'az-search-bar--with-panel': hasPanel,
            'az-search-bar--suggestions-only': hasPanel && hasSuggestions && !hasPrepend && !$slots.search,
            'az-search-bar--with-filters': hasPanel && !hasSuggestions
        }"
        @focusout="onFocusOut"
        @submit.prevent="emit('search')"
    >
        <div
            v-if="hasPrepend"
            class="az-search-bar__prepend"
        >
            <slot name="prepend" />
        </div>

        <div
            class="az-search-bar__content"
            :class="{
                'az-search-bar__content--input-keyboard-focus':
                    hasPrepend && inputKeyboardFocused
            }"
        >
            <input
                ref="searchInputRef"
                :aria-autocomplete="hasSuggestions ? 'list' : undefined"
                :aria-controls="hasSuggestions ? suggestionsId : undefined"
                :aria-expanded="hasSuggestions ? hasPanel : undefined"
                :aria-haspopup="hasSuggestions ? 'listbox' : undefined"
                :aria-label="placeholder"
                class="az-search-bar__input"
                name="search"
                :placeholder="placeholder"
                :role="hasSuggestions ? 'combobox' : undefined"
                type="text"
                :value="modelValue"
                @blur="onInputBlur"
                @focus="onInputFocus"
                @input="updateValue"
                @keydown="onInputKeyDown"
            >

            <LoaderRings
                v-if="loading"
                class="az-search-bar__loader"
                :size="32"
            />

            <div
                v-if="$slots.search"
                class="az-search-bar__search"
            >
                <slot name="search" />
            </div>

            <button
                class="az-search-bar__button"
                :disabled="disabled"
                type="submit"
            >
                {{ buttonLabel }}
            </button>

            <SearchBarPanel
                v-if="hasPanel && hasPrepend"
                :aria-label="getPanelAriaLabel()"
                :id="suggestionsId"
                :panel-type="getPanelType()"
                :with-prepend="hasPrepend"
                :with-select="hasPrepend"
            >
                <slot
                    name="panel"
                    :suggestions-id="suggestionsId"
                    :with-select="hasPrepend"
                >
                    <slot
                        name="suggestions"
                        :suggestions-id="suggestionsId"
                        :with-select="hasPrepend"
                    />
                </slot>
            </SearchBarPanel>
        </div>

        <SearchBarPanel
            v-if="hasPanel && !hasPrepend"
            :aria-label="getPanelAriaLabel()"
            :id="suggestionsId"
            :panel-type="getPanelType()"
        >
            <slot
                name="panel"
                :suggestions-id="suggestionsId"
                :with-select="hasPrepend"
            >
                <slot
                    name="suggestions"
                    :suggestions-id="suggestionsId"
                    :with-select="hasPrepend"
                />
            </slot>
        </SearchBarPanel>
    </form>
</template>

<script lang="ts" setup>
import {
    computed,
    nextTick,
    onBeforeUnmount,
    onBeforeUpdate,
    onMounted,
    ref,
    useId,
    useSlots,
    watch
} from 'vue'

import LoaderRings from '@/components/loader-rings/LoaderRings.vue'
import SearchBarPanel from '@/components/search-bar-panel/SearchBarPanel.vue'

const props = withDefaults(defineProps<{
    buttonLabel?: string
    disabled?: boolean
    loading?: boolean
    modelValue?: string
    panelAriaLabel?: string
    panelOpen?: boolean
    placeholder: string
    suggestionsEnabled?: boolean
    suggestionsId?: string
    suggestionsOpen?: boolean
}>(), {
    buttonLabel: 'Search',
    disabled: false,
    loading: false,
    modelValue: '',
    panelOpen: undefined,
    suggestionsEnabled: false,
    suggestionsOpen: undefined
})

const emit = defineEmits<{
    (event: 'close-panel'): void
    (event: 'close-suggestions'): void
    (event: 'search'): void
    (event: 'update:modelValue', value: string): void
}>()

const slots = useSlots()

const generatedSuggestionsId = useId()

const hasPrependSlot = ref(Boolean(slots.prepend))
const hasPanelSlot = ref(Boolean(slots.panel || slots.suggestions))
const hasSuggestionsSlot = ref(Boolean(slots.suggestions))
const inputKeyboardFocused = ref(false)
const keyboardNavigation = ref(false)
const searchBarRef = ref<HTMLFormElement | null>(null)
const searchInputRef = ref<HTMLInputElement | null>(null)

const suggestionsId = computed(() => props.suggestionsId ?? generatedSuggestionsId)

const hasPrepend = computed(() => {
    return hasPrependSlot.value
})

const hasPanel = computed(() => {
    return props.panelOpen ?? hasPanelSlot.value
})

const hasSuggestions = computed(() => {
    return props.suggestionsEnabled
        && (props.suggestionsOpen ?? hasSuggestionsSlot.value)
})

const closePanel = () => {
    if (hasSuggestions.value) emit('close-suggestions')
    emit('close-panel')
}

const getPanelAriaLabel = () => {
    return props.panelAriaLabel
        ?? (hasSuggestions.value ? 'Search suggestions' : 'Search filters')
}

const getPanelType = () => {
    return hasSuggestions.value ? 'suggestions' : 'filters'
}

const updatePanelHeight = async () => {
    await nextTick()

    const panelElement = searchBarRef.value?.querySelector<HTMLElement>(
        '.az-search-panel'
    )

    if (
        !panelElement
        || !hasPanel.value
        || hasSuggestions.value
        || !window.matchMedia('(max-width: 480px)').matches
    ) {
        panelElement?.style.removeProperty('height')
        return
    }

    const panelTop = panelElement.getBoundingClientRect().top

    panelElement.style.height = `${Math.max(
        0,
        document.documentElement.clientHeight - panelTop - 24
    )}px`
}

const updateValue = (event: Event) => {
    emit('update:modelValue', (event.target as HTMLInputElement).value)
}

const focusInput = () => {
    searchInputRef.value?.focus()
}

defineExpose({
    focusInput
})

const getSuggestionOptions = () => {
    return Array.from(
        searchBarRef.value?.querySelectorAll<HTMLElement>(
            '[role="option"]:not([aria-disabled="true"])'
        ) ?? []
    )
}

const onInputKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
        if (!hasPanel.value) {
            return
        }

        event.preventDefault()
        closePanel()
        return
    }

    if (!hasSuggestions.value) return

    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
        return
    }

    const options = getSuggestionOptions()

    if (!options.length) {
        return
    }

    event.preventDefault()

    const optionIndex = event.key === 'ArrowDown'
        ? 0
        : options.length - 1

    options[optionIndex]?.focus()
}

const onFocusOut = (event: FocusEvent) => {
    const nextTarget = event.relatedTarget

    if (!(nextTarget instanceof Node)) {
        return
    }

    if (
        searchBarRef.value?.contains(nextTarget)
    ) {
        return
    }

    if (hasPanel.value) {
        closePanel()
        return
    }

    emit('close-suggestions')
}

const onInputBlur = () => {
    inputKeyboardFocused.value = false
}

const onInputFocus = () => {
    inputKeyboardFocused.value = keyboardNavigation.value
}

const onFocusOrigin = (event: Event) => {
    const openedBy = (event as CustomEvent<unknown>).detail

    if (openedBy !== 'keyboard' && openedBy !== 'mouse') {
        return
    }

    keyboardNavigation.value = openedBy === 'keyboard'

    if (document.activeElement === searchInputRef.value) {
        inputKeyboardFocused.value = keyboardNavigation.value
    }
}

const onKeyDown = (event: KeyboardEvent) => {
    keyboardNavigation.value = true

    if (event.key === 'Escape' && hasPanel.value && !event.defaultPrevented) {
        closePanel()
    }
}

const onPointerDown = (event: PointerEvent) => {
    keyboardNavigation.value = false

    const target = event.target

    if (
        hasPanel.value
        && target instanceof Node
        && !searchBarRef.value?.contains(target)
    ) {
        closePanel()
    }
}

watch(
    [hasPanel, hasSuggestions],
    updatePanelHeight,
    { flush: 'post' }
)

onBeforeUpdate(() => {
    hasPrependSlot.value = Boolean(slots.prepend)
    hasPanelSlot.value = Boolean(slots.panel || slots.suggestions)
    hasSuggestionsSlot.value = Boolean(slots.suggestions)
})

onMounted(() => {
    searchInputRef.value?.addEventListener('ad2m:focus-origin', onFocusOrigin)
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('resize', updatePanelHeight)
})

onBeforeUnmount(() => {
    searchInputRef.value?.removeEventListener('ad2m:focus-origin', onFocusOrigin)
    document.removeEventListener('keydown', onKeyDown)
    document.removeEventListener('pointerdown', onPointerDown)
    window.removeEventListener('resize', updatePanelHeight)
})
</script>

<style lang="scss" scoped>
.az-search-bar {
    position: absolute;
    top: 24px;
    left: 36px;
    right: 36px;
    z-index: 1;
    padding: 8px 12px 8px 16px;
    display: flex;
    align-items: center;
    @include themes(background, $art: $color-milk-500, $dark: $color-grey-400);
    border-radius: 38px;
    border: 4px solid;
    @include themes(border-color, $art: $color-milk-200, $dark: $color-milk-600);

    @media (max-width: 767px) {
        left: 24px;
        right: 24px;
    }

    @media (max-width: 480px) {
        padding-block: 0;
        flex-wrap: wrap;
    }

    &--input-keyboard-focus {
        &:not(.az-search-bar--with-prepend) {
            @include themes(border-color, $art: $color-grey-300, $dark: $color-rose-100);
        }
    }

    &--with-search {
        .az-search-bar__content {
            gap: 0 8px;
        }

        .az-search-bar__loader {
            margin-inline-end: 0;
        }
    }

    &--with-panel {
        &:not(.az-search-bar--with-prepend) {
            overflow: hidden;
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            align-items: start;
            @include themes(
                box-shadow,
                $art: 0 0 48px -24px $color-grey-200,
                $dark: 0 0 48px -24px $color-grey-600
            );

            &:not(.az-search-bar--suggestions-only) {
                padding-block-end: 0;
            }

            .az-search-bar__content {
                width: 100%;
                grid-column: 1;
                flex-wrap: wrap;
            }
        }

        &.az-search-bar--with-filters:not(.az-search-bar--with-prepend) {
            overflow: visible;
        }

        .az-search-bar__content--input-keyboard-focus:before {
            border-radius: 0 34px 0 0;

            @media (max-width: 480px) {
                border-radius: 0;
            }
        }
    }

    &--suggestions-only {
        .az-search-panel {
            margin-block-start: 8px;
        }
    }

    &__prepend {
        flex: 0 0 auto;

        @media (max-width: 480px) {
            position: relative;
            width: 100%;
            padding-block: 8px;
            flex-basis: 100%;

            &:after {
                content: '';
                position: absolute;
                bottom: 0;
                left: -16px;
                right: -12px;
                height: 4px;
                @include themes(background, $art: $color-milk-200, $dark: $color-navy-100);
            }
        }
    }

    &__content {
        position: relative;
        min-width: 0;
        display: flex;
        flex: 1;
        align-items: center;
        align-self: stretch;

        @media (max-width: 480px) {
            width: 100%;
            padding-block: 8px;
            flex-basis: 100%;
        }

        &--input-keyboard-focus:before {
            content: '';
            position: absolute;
            top: -8px;
            bottom: -8px;
            left: -8px;
            right: -12px;
            z-index: 3;
            @include themes(--focus-ring-color, $art: $color-grey-300, $dark: $color-rose-100);
            @include focus-ring(var(--focus-ring-color), 0 34px 34px 0);
            pointer-events: none;

            @media (max-width: 480px) {
                top: 0;
                bottom: 0;
                left: -16px;
                right: -12px;
                border-radius: 0 0 34px 34px;
            }
        }
    }

    &__input {
        position: relative;
        z-index: 2;
        min-width: 0;
        height: 52px;
        padding-inline: 16px;
        flex: 1;
        font-size: 24px;
        line-height: 1em;

        @media (max-width: 480px) {
            padding-inline-start: 12px;
        }

        &::placeholder {
            @include themes(color, $art: $color-milk-300, $dark: #A0A090);
        }

        &:-webkit-autofill,
        &:-webkit-autofill:hover,
        &:-webkit-autofill:focus,
        &:-webkit-autofill:active {
            @include themes(
                box-shadow,
                $art: 0 0 0 1000px $color-milk-500 inset,
                $dark: 0 0 0 1000px $color-grey-400 inset
            );
            -webkit-text-fill-color: $color-milk-100;
            caret-color: $color-milk-100;
        }
    }

    &__button {
        position: relative;
        z-index: 2;
        padding: 14.5px 16px;
        @include themes(background, $art: $color-milk-200, $dark: $extra-mint-300);
        border-radius: 22px;
        font-size: 15px;
        font-weight: 500;
        line-height: 1em;
        @include themes(color, $art: $color-sand-300, $dark: $color-grey-500);
        text-transform: uppercase;
        transition: .25s;

        &:focus-visible {
            @include themes(--focus-ring-color, $art: $color-grey-300, $dark: $color-sand-100);
            @include focus-ring(var(--focus-ring-color), 22px);
        }

        &:hover:not(:disabled) {
            @include themes(background, $art: $color-milk-100, $dark: $extra-mint-200);
        }

        &:disabled {
            @include themes(background, $art: $color-milk-400, $dark: $color-milk-600);
            @include themes(color, $dark: $color-grey-200);
            cursor: not-allowed;
        }
    }

    &__loader {
        margin-inline-end: 12px;
        flex: 0 0 auto;
    }

    &__search {
        min-width: 0;
        display: flex;
        flex: 0 0 auto;
        align-items: center;
    }
}
</style>