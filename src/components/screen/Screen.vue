<template>
    <section
        class="az-screen"
        :aria-labelledby="gameNameId"
    >
        <div class="az-screen__content">
            <h1 :id="gameNameId" class="az-screen__heading">
                {{ gameName }}
            </h1>

            <div v-if="visibleButtonCount > 0" class="az-screen__actions">
                <Button
                    v-if="buttonPlayGame"
                    class="az-screen__button"
                    size="lg"
                    variant="mint"
                    @click="emit('play-game', $event)"
                >
                    Play game
                </Button>

                <Button
                    v-if="buttonBackToGame"
                    class="az-screen__button"
                    size="lg"
                    variant="mint"
                    @click="emit('back-to-game', $event)"
                >
                    Back to game
                </Button>

                <Button
                    v-if="buttonHighScores"
                    class="az-screen__button"
                    size="lg"
                    variant="rose"
                    @click="emit('show-high-scores')"
                >
                    High scores
                </Button>

                <Button
                    v-if="buttonHowToPlay"
                    class="az-screen__button"
                    size="lg"
                    variant="navy"
                    @click="emit('show-how-to-play')"
                >
                    How to play
                </Button>

                <Button
                    v-if="buttonSettings"
                    class="az-screen__button"
                    size="lg"
                    variant="milk"
                    @click="emit('show-settings')"
                >
                    Settings
                </Button>
            </div>
        </div>

        <slot name="illustrations" />

        <slot />
    </section>
</template>

<script lang="ts" setup>
import { computed, useId } from 'vue'

import Button from '@/components/button/Button.vue'

const props = defineProps({
    buttonBackToGame: Boolean,
    buttonHighScores: Boolean,
    buttonHowToPlay: Boolean,
    buttonPlayGame: Boolean,
    buttonSettings: Boolean,
    gameName: {
        type: String,
        required: true,
        validator: (value: unknown): boolean => {
            return typeof value === 'string' && value.trim().length > 0
        }
    }
})

const emit = defineEmits<{
    (event: 'back-to-game', click: MouseEvent): void
    (event: 'play-game', click: MouseEvent): void
    (event: 'show-high-scores'): void
    (event: 'show-how-to-play'): void
    (event: 'show-settings'): void
}>()

const gameNameId = useId()

const visibleButtonCount = computed(() => {
    return [
        props.buttonBackToGame,
        props.buttonHighScores,
        props.buttonHowToPlay,
        props.buttonPlayGame,
        props.buttonSettings
    ].filter(Boolean).length
})
</script>

<style lang="scss" scoped>
.az-screen {
    position: absolute;
    inset: 0;
    z-index: 3;
    width: 100%;
    height: 100%;
    padding-block-start: 36px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    --surface: milk-200;
    @include themes(background, $art: rgba($color-milk-200, .85), $dark: rgba(#3B3B36, .85));

    @container style(--theme: dark) {
        --surface: grey-400;
    }

    &__content {
        position: relative;
        width: 100%;
        padding-inline: 48px;
        flex-grow: 1;
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: minmax(0, 1fr) auto minmax(0, 1fr);
        justify-items: center;
    }

    &__heading {
        max-width: 100%;
        margin-block-end: 48px;
        grid-row: 1;
        align-self: end;
        font-size: 64px;
        font-weight: 700;
        line-height: 1em;
        @include themes(color, $art: $color-sand-600, $light: $color-grey-200, $dark: $color-sand-200);
        text-align: center;
        text-transform: uppercase;
        overflow-wrap: anywhere;
    }

    &__actions {
        width: 100%;
        display: flex;
        flex-direction: column;
        grid-row: 2;
        align-items: center;
        gap: 12px;
    }

    &__actions &__button {
        width: 320px;
        line-height: 1em;
        transition: .25s;

        &:focus-visible {
            @include themes(--focus-ring-color, $art: $color-grey-300, $dark: $color-sand-100);
            @include focus-ring(var(--focus-ring-color), 12px);
        }
    }
}

:global(.az-game:not(:has(> .az-dashboard)) > .az-screen) {
    padding-block-start: 0;
}
</style>