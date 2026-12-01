<template>
  <!-- Bản đầy đủ (menu điện thoại): 3 nút cờ xếp ngang -->
  <div v-if="full" class="grid grid-cols-3 gap-2" role="group" :aria-label="t('nav.language')">
    <router-link
      v-for="l in LOCALES"
      :key="l.code"
      :to="target(l.code)"
      :hreflang="l.htmlLang"
      :lang="l.htmlLang"
      :aria-current="l.code === locale ? 'true' : undefined"
      class="flex flex-col items-center justify-center gap-1.5 rounded-lg border px-2 py-3 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-gold"
      :class="l.code === locale ? 'border-terra-red bg-terra-red/5 font-bold text-terra-red' : 'border-terra-gold/40 text-terra-ink hover:border-terra-red'"
      @click="choose(l.code)"
    >
      <Flag :code="l.code" class="h-5 w-7" />
      <span>{{ l.name }}</span>
    </router-link>
  </div>

  <!-- Bản gọn (thanh menu): nút cờ + menu thả xuống -->
  <div v-else ref="root" class="relative" @keydown.esc="close">
    <button
      type="button"
      class="flex items-center gap-1.5 rounded-full border border-terra-gold/40 bg-white/90 font-bold text-terra-ink shadow-sm transition-colors hover:border-terra-red focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-gold"
      :class="compact ? 'h-8 px-2 text-[11px]' : 'h-9 px-3 text-xs'"
      :aria-label="`${t('nav.language')}: ${current.name}`"
      aria-haspopup="menu"
      :aria-expanded="open ? 'true' : 'false'"
      @click="open = !open"
    >
      <Flag :code="current.code" class="h-3.5 w-5" />
      <span>{{ current.label }}</span>
      <svg class="h-3 w-3 transition-transform" :class="open ? 'rotate-180' : ''" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" /></svg>
    </button>

    <Transition name="lang-pop">
      <ul
        v-if="open"
        class="absolute right-0 z-50 mt-2 w-52 overflow-hidden rounded-2xl border border-gray-100 bg-white p-1.5 shadow-xl"
        role="menu"
      >
        <li v-for="l in LOCALES" :key="l.code" role="none">
          <router-link
            :to="target(l.code)"
            :hreflang="l.htmlLang"
            :lang="l.htmlLang"
            role="menuitem"
            :aria-current="l.code === locale ? 'true' : undefined"
            class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors focus:outline-none focus-visible:bg-terra-gold-bg"
            :class="l.code === locale ? 'bg-terra-gold-bg font-bold text-terra-red' : 'text-terra-ink hover:bg-gray-50'"
            @click="choose(l.code)"
          >
            <Flag :code="l.code" class="h-4 w-6" />
            <span class="flex-1">{{ l.name }}</span>
            <svg v-if="l.code === locale" class="h-4 w-4 text-terra-red" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0l-3.5-3.5a1 1 0 111.4-1.4l2.8 2.79 6.8-6.8a1 1 0 011.4 0z" clip-rule="evenodd" /></svg>
          </router-link>
        </li>
      </ul>
    </Transition>
  </div>
</template>

<script setup>
import { computed, h, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { LOCALES, locale, switchPath, t } from '@/i18n'
import { trackEvent } from '@/utils/tracking'

defineProps({
  compact: { type: Boolean, default: false },
  full: { type: Boolean, default: false }
})
const emit = defineEmits(['switched'])
const route = useRoute()
const open = ref(false)
const root = ref(null)

const current = computed(() => LOCALES.find((l) => l.code === locale.value) || LOCALES[0])
const target = (code) => switchPath(route.fullPath, code)
const close = () => { open.value = false }
const choose = (code) => {
  if (code !== locale.value) trackEvent('Change_Language', { from: locale.value, to: code })
  close()
  emit('switched', code)
}
const onDocClick = (e) => { if (root.value && !root.value.contains(e.target)) close() }
onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))

/** Cờ vẽ bằng SVG (emoji cờ không hiển thị trên Windows) */
const FLAGS = {
  vi: '<rect width="30" height="20" fill="#DA251D"/><polygon fill="#FFFF00" points="15,4 16.76,9.43 22.47,9.43 17.85,12.79 19.62,18.22 15,14.86 10.38,18.22 12.15,12.79 7.53,9.43 13.24,9.43"/>',
  en: '<clipPath id="ls-uk"><rect width="30" height="20"/></clipPath><g clip-path="url(#ls-uk)"><rect width="30" height="20" fill="#012169"/><path d="M0,0 30,20M30,0 0,20" stroke="#fff" stroke-width="4"/><path d="M0,0 30,20M30,0 0,20" stroke="#C8102E" stroke-width="1.6"/><path d="M15,0V20M0,10H30" stroke="#fff" stroke-width="6"/><path d="M15,0V20M0,10H30" stroke="#C8102E" stroke-width="3.6"/></g>',
  zh: '<rect width="30" height="20" fill="#DE2910"/><g fill="#FFDE00"><polygon points="5,2 5.94,4.9 9,4.9 6.53,6.69 7.47,9.59 5,7.8 2.53,9.59 3.47,6.69 1,4.9 4.06,4.9"/><circle cx="10" cy="2" r="0.9"/><circle cx="12" cy="4" r="0.9"/><circle cx="12" cy="7" r="0.9"/><circle cx="10" cy="9" r="0.9"/></g>'
}
const Flag = (props) =>
  h('svg', {
    viewBox: '0 0 30 20',
    'aria-hidden': 'true',
    class: 'shrink-0 overflow-hidden rounded-[3px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]',
    innerHTML: FLAGS[props.code] || ''
  })
Flag.props = ['code']
</script>

<style scoped>
.lang-pop-enter-active, .lang-pop-leave-active { transition: opacity 0.15s ease, transform 0.15s ease; }
.lang-pop-enter-from, .lang-pop-leave-to { opacity: 0; transform: translateY(-4px); }
</style>
