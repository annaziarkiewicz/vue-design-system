<template>
    <div v-if="description" class="az-result-details-text">
        <h3 class="az-result-details-text__label" :class="`az-result-details-text__label--${headingColor}`">
            {{ heading }}:
        </h3>
        <div class="az-result-details-text__value">{{ description }}</div>
    </div>
</template>

<script lang="ts" setup>
withDefaults(defineProps<{
    description: string
    heading?: string
    headingColor?: 'mint' | 'rose' | 'navy' | 'milk'
}>(), {
    heading: 'Description',
    headingColor: 'milk'
})
</script>

<style lang="scss" scoped>
.az-result-details-text {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 4px;

    &__label {
        font-size: 12px;
        line-height: 1em;
        @include result-details-heading-color;
        text-transform: uppercase;
    }

    &__value {
        padding-inline-end: 12px;
        font-size: 20px;
        line-height: 1.5em;
        @include themes(color, $art: $color-milk-100, $dark: $color-sand-100);
        overflow-wrap: anywhere;

        @media (max-width: 767px) {
            padding: 0;
        }
    }
}
</style>