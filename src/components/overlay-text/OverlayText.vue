<template>
    <div class="az-overlay">
        <div
            class="az-overlay__text"
            :class="`az-overlay__text--${color}`"
        >
            {{ text }}
        </div>
    </div>
</template>

<script lang="ts" setup>
type Color = 'milk' | 'mint' | 'rose' | 'navy'

withDefaults(defineProps<{
    color?: Color
    text: string
}>(), {
    color: 'milk'
})
</script>

<style lang="scss" scoped>
.az-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    pointer-events: none;

    &__text {
        font-size: 96px;
        font-weight: 700;
        line-height: 1em;
        text-align: center;
        @include themes(text-shadow, $art: 0 0 24px $color-milk-500, $dark: 0 0 24px $color-grey-500);
        animation: az-overlay-fade-in .25s ease forwards;

        &--milk {
            @include themes(color, $art: $color-milk-200, $dark: $color-sand-100);
            @include themes(text-shadow, $art: 0 0 24px $color-grey-300, $dark: 0 0 24px $color-grey-500);
        }

        &--mint {
            @include themes(color, $art: $color-mint-200, $dark: $extra-mint-300);
        }

        &--rose {
            @include themes(color, $art: $color-rose-100, $dark: $extra-rose-300);
        }

        &--navy {
            @include themes(color, $art: $color-navy-100, $dark: $extra-navy-300);
        }
    }

    @keyframes az-overlay-fade-in {
        0% { opacity: 0; }
        100% { opacity: 1; }
    }
}
</style>