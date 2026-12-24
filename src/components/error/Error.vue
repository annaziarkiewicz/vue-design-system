<template>
    <div
        class="az-error"
        :class="`az-error--${align}`"
        role="alert"
    >
        <span
            class="az-error__label"
            :class="`az-error__label--${labelColor}`"
        >{{ label }}:</span>
        {{ errorMessage }}
    </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

const props = withDefaults(defineProps<{
    align?: 'left' | 'center' | 'right'
    label?: string
    labelColor?: 'milk' | 'rose'
    message: string
}>(), {
    align: 'center',
    label: 'Error',
    labelColor: 'milk'
})

const errorMessage = computed(() => {
    return props.message.replace(/^error:\s*/i, '')
})
</script>

<style lang="scss" scoped>
.az-error {
    width: 100%;
    flex: 1;
    font-size: 20px;
    line-height: 1.5em;
    color: $color-milk-200;
    text-align: center;

    &--left {
        text-align: left;
    }

    &--right {
        text-align: right;
    }

    &__label {
        color: $color-milk-100;
        text-transform: uppercase;

        &--rose {
            @include themes(color, $art: $color-rose-200, $dark: #FFAAC8);
        }
    }
}
</style>