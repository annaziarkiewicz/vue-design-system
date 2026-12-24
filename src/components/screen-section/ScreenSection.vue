<template>
    <div
        class="az-screen-section"
        role="group"
        :aria-labelledby="headingId"
        :aria-describedby="description ? descriptionId : undefined"
    >
        <h3 :id="headingId" class="az-screen-section__heading">
            {{ heading }}
        </h3>

        <div v-if="description" :id="descriptionId" class="az-screen-section__description">
            {{ description }}
        </div>

        <div v-if="$slots.default" class="az-screen-section__content">
            <slot />
        </div>
    </div>
</template>

<script lang="ts" setup>
import { useId } from 'vue'

defineProps<{
    description?: string
    heading: string
}>()

const descriptionId = useId()
const headingId = useId()
</script>

<style lang="scss" scoped>
.az-screen-section {
    display: flex;
    flex-direction: column;
    font-size: 15px;
    line-height: 1.5em;

    &__heading {
        margin-block-end: 8px;
        font-weight: 500;
        line-height: 1.35em;
        text-transform: uppercase;
    }

    &__description:has(+ .az-screen-section__content) {
        margin-block-end: 24px;
    }

    &__content {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }
}
</style>