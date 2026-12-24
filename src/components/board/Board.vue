<template>
    <div
        class="az-board"
        :class="[
            `az-board--${background}`,
            `az-board--${variant}`,
            {
                'az-board--grid': grid,
                'az-board--overflow-hidden': overflowHidden
            }
        ]"
        :style="boardStyle"
    >
        <slot />
    </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

type Background = 'checkerboard' | 'solid'
type TileSize = 24 | 48 | 72
type Variant = 'light' | 'dark'

const props = withDefaults(defineProps<{
    background?: Background
    border?: boolean
    cols?: number
    grid?: boolean
    overflowHidden?: boolean
    rows?: number
    tileSize?: TileSize
    variant?: Variant
}>(), {
    background: 'checkerboard',
    border: true,
    cols: 19,
    grid: false,
    overflowHidden: false,
    rows: 13,
    tileSize: 48,
    variant: 'dark'
})

const boardBorderSize = 24

const boardStyle = computed(() => {
    const borderSize = props.border ? boardBorderSize : 0
    const backgroundSize = props.tileSize * 2

    return {
        width: `${props.cols * props.tileSize + borderSize * 2}px`,
        height: `${props.rows * props.tileSize + borderSize * 2}px`,
        backgroundPosition: `0 0, ${props.tileSize}px ${props.tileSize}px`,
        backgroundSize: `${backgroundSize}px ${backgroundSize}px`,
        borderWidth: `${borderSize}px`
    }
})
</script>

<style lang="scss" scoped>
.az-board {
    position: relative;
    z-index: 1;
    outline: none;
    display: flex;
    border-style: solid;
    @include themes(border-color, $art: $color-milk-200, $dark: $color-grey-300);

    &--overflow-hidden {
        overflow: hidden;
    }

    &--grid {
        display: grid;
    }

    &--light {
        @include themes(--board-base, $art: $color-milk-200, $dark: $color-sand-600);
        background-color: var(--board-base);

        &.az-board--checkerboard {
            @include themes(--board-checker, $art: #EFEFEB, $dark: #76766A);
            background-image:
                repeating-linear-gradient(45deg, var(--board-base) 25%, transparent 25% 75%, var(--board-base) 75% 100%),
                repeating-linear-gradient(45deg, var(--board-base) 25%, var(--board-checker) 25% 75%, var(--board-base) 75% 100%);
        }
    }

    &--dark {
        @include themes(--board-base, $art: $color-milk-600, $dark: $color-grey-500);
        @include themes(--board-checker, $art: $color-milk-500, $dark: $color-grey-400);
        background-color: var(--board-base);

        &.az-board--checkerboard {
            background-image:
                repeating-linear-gradient(45deg, var(--board-base) 25%, transparent 25% 75%, var(--board-base) 75% 100%),
                repeating-linear-gradient(45deg, var(--board-base) 25%, var(--board-checker) 25% 75%, var(--board-base) 75% 100%);
        }
    }
}
</style>