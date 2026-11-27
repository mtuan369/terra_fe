<template>
  <!-- Nút đổi ngôn ngữ: chuyển sang đúng trang hiện tại ở ngôn ngữ khác -->
  <div class="flex items-center" :class="full ? 'gap-2' : 'gap-0.5'" role="group" :aria-label="t('nav.language')">
    <router-link
      v-for="l in LOCALES"
      :key="l.code"
      :to="target(l.code)"
      :hreflang="l.htmlLang"
      :lang="l.htmlLang"
      :aria-current="l.code === locale ? 'true' : undefined"
      :title="l.name"
      class="flex items-center justify-center font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-gold"
      :class="[
        full ? 'flex-1 gap-2 border px-3 py-2.5 text-sm' : compact ? 'h-8 min-w-[32px] rounded px-1.5 text-[11px]' : 'h-8 min-w-[34px] rounded px-2 text-xs',
        l.code === locale
          ? (full ? 'border-terra-red bg-terra-red text-white' : 'bg-terra-ink text-white')
          : (full ? 'border-terra-gold/50 text-terra-ink hover:border-terra-red' : 'text-terra-mid hover:bg-terra-gold-bg hover:text-terra-ink')
      ]"
      @click="choose(l.code)"
    >
      <span>{{ l.label }}</span>
      <span v-if="full" class="font-normal">{{ l.name }}</span>
    </router-link>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { LOCALES, locale, switchPath, t } from '@/i18n'
import { trackEvent } from '@/utils/tracking'

defineProps({
  compact: { type: Boolean, default: false },
  full: { type: Boolean, default: false }
})
const emit = defineEmits(['switched'])
const route = useRoute()

const target = (code) => switchPath(route.fullPath, code)
const choose = (code) => {
  if (code !== locale.value) trackEvent('Change_Language', { from: locale.value, to: code })
  emit('switched', code)
}
</script>
