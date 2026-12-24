<template>
    <div
        class="az-tile-box"
        :class="[
            `az-tile-box--${props.variant}`,
            { 'az-tile-box--beveled': props.appearance === 'beveled' }
        ]"
        :style="{ '--tile-size': `${props.tileSize}px` }"
        :tabindex="props.tabIndex"
    />
</template>

<script lang="ts" setup>
type Variant = 'mint' | 'rose' | 'navy' | 'milk' | 'teal' | 'cherry' | 'sky' | 'skin'

const props = withDefaults(defineProps<{
    appearance?: 'classic' | 'beveled'
    tabIndex?: 0 | -1
    tileSize: 24 | 36 | 48 | 72
    variant: Variant
}>(), {
    appearance: 'classic'
})
</script>

<style lang="scss" scoped>
.az-tile-box {
    --tile-face-size: calc(2 * (var(--tile-size) - 1px));

    position: relative;
    width: var(--tile-size);
    height: var(--tile-size);

    &[tabindex]:focus-visible {
        z-index: 1;
        @include themes(--focus-ring-color, $art: $color-grey-300, $dark: $color-sand-100);
        background-color: var(--focus-ring-color);
        @include focus-ring(var(--focus-ring-color), false, 3px);
    }

    &:before,
    &:after {
        position: absolute;
        content: '';
        pointer-events: none;
    }

    &:before {
        inset: 2px;
        background: var(--tile-color);
    }

    &:after {
        --tile-side-color: color-mix(in srgb, var(--tile-color), #000000 5%);

        top: 0;
        left: 0;
        width: var(--tile-face-size);
        height: var(--tile-face-size);
        border: calc(var(--tile-size) / 3) solid;
        border-color:
            var(--tile-highlight)
            var(--tile-side-color)
            color-mix(in srgb, var(--tile-color), #000000 15%)
            var(--tile-side-color);
        transform: translate(.5px, .5px) scale(.5);
        transform-origin: top left;
    }

    &--beveled:after {
        box-sizing: border-box;
        background: var(--tile-color);
        border-width: calc(var(--tile-size) * 20 / 64);
        border-color: rgba(#FFFFFF, .4) rgba(#000000, .25) rgba(#000000, .25) rgba(#FFFFFF, .4);
    }

    &--mint {
        --tile-color: #{$color-mint-200};
        --tile-highlight: #{$color-mint-100};
    }

    &--rose {
        --tile-color: #{$color-rose-100};
        --tile-highlight: #E798B2;
    }

    &--navy {
        --tile-color: #{$color-navy-100};
        --tile-highlight: #62859E;
    }

    &--milk {
        --tile-color: #{$color-milk-200};
        --tile-highlight: #{$color-milk-100};
    }

    &--teal {
        --tile-color: #{$color-mint-500};
        --tile-highlight: #{$color-mint-300};
    }

    &--cherry {
        --tile-color: #{$color-rose-300};
        --tile-highlight: #{$color-rose-200};
    }

    &--sky {
        --tile-color: #{$color-navy-300};
        --tile-highlight: #{$color-navy-200};
    }

    &--skin {
        --tile-color: #F4D1B6;
        --tile-highlight: #FAE3D4;
    }
}
</style>