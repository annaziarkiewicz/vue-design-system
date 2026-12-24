<template>
    <span
        v-if="items.length"
        class="az-result-action-list"
        @mouseenter="emit('hover-change', true)"
        @mouseleave="emit('hover-change', false)"
    >
        <template v-for="(item, index) in visibleItems" :key="item.id">
            <span v-if="index">, </span>
            <button
                class="az-result-action-list__action"
                type="button"
                @click.stop="emit('select', item)"
                @keydown.stop
            >
                {{ item.label }}
            </button>
        </template>

        <span v-if="hiddenCount" class="az-result-action-list__more">+{{ hiddenCount }}</span>
    </span>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

export type ActionItem = {
    id: number | string
    label: string
}

const props = withDefaults(defineProps<{
    compact?: boolean
    items: readonly ActionItem[]
}>(), {
    compact: false
})

const emit = defineEmits<{
    (event: 'hover-change', hovered: boolean): void
    (event: 'select', item: ActionItem): void
}>()

const visibleItems = computed(() => {
    return props.compact && props.items.length > 2 ? props.items.slice(0, 1) : props.items
})

const hiddenCount = computed(() => props.items.length - visibleItems.value.length)
</script>

<style lang="scss" scoped>
.az-result-action-list {
    font-size: 12px;
    line-height: 1em;
    @include themes(color, $art: $color-sand-400, $dark: $color-milk-300);
    text-transform: uppercase;
    overflow-wrap: anywhere;

    &__action {
        text-transform: inherit;

        &:hover {
            @include themes(color, $art: $color-grey-300, $dark: $extra-mint-100);
        }

        &:focus-visible {
            background: $color-grey-300;
            color: $color-milk-500;
        }
    }

    &__more {
        margin-inline-start: 4px;
    }
}
</style>