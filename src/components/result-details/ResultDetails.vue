<template>
    <Modal :model-value="modelValue" :title="title" @update:model-value="emit('update:modelValue', $event)">
        <div class="az-result-details" :class="`az-result-details--${variant}`">
            <div class="az-result-details__start">
                <slot name="start" />
            </div>

            <div class="az-result-details__end">
                <slot name="header" />

                <div class="az-result-details__content">
                    <slot />
                </div>
            </div>
        </div>
    </Modal>
</template>

<script lang="ts" setup>
import Modal from '@/components/modal/Modal.vue'

withDefaults(defineProps<{
    modelValue: boolean
    title: string
    variant?: 'narrow' | 'wide'
}>(), {
    variant: 'wide'
})

const emit = defineEmits<{
    (event: 'update:modelValue', value: boolean): void
}>()
</script>

<style lang="scss" scoped>
.az-result-details {
    width: 100%;
    min-height: 0;
    padding: 36px;
    display: flex;
    gap: 48px;

    @media (max-width: 767px) {
        padding: 24px;
        flex-direction: column;
        gap: 0;
    }

    &--narrow &__start {
        @media (min-width: 768px) {
            width: 240px;
        }
    }

    &__start {
        width: 320px;
        min-height: 0;
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        gap: 36px;

        @media (max-width: 767px) {
            width: 100%;
            margin-block-end: 24px;
            order: 1;
        }
    }

    &__end,
    &__content {
        min-width: 0;
        min-height: 0;
        display: flex;
        flex: 1;
        flex-direction: column;
    }

    @media (max-width: 767px) {
        &__end {
            display: contents;
        }

        &__content {
            order: 2;
        }
    }
}
</style>