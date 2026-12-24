<template>
    <div v-if="items.length" class="az-result-details-list">
        <h3 class="az-result-details-list__label" :class="`az-result-details-list__label--${headingColor}`">
            {{ heading }}:
        </h3>

        <div v-for="(item, index) in items" :key="index" class="az-result-details-list__item">
            <span class="az-result-details-list__item-label">{{ item.label }}: </span>
            <span class="az-result-details-list__item-value">{{ item.value }}</span>
        </div>
    </div>
</template>

<script lang="ts" setup>
export type DetailsItem = {
    label: string
    value: number | string
}

withDefaults(defineProps<{
    heading?: string
    headingColor?: 'mint' | 'rose' | 'navy' | 'milk'
    items: readonly DetailsItem[]
}>(), {
    heading: 'Details',
    headingColor: 'milk'
})
</script>

<style lang="scss" scoped>
.az-result-details-list {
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

    &__item {
        font-size: 20px;
        line-height: 1.5em;

        &-label {
            @include themes(color, $art: $color-milk-200, $dark: $color-milk-300);
        }

        &-value {
            @include themes(color, $art: $color-milk-100, $dark: $color-sand-100);
            overflow-wrap: anywhere;
        }
    }
}
</style>