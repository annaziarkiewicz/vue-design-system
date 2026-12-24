<template>
    <component
        :is="clickable ? 'button' : 'div'"
        class="az-result-person"
        :class="{ 'az-result-person--clickable': clickable }"
        :type="clickable ? 'button' : undefined"
        @click="clickable && emit('select')"
    >
        <img
            v-if="avatar && !avatarMissing"
            class="az-result-person__avatar"
            alt=""
            :src="avatar"
            @error="avatarMissing = true"
        >
        <span v-else class="az-result-person__avatar">{{ fallbackText }}</span>

        <span class="az-result-person__content">
            <span class="az-result-person__name">{{ heading }}</span>
            <span v-if="description" class="az-result-person__description">{{ description }}</span>
        </span>
    </component>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'

const props = withDefaults(defineProps<{
    avatar?: string | null
    clickable?: boolean
    heading: string
    description?: string
    fallbackText?: string
}>(), {
    avatar: null,
    clickable: false,
    description: '',
    fallbackText: 'No image'
})

const emit = defineEmits<{
    (event: 'select'): void
}>()

const avatarMissing = ref(false)

watch(() => props.avatar, () => {
    avatarMissing.value = false
})
</script>

<style lang="scss" scoped>
.az-result-person {
    position: relative;
    display: flex;
    align-items: center;
    gap: 12px;
    text-align: start;

    &:focus-visible {
        background: $color-grey-300;
        @include focus-ring($color-grey-300, true);
    }

    &--clickable:hover {
        .az-result-person__name {
            @include themes(color, $art: $color-grey-300, $dark: $extra-mint-100);
        }
    }

    &:focus-visible:hover {
        .az-result-person__name {
            @include themes(color, $art: $color-sand-400, $dark: $extra-mint-100);
        }
    }

    &__avatar {
        width: 48px;
        height: 48px;
        display: flex;
        flex-shrink: 0;
        justify-content: center;
        align-items: center;
        background: $color-milk-300;
        border-radius: 50%;
        object-fit: cover;
        text-align: center;
        font-size: 9px;
        color: $color-milk-600;
    }

    &__content {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 4px;
        overflow-wrap: anywhere;
    }

    &__name {
        font-size: 20px;
        line-height: 1.25em;
        @include themes(color, $art: $color-milk-200, $dark: $color-sand-100);
    }

    &__description {
        font-size: 12px;
        line-height: 1em;
        @include themes(color, $art: $color-sand-400, $dark: $color-milk-300);
        text-transform: uppercase;
    }
}
</style>