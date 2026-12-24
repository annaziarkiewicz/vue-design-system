<template>
    <div
        class="az-dashboard"
        :class="[
            `az-dashboard--${applicationLayout}`,
            {
                'az-dashboard--one-column': !$slots.start && $slots.center && !$slots.end,
                'az-dashboard--two-columns': $slots.start && !$slots.center && $slots.end,
                'az-dashboard--three-columns': $slots.start && $slots.center && $slots.end
            }
        ]"
    >
        <div v-if="$slots.start" class="az-dashboard__start">
            <slot name="start" />
        </div>

        <div v-if="$slots.center" class="az-dashboard__center">
            <slot name="center" />
        </div>

        <div v-if="$slots.end" class="az-dashboard__end">
            <slot name="end" />
        </div>

        <div
            v-if="$slots.absolute"
            class="az-dashboard__absolute"
            :class="`az-dashboard__absolute--${absolutePosition}`"
        >
            <slot name="absolute" />
        </div>
    </div>
</template>

<script lang="ts" setup>
import { useApplicationLayout } from '@/composables/useApplicationLayout'

type AbsolutePosition = 'below' | 'overlay'

withDefaults(defineProps<{
    absolutePosition?: AbsolutePosition
}>(), {
    absolutePosition: 'below'
})

const { layout: applicationLayout } = useApplicationLayout()
</script>

<style lang="scss" scoped>
$dashboard-padding: 24px;

.az-dashboard {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 36px;
    padding-inline: $dashboard-padding;
    display: grid;
    align-items: center;
    @include themes(background, $art: $color-milk-300, $dark: #44433E);
    font-size: 15px;
    @include themes(color, $art: $color-grey-200, $dark: $color-sand-100);

    &--one-column {
        grid-template-columns: 1fr;
    }

    &--two-columns {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    &--three-columns {
        &.az-dashboard--portrait {
            grid-template-columns: 120px 1fr 120px;
        }

        &.az-dashboard--square {
            grid-template-columns: 160px 1fr 160px;
        }

        &.az-dashboard--landscape {
            grid-template-columns: 240px 1fr 240px;
        }
    }

    &__start {
        justify-self: start;
    }

    &__center {
        justify-self: center;
    }

    &__end {
        justify-self: end;
    }

    :deep(b) {
        font-weight: 500;
        @include themes(color, $art: $color-grey-300, $dark: $color-milk-200);
    }

    &__absolute {
        position: absolute;
        inset-inline: $dashboard-padding;
        overflow-wrap: anywhere;

        &--below {
            top: 100%;
            height: 24px;
            font-size: 13px;
            line-height: 24px;
            @include themes(color, $art: $color-sand-400, $dark: $color-milk-300);
            text-align: center;

            :deep(b) {
                @include themes(color, $art: $color-sand-500, $dark: $color-sand-100);
            }
        }

        &--overlay {
            top: 0;
            height: 100%;
            pointer-events: none;
        }
    }
}
</style>