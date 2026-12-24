<template>
    <div
        aria-label="Loading"
        class="az-loader-dots"
        role="status"
    >
        <span class="az-loader-dots__dot az-loader-dots__dot--mint" />
        <span class="az-loader-dots__dot az-loader-dots__dot--navy" />
        <span class="az-loader-dots__dot az-loader-dots__dot--rose" />
    </div>
</template>

<style lang="scss" scoped>
.az-loader-dots {
    @include themes(--dot-inactive, $art: $color-sand-300, $dark: $color-grey-600);

    display: flex;
    align-items: center;
    gap: 8px;

    &__dot {
        width: 16px;
        height: 16px;
        background: var(--dot-inactive);
        border-radius: 50%;
        animation-duration: 1.8s;
        animation-iteration-count: infinite;
        animation-timing-function: linear;

        &--mint {
            @include themes(--dot-active, $art: $color-mint-200, $dark: $extra-mint-300);
            animation-name: dotMint;
        }

        &--navy {
            @include themes(--dot-active, $art: $color-navy-100, $dark: $extra-navy-300);
            animation-name: dotNavy;
        }

        &--rose {
            @include themes(--dot-active, $art: $color-rose-100, $dark: $extra-rose-300);
            animation-name: dotRose;
        }
    }
}

@keyframes dotMint {
    0% {
        background: var(--dot-active);
    }

    33% {
        background: var(--dot-active);
    }

    34% {
        background: var(--dot-inactive);
    }

    100% {
        background: var(--dot-inactive);
    }
}

@keyframes dotNavy {
    0% {
        background: var(--dot-inactive);
    }

    33% {
        background: var(--dot-inactive);
    }

    34% {
        background: var(--dot-active);
    }

    66% {
        background: var(--dot-active);
    }

    67% {
        background: var(--dot-inactive);
    }

    100% {
        background: var(--dot-inactive);
    }
}

@keyframes dotRose {
    0% {
        background: var(--dot-inactive);
    }

    66% {
        background: var(--dot-inactive);
    }

    67% {
        background: var(--dot-active);
    }

    100% {
        background: var(--dot-active);
    }
}
</style>