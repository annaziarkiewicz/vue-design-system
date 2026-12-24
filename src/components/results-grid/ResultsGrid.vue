<template>
    <div class="az-results-grid">
        <slot />
    </div>
</template>

<style lang="scss" scoped>
.az-results-grid {
    width: 100%;
    flex: 1;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-content: start;
    gap: 36px 24px;

    @media (max-width: 767px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (max-width: 480px) {
        grid-template-columns: minmax(0, 1fr);
    }
}
</style>