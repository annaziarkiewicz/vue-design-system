<template>
    <section class="ds-colors">
        <h2 class="ds-colors__heading" :data-group="group">{{ heading }}</h2>
        <ul class="ds-colors__list">
            <li
                v-for="color in colors"
                :key="color.name || color.value"
                class="ds-colors__color"
                :class="{ 'ds-colors__color--mini': mini }"
            >
                <StoryCopy
                    class="ds-colors__color-preview"
                    :class="'ds-colors__color-preview--' + (color.name || color.value).slice(1)"
                    :value="color.name || color.value"
                />
                <StoryCopy v-if="color.name" class="ds-colors__color-name" :value="color.name">
                    {{ color.name }}
                </StoryCopy>
                <StoryCopy class="ds-colors__color-hex" :value="color.value">
                    {{ color.value }}
                </StoryCopy>
            </li>
        </ul>
    </section>
</template>

<script lang="ts" setup>
import StoryCopy from './StoryCopy.vue'

defineProps<{
    colors: { name?: string, value: string }[]
    group?: string
    heading: string
    mini?: boolean
}>()
</script>