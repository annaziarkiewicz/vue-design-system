<template>
    <div
        class="az-tooltip"
        @mousemove="moveTooltip"
        @mouseleave="position = null"
    >
        <slot />

        <Teleport to="body" :disabled="teleportDisabled">
            <div
                class="az-tooltip__text"
                :class="{ 'az-tooltip__text--cursor': position }"
                role="tooltip"
                :style="position"
            >
                {{ text }}
            </div>
        </Teleport>
    </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{
    followCursor?: boolean
    text: string
}>(), {
    followCursor: false
})

const position = ref<{ transform: string } | null>(null)

const teleportDisabled = computed(() => position.value === null)

const moveTooltip = (event: MouseEvent) => {
    if (!props.followCursor) return

    const x = event.clientX + 4
    const y = event.clientY + 20
    const width = document.documentElement.clientWidth - 4
    const height = document.documentElement.clientHeight - 4

    position.value = {
        transform: `translate(clamp(4px, ${x}px - 50%, ${width}px - 100%), clamp(4px, ${y}px, ${height}px - 100%))`
    }
}
</script>

<style lang="scss" scoped>
.az-tooltip {
    position: relative;
    display: grid;

    &:hover > &__text,
    &:has(:focus-visible) > &__text {
        display: block;
    }

    &__text {
        position: absolute;
        top: calc(100% + 8px);
        z-index: 1;
        width: max-content;
        max-width: calc(100vw - 8px);
        padding: 4px 8px;
        display: none;
        justify-self: center;
        background: $color-grey-300;
        box-shadow: 0 4px 8px rgba($color-grey-300, .5);
        border-radius: 4px;
        pointer-events: none;
        font-size: 13px;
        color: $color-milk-200;
        white-space: normal;
        overflow-wrap: anywhere;

        &--cursor {
            position: fixed;
            inset: 0 auto auto 0;
            display: block;
        }
    }
}
</style>