<template>
  <span class="inline-flex items-baseline font-brand font-extrabold leading-none tracking-wide" :class="[sizeClass, tone === 'light' ? 'text-white' : 'text-terra-ink']" aria-label="Terra Viet Land">
    <span aria-hidden="true">TE<span :class="tone === 'light' ? 'text-terra-red-blush' : 'text-terra-red'">RR</span>A</span>
    <span class="ml-[0.4em]" aria-hidden="true">VIET LAND</span>
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  size: { type: String, default: 'md' }, // sm | md | lg | xl
  tone: { type: String, default: 'dark' } // dark | light
})

const sizeClass = computed(
  () => ({ sm: 'text-base', md: 'text-xl md:text-2xl', lg: 'text-3xl md:text-5xl', xl: 'text-4xl md:text-7xl' })[props.size]
)
</script>
