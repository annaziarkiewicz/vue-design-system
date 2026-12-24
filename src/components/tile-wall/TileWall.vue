<template>
    <div class="az-tile-wall" :style="{ '--tile-size': `${props.tileSize}px` }" />
</template>

<script lang="ts" setup>
const props = defineProps<{
    tileSize: 24 | 48 | 72
}>()
</script>

<style lang="scss" scoped>
.az-tile-wall {
    position: relative;
    width: var(--tile-size);
    height: var(--tile-size);

    &:before {
        position: absolute;
        top: 0;
        left: 0;
        width: 0;
        height: 0;
        @include themes(background, $art: $color-milk-200, $dark: $color-milk-600);
        border: calc(var(--tile-size) - 1px) solid;
        border-color: $color-milk-100 rgba(#000000, .05) rgba(#000000, .15) rgba(#000000, .05);
        @include themes(border-top-color, $dark: $color-milk-500);
        content: '';
        pointer-events: none;
        transform: translate(.5px, .5px) scale(.5);
        transform-origin: top left;
    }
}
</style>