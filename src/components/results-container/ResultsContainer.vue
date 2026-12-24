<template>
    <div class="az-results-container" :aria-busy="loading">
        <LoaderDots v-if="loading" />

        <template v-else-if="error">
            <Error
                class="az-results-container__error"
                :class="{ 'az-results-container__error--with-alternative': alternativeLabel }"
                label-color="rose"
                :message="error"
            />

            <button
                v-if="alternativeLabel"
                class="az-results-container__button"
                type="button"
                @click="emit('alternative')"
            >
                {{ alternativeLabel }}
            </button>
        </template>

        <ResultsGrid v-else>
            <slot />
        </ResultsGrid>
    </div>
</template>

<script lang="ts" setup>
import Error from '@/components/error/Error.vue'
import LoaderDots from '@/components/loader-dots/LoaderDots.vue'
import ResultsGrid from '@/components/results-grid/ResultsGrid.vue'

withDefaults(defineProps<{
    alternativeLabel?: string
    error?: string | null
    loading?: boolean
}>(), {
    error: null,
    loading: false
})

const emit = defineEmits<{
    (event: 'alternative'): void
}>()
</script>

<style lang="scss" scoped>
.az-results-container {
    display: flex;
    flex: 1;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;

    &__error {
        @include themes(color, $art: $color-milk-100, $dark: $color-sand-100);
    }

    &__error--with-alternative {
        flex: 0;
    }

    &__button {
        margin-block: 12px auto;
        padding: 16px 24px;
        background: $color-rose-100;
        border-radius: 8px;
        font-size: 15px;
        font-weight: 500;
        color: $color-milk-200;
        text-transform: uppercase;
        transition: .25s;

        &:focus-visible {
            @include focus-ring($color-grey-300, 8px);
        }

        &:hover {
            background: $color-rose-200;
        }
    }
}
</style>