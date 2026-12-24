<template>
    <div class="az-result-card" @click="selectCard">
        <slot name="image" />

        <div class="az-result-card__details">
            <button :id="titleId" class="az-result-card__title" type="button">
                {{ heading }}
            </button>

            <div v-if="description || $slots.description" class="az-result-card__description">
                <slot name="description">{{ description }}</slot>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { useId } from 'vue'

defineProps<{
    heading: string
    description?: string
}>()

const emit = defineEmits<{
    (event: 'select'): void
}>()

const titleId = useId()

const focus = (options?: FocusOptions) => {
    const button = document.getElementById(titleId)

    button?.focus(options)

    return Boolean(button && document.activeElement === button)
}

const selectCard = (event: MouseEvent) => {
    if (event.target instanceof Element && event.target.closest('.az-result-card__description :is(button, a)')) {
        return
    }

    focus({ preventScroll: true })
    emit('select')
}

defineExpose({ focus })
</script>

<style lang="scss" scoped>
.az-result-card {
    display: flex;
    flex-direction: column;
    gap: 24px;
    cursor: pointer;
    text-align: center;

    &__details {
        display: flex;
        flex-direction: column;
        gap: 8px;
        text-transform: uppercase;
    }

    &__title {
        font-size: 15px;
        line-height: 1.25em;
        @include themes(color, $art: $color-milk-100, $dark: $color-sand-100);
        text-align: center;
        text-transform: uppercase;
        overflow-wrap: anywhere;
    }

    &:hover:not(:has(.az-result-card__description :is(button, a):is(:hover, :focus-visible))) &__title {
        @include themes(color, $art: $color-grey-300, $dark: $extra-rose-100);

        @container style(--theme: art) {
            text-shadow: 1px 1px $color-milk-400;
        }
    }

    &:has(.az-result-card__title:focus-visible) {
        @include themes(--focus-ring-color, $art: $color-grey-300, $dark: $color-sand-100);
        @include focus-ring(var(--focus-ring-color), true);
    }

    &__description {
        font-size: 12px;
        line-height: 1em;
        @include themes(color, $art: $color-sand-400, $dark: $color-milk-300);
    }
}
</style>