<template>
  <div class="divide-y divide-terra-gold/30 border-y border-terra-gold/30">
    <details v-for="item in items" :key="item.q" class="group py-1">
      <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-serif text-lg font-bold text-terra-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-red [&::-webkit-details-marker]:hidden">
        {{ item.q }}
        <BrandIcon name="plus" :size="20" class="shrink-0 text-terra-gold transition-transform duration-200 group-open:rotate-45" />
      </summary>
      <p class="pb-5 pr-8 leading-relaxed text-terra-dark">{{ item.a }}</p>
    </details>
  </div>
</template>

<script setup>
import BrandIcon from './BrandIcon.vue'
defineProps({ items: { type: Array, required: true } })
</script>
