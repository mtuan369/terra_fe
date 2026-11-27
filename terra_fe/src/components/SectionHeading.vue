<template>
  <div :class="align === 'center' ? 'text-center' : 'text-left'">
    <h2 class="font-serif text-3xl font-semibold tracking-tight leading-tight md:text-4xl" :class="tone === 'light' ? 'text-terra-gold-light' : 'text-terra-red'">
      <slot />
    </h2>
    <div class="mt-4 h-[3px] w-14 rounded-full bg-brand-strip" :class="align === 'center' ? 'mx-auto' : ''"></div>
    <p v-if="sub" class="mt-5 max-w-2xl leading-relaxed" :class="[align === 'center' ? 'mx-auto' : '', tone === 'light' ? 'text-terra-light' : 'text-terra-mid']">
      {{ sub }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  align: { type: String, default: 'center' },
  tone: { type: String, default: 'dark' }, // dark = nền sáng, light = nền tối
  sub: { type: String, default: '' }
})
</script>