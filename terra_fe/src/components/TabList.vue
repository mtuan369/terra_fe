<template>
  <!-- Mobile: 1 hàng cuộn ngang (tránh 8 tab chiếm 4 dòng). Từ md trở lên: xuống dòng, căn giữa -->
  <div class="-mx-4 flex w-[calc(100%+2rem)] shrink-0 snap-x gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:w-auto md:flex-wrap md:justify-center md:gap-3 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden" role="tablist" :aria-label="label || $t('media.chooseContent')">
    <button
      v-for="t in tabs"
      :key="t.key"
      type="button"
      role="tab"
      :aria-selected="modelValue === t.key"
      class="shrink-0 snap-start whitespace-nowrap px-4 py-2.5 text-sm font-semibold md:px-5 md:py-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-gold focus-visible:ring-offset-2 md:text-base"
      :class="
        modelValue === t.key
          ? 'bg-terra-red text-white'
          : dark
            ? 'border border-terra-gold/50 text-terra-light hover:border-terra-gold hover:text-white'
            : 'border border-terra-gold/60 bg-white text-terra-ink hover:border-terra-red'
      "
      @click="$emit('update:modelValue', t.key)"
    >
      {{ t.label }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  tabs: { type: Array, required: true },
  modelValue: { type: String, required: true },
  label: { type: String, default: '' },
  dark: { type: Boolean, default: false }
})
defineEmits(['update:modelValue'])
</script>
