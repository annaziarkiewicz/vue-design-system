<template>
    <component
        :is="componentTag"
        class="az-button"
        :class="[
            `az-button--${variant}`,
            `az-button--${size === 'lg' ? 'lg' : 'md'}`
        ]"
        v-bind="componentAttrs"
    >
        <slot />
    </component>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

type Variant = 'mint' | 'rose' | 'navy' | 'milk'
type Size = 'sm' | 'md' | 'lg'
type Target = '_blank' | '_self'

const props = withDefaults(
    defineProps<{
        disabled?: boolean
        href?: string
        size?: Size
        target?: Target
        variant?: Variant
    }>(),
    {
        disabled: false,
        size: 'md',
        target: '_self',
        variant: 'milk'
    }
)

const componentTag = computed(() => {
    if (props.disabled) return 'button'
    if (props.href) return 'a'

    return 'button'
})

const componentAttrs = computed(() => {
    if (props.disabled) {
        return {
            disabled: true,
            type: 'button'
        }
    }

    if (props.href) {
        return {
            href: props.href,
            target: props.target,
            rel: props.target === '_blank' ? 'noopener noreferrer' : undefined
        }
    }

    return {
        type: 'button'
    }
})
</script>

<style lang="scss" scoped>
@mixin button-variant($bg, $color, $hover-bg) {
    background: $bg;
    color: $color;

    &:hover {
        background: $hover-bg;
    }
}

.az-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-weight: 500;
    line-height: 1rem;
    text-align: center;
    text-transform: uppercase;
    transition: background-color .2s ease, color .2s ease;

    &--md {
        padding: 16px 24px;
        border-radius: 8px;
        font-size: 15px;
    }

    &--lg {
        padding: 20px 28px;
        border-radius: 12px;
        font-size: 18px;
    }

    &--milk {
        @include button-variant(
            $color-milk-200,
            $color-grey-200,
            $color-milk-100
        );

        @container style(--surface: milk-200) {
            @include button-variant(
                $color-milk-300,
                $color-sand-600,
                $color-milk-400
            );
        }

        @container style(--surface: grey-400) {
            @include button-variant(
                $color-grey-300,
                $color-sand-200,
                #626259
            );
        }
    }

    &--mint {
        @include button-variant(
            $color-mint-200,
            $color-milk-200,
            $color-mint-300
        );

        @container style(--theme: light) {
            @include button-variant(
                $extra-mint-400,
                $color-milk-100,
                $extra-mint-500
            );
        }

        @container style(--theme: dark) {
            @include button-variant(
                $extra-mint-300,
                $color-grey-500,
                $extra-mint-200
            );
        }
    }

    &--rose {
        @include button-variant(
            $color-rose-100,
            $color-milk-200,
            $color-rose-200
        );

        @container style(--theme: light) {
            @include button-variant(
                $extra-rose-400,
                $color-milk-100,
                $extra-rose-500
            );
        }

        @container style(--theme: dark) {
            @include button-variant(
                $extra-rose-300,
                $color-grey-500,
                $extra-rose-200
            );
        }
    }

    &--navy {
        @include button-variant(
            $color-navy-100,
            $color-milk-200,
            $color-navy-200
        );

        @container style(--theme: light) {
            @include button-variant(
                $extra-navy-400,
                $color-milk-100,
                $extra-navy-500
            );
        }

        @container style(--theme: dark) {
            @include button-variant(
                $extra-navy-300,
                $color-grey-500,
                $extra-navy-200
            );
        }
    }
}
</style>