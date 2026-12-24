<template>
    <img
        class="az-tile-character"
        :class="{ 'az-tile-character--flipped': flipped, 'az-tile-character--rotated': rotated }"
        :height="props.tileSize ?? 48"
        :src="src"
        :width="props.tileSize ?? 48"
        alt=""
        draggable="false"
    >
</template>

<script lang="ts" setup>
import { useCharacterAnimation } from '@/composables/useCharacterAnimation'

import type { CharacterProps } from '@/types/character'

const props = defineProps<CharacterProps>()

const { flipped, rotated, src } = useCharacterAnimation(props)
</script>

<style lang="scss" scoped>
.az-tile-character {
    display: block;
    object-fit: contain;
    pointer-events: none;
    user-select: none;

    &--flipped {
        transform: scaleX(-1);
    }

    &--rotated {
        transform: rotate(-90deg);
    }
}
</style>