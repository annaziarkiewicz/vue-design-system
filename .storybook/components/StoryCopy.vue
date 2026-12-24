<template>
    <div class="ds-copy">
        <button
            type="button"
            class="ds-copy__button"
            :aria-label="copyLabel"
            @click="copyToClipboard(value)"
        >
            <slot />
        </button>
        <span class="ds-copy__status" role="status" aria-atomic="true">{{ message }}</span>
        <Tooltip v-if="message" class="ds-copy__feedback" :text="message" aria-hidden="true" />
    </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

import { useClipboard } from '../composables/useClipboard'

import Tooltip from '@/components/tooltip/Tooltip.vue'

const props = defineProps<{
    value: string
}>()

const { copyToClipboard, status } = useClipboard()

const copyLabel = computed(() => `Copy ${props.value}`)
const message = computed(() => {
    if (status.value === 'idle') return ''

    return status.value === 'copied' ? 'Copied!' : 'Copy failed'
})
</script>