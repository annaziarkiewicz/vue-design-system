<template>
    <div
        v-for="{ color, style } in illustrations"
        :key="color"
        class="az-illustration"
        :class="`az-illustration--${color}`"
        :style="style"
        aria-hidden="true"
    />
</template>

<script lang="ts" setup>
import { computed } from 'vue'

type Illustration = {
    url: string
    width: number
    height: number
} & ({ left: number, right?: never } | { right: number, left?: never })
  & ({ top: number, bottom?: never } | { bottom: number, top?: never })

const props = defineProps<{
    mint?: Illustration
    rose?: Illustration
    navy?: Illustration
    milk?: Illustration
}>()

const colors = ['mint', 'rose', 'navy', 'milk'] as const

const illustrations = computed(() => colors.flatMap(color => {
    const image = props[color]
    if (!image?.url) return []

    const { url, width, height, top, bottom, left, right } = image

    return [{
        color,
        style: {
            ...(top !== undefined ? { top: `${top}px` } : { bottom: `${bottom}px` }),
            ...(left !== undefined ? { left: `${left}px` } : { right: `${right}px` }),
            width: `${width}px`,
            height: `${height}px`,
            backgroundImage: `url(${JSON.stringify(url)})`
        }
    }]
}))
</script>

<style lang="scss" scoped>
.az-illustration {
    position: absolute;
    background-position: center;
    background-size: contain;
    background-repeat: no-repeat;
    pointer-events: none;
}
</style>