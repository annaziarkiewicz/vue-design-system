<template>
    <div class="az-result-header">
        <div v-if="description || $slots.description" class="az-result-header__description">
            <slot name="description">{{ description }}</slot>
        </div>

        <h2 class="az-result-header__title">{{ heading }}</h2>
    </div>
</template>

<script lang="ts" setup>
defineProps<{
    heading: string
    description?: string
}>()
</script>

<style lang="scss" scoped>
.az-result-header {
    &__description {
        font-size: 12px;
        line-height: 1em;
        @include themes(color, $art: $color-sand-400, $dark: $color-milk-300);
        text-transform: uppercase;
    }

    &__title {
        margin-block-end: 12px;
        font-size: 36px;
        line-height: 1.25em;
        @include themes(color, $art: $color-milk-100, $dark: $color-sand-100);
        text-transform: uppercase;
        overflow-wrap: anywhere;

        &:before {
            content: '';
            width: 38px;
            height: 26px;
            float: right;

            @media (max-width: 767px) {
                width: 44px;
                height: 32px;
            }
        }

        @media (max-width: 480px) {
            display: flow-root;
            font-size: 24px;
        }
    }
}
</style>