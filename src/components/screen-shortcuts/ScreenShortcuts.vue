<template>
    <div class="az-shortcuts">
        <h3 class="az-shortcuts__heading">Keyboard shortcuts:</h3>

        <div class="az-shortcuts__item">
            <ScreenKey key-type="letter">M</ScreenKey>
            <div class="az-shortcuts__item-name">open menu</div>
        </div>

        <div class="az-shortcuts__item">
            <ScreenKey key-type="letter">P</ScreenKey>
            <div class="az-shortcuts__item-name">pause / resume</div>
        </div>

        <div class="az-shortcuts__item">
            <ScreenKey key-type="letter">R</ScreenKey>
            <div class="az-shortcuts__item-name">restart game</div>
        </div>

        <div v-if="hasSettings" class="az-shortcuts__item">
            <ScreenKey key-type="letter">S</ScreenKey>
            <div class="az-shortcuts__item-name">open settings</div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import ScreenKey from '@/components/screen-key/ScreenKey.vue'

withDefaults(defineProps<{
    hasSettings?: boolean
}>(), {
    hasSettings: false
})
</script>

<style lang="scss" scoped>
.az-shortcuts {
    display: flex;
    flex-direction: column;
    gap: 8px;
    color: $color-grey-400;

    &__heading {
        margin-block-end: 8px;
        font-size: 15px;
        font-weight: 500;
        line-height: 1.35em;
        text-transform: uppercase;
    }

    &__item {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 12px;

        &-name {
            font-size: 15px;
            line-height: 1.5em;
        }
    }
}
</style>
