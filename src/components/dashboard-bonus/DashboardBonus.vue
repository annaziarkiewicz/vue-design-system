<template>
    <Tooltip :text="tooltip">
        <button
            class="az-dashboard-bonus"
            :class="{
                'az-dashboard-bonus--available': available,
                'az-dashboard-bonus--colored': available && color
            }"
            :aria-disabled="disabled"
            :aria-label="label"
            :aria-pressed="pressed"
            :style="iconStyle"
            type="button"
            @click="activate"
        >
            <slot>
                <span class="az-dashboard-bonus__icon" aria-hidden="true" />
            </slot>
            <span v-if="count !== undefined" class="az-dashboard-bonus__count">{{ count }}</span>
        </button>
    </Tooltip>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

import Tooltip from '@/components/tooltip/Tooltip.vue'

const props = withDefaults(defineProps<{
    available: boolean
    blocked?: boolean
    color?: string
    count?: number
    icon?: string
    label: string
    pressed?: boolean
    tooltip: string
    width?: number
}>(), {
    pressed: undefined,
    width: 24
})

const emit = defineEmits<{
    (event: 'activate'): void
}>()

const disabled = computed(() => props.blocked || !props.available)
const iconStyle = computed(() => ({
    '--bonus-color': props.available ? props.color : undefined,
    '--bonus-icon': props.icon ? `url(${JSON.stringify(props.icon)})` : undefined,
    '--bonus-width': `${props.width}px`
}))

const activate = () => {
    if (!disabled.value) emit('activate')
}
</script>

<style lang="scss" scoped>
.az-dashboard-bonus {
    @include themes(--bonus-disabled, $art: $color-milk-600, $dark: $color-sand-600);
    @include themes(--bonus-available, $art: $color-grey-200, $dark: $color-sand-200);
    @include themes(--bonus-hover, $art: $color-grey-300, $dark: $color-sand-100);
    position: relative;
    width: max-content;
    height: 24px;
    padding: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    background: transparent;
    border-radius: 4px;
    border: 0;
    pointer-events: auto;
    cursor: pointer;
    font-size: 12px;
    font-weight: 500;
    color: var(--bonus-disabled);

    &--available {
        color: var(--bonus-color, var(--bonus-available));

        &[aria-disabled='false']:hover {
            color: var(--bonus-color, var(--bonus-hover));
        }
    }

    &__icon,
    :slotted(.az-dashboard-bonus__icon) {
        width: var(--bonus-width);
        height: 24px;
        background: currentColor;
        mask: var(--bonus-icon) center / contain no-repeat;
    }

    :slotted(.az-dashboard-bonus__icon--disabled) {
        background: var(--bonus-disabled);
    }

    &--colored[aria-disabled='false']:hover &__icon {
        filter: brightness(.85);
    }

    &__count {
        position: absolute;
        top: -4px;
        left: 50%;
        min-width: 12px;
        @include themes(background, $art: $color-milk-200, $dark: $color-sand-600);
        border-radius: 4px;
        font-size: 10px;
        line-height: 12px;
        @include themes(color, $art: $color-grey-300, $dark: $color-sand-100);
        text-align: center;

        .az-dashboard-bonus:not(.az-dashboard-bonus--available) & {
            background: var(--bonus-disabled);
            @include themes(color, $art: $color-milk-300, $dark: #44433E);
        }
    }

    &[aria-pressed='true'] {
        box-shadow: inset 0 0 0 1px currentColor;
    }

    &[aria-disabled='true'] {
        cursor: default;
    }

    &:focus-visible {
        box-shadow: 0 0 0 2px var(--bonus-hover);
    }
}
</style>