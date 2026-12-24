<template>
    <section class="az-screen-container" :class="`az-screen-container--${variant}`">
        <div v-if="subtitle" class="az-screen-container__heading az-screen-container__heading--with-subtitle">
            <h2>{{ heading }}</h2>
            <div class="az-screen-container__subtitle">{{ subtitle }}</div>
        </div>
        <h2 v-else class="az-screen-container__heading">{{ heading }}</h2>

        <button
            class="az-screen-container__close"
            type="button"
            :aria-label="closeLabel"
            @click="emit('close')"
        >
            ✕
        </button>

        <div v-if="description" class="az-screen-container__description">
            {{ description }}
        </div>

        <slot />

        <template v-if="settingsActions">
            <div v-if="settingsWarning" class="az-screen-container__warning">
                <div class="az-screen-container__warning-text" role="alert">
                    Changing these settings will restart your current game.
                </div>

                <div class="az-screen-container__warning-actions">
                    <button
                        class="az-screen-container__button az-screen-container__button--rose"
                        type="button"
                        @click="cancelSettings"
                    >
                        Cancel
                    </button>

                    <button
                        class="az-screen-container__button az-screen-container__button--mint"
                        type="button"
                        @click="emit('continue', $event)"
                    >
                        Continue
                    </button>
                </div>
            </div>

            <button
                v-else
                class="az-screen-container__button az-screen-container__button--mint"
                type="button"
                @click="saveSettings"
            >
                Save settings
            </button>
        </template>
    </section>
</template>

<script lang="ts" setup>
import { nextTick } from 'vue'

defineProps<{
    closeLabel: string
    description?: string
    heading: string
    settingsActions?: boolean
    settingsWarning?: boolean
    subtitle?: string
    variant: 'mint' | 'rose' | 'navy'
}>()

const emit = defineEmits<{
    (event: 'cancel', click: MouseEvent): void
    (event: 'close'): void
    (event: 'continue', click: MouseEvent): void
    (event: 'save-settings', click: MouseEvent): void
}>()

const focusSettingsButton = (event: MouseEvent, selector: string) => {
    if (event.detail !== 0 || !(event.currentTarget instanceof HTMLElement)) return

    const screen = event.currentTarget.closest('.az-screen-container')

    void nextTick(() => screen?.querySelector<HTMLButtonElement>(selector)?.focus())
}

const cancelSettings = (event: MouseEvent) => {
    emit('cancel', event)
    focusSettingsButton(event, ':scope > .az-screen-container__button--mint')
}

const saveSettings = (event: MouseEvent) => {
    emit('save-settings', event)
    focusSettingsButton(event, '.az-screen-container__warning-actions .az-screen-container__button--rose')
}
</script>

<style lang="scss" scoped>
.az-screen-container {
    position: absolute;
    inset: 0;
    overflow-y: scroll;
    width: 100%;
    height: 100%;
    padding: 36px 48px;
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: center;
    gap: 36px;
    background: $color-milk-200;
    color: $color-grey-300;

    &__heading {
        font-size: 48px;
        font-weight: 700;
        line-height: 1em;
        text-transform: uppercase;

        &--with-subtitle {
            display: flex;
            flex-direction: column;
            align-items: center;
        }
    }

    &__subtitle {
        font-size: 12px;
        font-weight: 500;
        line-height: 1.5em;
        color: $color-milk-500;
        text-align: center;
    }

    &__close {
        position: absolute;
        top: 36px;
        right: 36px;
        width: 44px;
        height: 44px;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 22px;
        font-size: 20px;
        color: $color-milk-200;
        transition: .25s;

        &:focus-visible {
            @include focus-ring($color-grey-300, 22px);
        }
    }

    &__description {
        width: 100%;
        font-size: 20px;
        line-height: 1.5em;
    }

    &__warning {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 24px;

        &-text {
            font-size: 15px;
            line-height: 1.5em;
            text-align: center;
        }

        &-actions {
            width: 100%;
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 24px;
        }
    }

    &__button {
        width: 320px;
        max-width: 100%;
        padding: 20px 28px;
        flex-shrink: 0;
        border-radius: 12px;
        font-size: 18px;
        font-weight: 500;
        line-height: 1em;
        color: $color-milk-100;
        text-transform: uppercase;
        transition: .25s;

        &:focus-visible {
            @include focus-ring($color-grey-300, 12px);
        }

        &--mint {
            background: $color-mint-200;

            &:hover {
                background: $color-mint-300;
            }
        }

        &--rose {
            background: $color-rose-100;

            &:hover {
                background: $color-rose-200;
            }
        }
    }

    &--mint {
        .az-screen-container {
            &__heading {
                color: $color-mint-200;
            }

            &__close {
                background: $color-mint-200;

                &:hover {
                    background: $color-mint-300;
                }
            }
        }
    }

    &--rose {
        .az-screen-container {
            &__heading {
                color: $color-rose-100;
            }

            &__close {
                background: $color-rose-100;

                &:hover {
                    background: $color-rose-200;
                }
            }
        }
    }

    &--navy {
        .az-screen-container {
            &__heading {
                color: $color-navy-100;
            }

            &__close {
                background: $color-navy-100;

                &:hover {
                    background: $color-navy-200;
                }
            }
        }
    }
}
</style>