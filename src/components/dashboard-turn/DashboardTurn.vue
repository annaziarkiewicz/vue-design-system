<template>
    <div
        class="az-turn"
        :class="'az-turn--' + currentTurn"
    >
        <div class="az-turn__indicator"></div>
        {{ currentTurn === "player" ? "Your turn" : "AI's turn" }}
    </div>
</template>

<script lang="ts" setup>
type Owner = 'player' | 'ai'

defineProps<{
    currentTurn: Owner
}>()
</script>

<style lang="scss" scoped>
.az-turn {
    height: 36px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;

    &__indicator {
        width: 12px;
        height: 12px;
        border-radius: 50%;
    }

    &--player {
        .az-turn__indicator {
            @include themes(background, $art: $color-mint-200, $dark: $extra-mint-300);
        }
    }

    &--ai {
        .az-turn__indicator {
            @include themes(background, $art: $color-rose-100, $dark: $extra-rose-300);
        }
    }
}
</style>