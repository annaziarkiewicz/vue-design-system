<template>
    <div
        v-if="valid"
        class="az-screen-showcase"
        :class="[
            `az-screen-showcase--${variant}`,
            { 'az-screen-showcase--animated': animatedBackground ?? variant === '3x2' }
        ]"
    >
        <a
            v-for="item in items"
            :key="item.name"
            class="az-screen-showcase__tile"
            :aria-label="item.ariaLabel"
            :href="item.href"
            @click="selectItem($event, item)"
        >
            <img class="az-screen-showcase__image" alt="" :src="item.image">
            <span class="az-screen-showcase__name">{{ item.name }}</span>
        </a>
    </div>
</template>

<script lang="ts">
export type ShowcaseItem = {
    ariaLabel?: string
    href: string
    image: string
    name: string
}

export type ShowcaseVariant = '3x2' | '4x3' | '6x2'

type SixItems = readonly [ShowcaseItem, ShowcaseItem, ShowcaseItem, ShowcaseItem, ShowcaseItem, ShowcaseItem]

export type ShowcaseItems<Variant extends ShowcaseVariant> = Variant extends '3x2'
    ? SixItems
    : readonly [...SixItems, ...SixItems]
</script>

<script lang="ts" setup generic="Variant extends ShowcaseVariant">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
    animatedBackground?: boolean
    items: ShowcaseItems<NoInfer<Variant>>
    variant: Variant
}>(), {
    animatedBackground: undefined
})

const emit = defineEmits<{
    (event: 'select', item: ShowcaseItem, eventObject: MouseEvent): void
}>()

const valid = computed(() => {
    const count = { '3x2': 6, '4x3': 12, '6x2': 12 }[props.variant]

    return Array.isArray(props.items) && props.items.length === count
})

const selectItem = (event: MouseEvent, item: ShowcaseItem) => {
    if (event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return

    emit('select', item, event)
}
</script>

<style lang="scss" scoped>
.az-screen-showcase {
    z-index: 0;
    margin-block-end: -2px;
    display: grid;
    gap: 36px 24px;

    @media (min-width: 768px) {
        grid-template-rows: repeat(2, minmax(0, 1fr));
    }

    &--3x2 {
        grid-template-columns: repeat(3, minmax(0, 1fr));

        @media (max-width: 767px) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        @media (max-width: 480px) {
            grid-template-columns: minmax(0, 1fr);
        }
    }

    &--4x3 {
        grid-template-columns: repeat(4, minmax(0, 1fr));

        @media (min-width: 768px) {
            grid-template-rows: repeat(3, minmax(0, 1fr));
        }

        @media (max-width: 767px) {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }
    }

    &--6x2 {
        grid-template-columns: repeat(6, minmax(0, 1fr));

        @media (max-width: 767px) {
            grid-template-columns: repeat(4, minmax(0, 1fr));
        }
    }

    &--4x3,
    &--6x2 {
        @media (max-width: 480px) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    &--4x3 &__image {
        max-height: 108px;
    }

    &--3x2 &__image {
        padding-block-end: 24px;
    }

    &__tile {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 24px;
        cursor: pointer;
        text-align: center;

        &:focus-visible {
            @include themes(--focus-ring-color, $art: $color-grey-300, $dark: $color-sand-100);
            @include focus-ring(var(--focus-ring-color), true);
        }

        .az-screen-showcase--animated &:before {
            content: '';
            position: absolute;
            top: 30px;
            width: 68%;
            height: 120px;
            @include themes(background, $art: $color-milk-200, $dark: $color-grey-300);
            transition: .5s;

            @media (prefers-reduced-motion: reduce) {
                transition: none;
            }
        }

        &:hover {
            &:before {
                @media (prefers-reduced-motion: no-preference) {
                    top: 80px;
                    width: 10%;
                    height: 20px;
                }
            }

            .az-screen-showcase__name {
                @include themes(color, $art: $color-grey-300, $dark: $extra-mint-100);

                @container style(--theme: art) {
                    text-shadow: 1px 1px $color-milk-400;
                }
            }
        }
    }

    &__image {
        z-index: 1;
        max-height: 200px;
        min-height: 0;
        object-fit: contain;
    }

    &__name {
        max-width: 100%;
        font-size: 15px;
        line-height: 1.25em;
        @include themes(color, $art: $color-milk-200, $dark: $color-sand-100);
        text-transform: uppercase;
        overflow-wrap: anywhere;
    }
}
</style>