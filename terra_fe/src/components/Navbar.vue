<template>
  <header class="fixed inset-x-0 top-0 z-[60] transition-all duration-500"
          :class="isScrolled ? 'bg-terra-paper/95 backdrop-blur-md shadow-md py-1 border-b border-terra-gold/30' : 'bg-terra-paper/90 backdrop-blur-sm py-3 border-b border-terra-gold/20'">
    <nav class="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">

      <!-- Logo -->
      <router-link :to="lp('/')" class="relative z-[70] shrink-0 focus:outline-none" :aria-label="t('nav.homeAria')" @click="isOpen = false">
        <img :src="logo" alt="Terra Viet Land" class="w-auto transition-all duration-500"
             :class="isScrolled ? 'h-10 md:h-12' : 'h-12 md:h-14'" />
      </router-link>

      <!-- Menu Desktop -->
      <div class="hidden items-center gap-4 lg:flex xl:gap-6">
        <div class="flex items-center gap-4 xl:gap-6">
          <router-link v-for="l in links" :key="l.to" :to="lp(l.to)"
            class="group relative whitespace-nowrap py-2 font-serif text-[13px] font-bold uppercase tracking-wider text-terra-ink transition-colors hover:text-terra-red xl:text-[14px]"
            :class="{ '!text-terra-red': isActive(l.to) }">
            {{ t(l.key) }}
            <span class="absolute bottom-0 left-0 h-[2px] w-full origin-right scale-x-0 bg-terra-gold transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100"
                  :class="{ '!scale-x-100 !origin-left': isActive(l.to) }"></span>
          </router-link>
          <!-- Dự án trọng điểm: Cyra Estero -->
          <router-link :to="lp('/cyra-estero')"
            class="relative whitespace-nowrap rounded-full border border-terra-red px-3 py-1.5 font-serif text-[13px] font-bold uppercase tracking-wider text-terra-red transition-colors hover:bg-terra-red hover:text-white xl:text-[14px]"
            :class="{ '!bg-terra-red !text-white': basePath === '/cyra-estero' }">
            <span class="absolute -right-1 -top-1 flex h-2.5 w-2.5"><span class="absolute h-full w-full animate-ping rounded-full bg-terra-red opacity-60"></span><span class="relative h-2.5 w-2.5 rounded-full bg-terra-red"></span></span>
            Cyra Estero
          </router-link>
        </div>
        <div class="hidden h-6 w-px bg-terra-gold/40 xl:block"></div>
        <a :href="`tel:${company.hotline}`" @click="trackEvent('Click_Hotline', { location: 'navbar' })" class="hidden items-center gap-2 whitespace-nowrap font-bold tracking-wider text-terra-ink transition-colors hover:text-terra-red 2xl:flex">
          <BrandIcon name="phone" :size="18" class="text-terra-gold" />
          {{ company.hotlineText }}
        </a>
        <LangSwitch />
        <button type="button" class="whitespace-nowrap bg-terra-red px-5 py-2.5 text-sm font-bold uppercase tracking-widest text-white transition-all hover:bg-terra-red-deep focus:outline-none" @click="consult">
          {{ t('common.consult') }}
        </button>
      </div>

      <!-- Điện thoại: nút ngôn ngữ luôn hiện + nút menu -->
      <div class="relative z-[70] flex items-center gap-1 lg:hidden">
        <LangSwitch compact />
        <button type="button" class="p-2 text-terra-ink focus:outline-none"
                :aria-expanded="isOpen" aria-controls="mobile-menu" :aria-label="isOpen ? t('nav.closeMenu') : t('nav.openMenu')" @click="isOpen = !isOpen">
          <BrandIcon :name="isOpen ? 'close' : 'menu'" :size="32" class="transition-transform duration-300" :class="isOpen ? 'rotate-90 text-terra-red' : ''" />
        </button>
      </div>
    </nav>
  </header>

  <!-- Menu điện thoại toàn màn hình (đưa ra ngoài <header> để không bị cắt bởi backdrop-blur) -->
  <Teleport to="body">
    <transition name="fade">
      <div v-if="isOpen" id="mobile-menu" class="fixed inset-0 z-[55] flex h-[100dvh] flex-col overflow-y-auto bg-white px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-24 lg:hidden">
        <router-link v-for="l in links" :key="l.to" :to="lp(l.to)"
          class="border-b border-gray-100 py-4 font-serif text-2xl font-bold transition-colors active:text-terra-red"
          :class="isActive(l.to) ? 'text-terra-red' : 'text-terra-ink'"
          @click="isOpen = false">
          {{ t(l.key) }}
        </router-link>

        <!-- Dự án trọng điểm -->
        <router-link :to="lp('/cyra-estero')" class="mt-5 flex items-center justify-between rounded-sm bg-terra-red px-4 py-3 font-serif text-lg font-bold text-white" @click="isOpen = false">
          <span>★ Cyra Estero</span><span class="text-xs font-semibold uppercase tracking-wider text-terra-gold-light">{{ pick({ vi: 'Dự án trọng điểm', en: 'Spotlight', zh: '重点项目' }) }}</span>
        </router-link>

        <!-- Lối tắt vào thẳng từng dự án -->
        <p class="mt-6 text-xs font-bold uppercase tracking-widest text-terra-gold-dark">{{ t('nav.distributing') }}</p>
        <div class="mt-2 grid grid-cols-1 gap-1">
          <router-link v-for="p in projectLinks" :key="p.to" :to="lp(p.to)"
            class="flex items-center gap-2 py-2 text-base font-semibold transition-colors"
            :class="basePath === p.to ? 'text-terra-red' : 'text-terra-dark'"
            @click="isOpen = false">
            <span class="text-[10px] text-terra-gold">♦</span> {{ p.label }}
          </router-link>
        </div>

        <p class="mt-6 text-xs font-bold uppercase tracking-widest text-terra-gold-dark">{{ t('nav.language') }}</p>
        <LangSwitch full class="mt-2" @switched="isOpen = false" />

        <div class="mt-auto space-y-3 pt-8">
          <a :href="`tel:${company.hotline}`" class="flex w-full items-center justify-center gap-2 border border-terra-gold px-6 py-3 font-bold text-terra-ink" @click="trackEvent('Click_Hotline', { location: 'mobile_menu' })">
            <BrandIcon name="phone" :size="18" class="text-terra-red" /> {{ company.hotlineText }}
          </a>
          <button type="button" class="w-full bg-terra-red px-6 py-4 text-lg font-bold uppercase tracking-widest text-white shadow-xl transition-transform active:scale-95" @click="consult">
            {{ t('common.consultNow') }}
          </button>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import logo from '../assets/LOGO.png'
import BrandIcon from './BrandIcon.vue'
import LangSwitch from './LangSwitch.vue'
import { company } from '@/data/company'
import { useLeadModal } from '@/composables/useLeadModal'
import { trackEvent } from '@/utils/tracking'
import { lp, splitPath, t, pick } from '@/i18n'

const route = useRoute()
const { openLead } = useLeadModal()
const isOpen = ref(false)
const isScrolled = ref(false)

const links = [
  { to: '/', key: 'nav.home' },
  { to: '/du-an', key: 'nav.projects' },
  { to: '/tin-tuc', key: 'nav.news' },
  { to: '/ve-chung-toi', key: 'nav.about' },
  { to: '/lien-he', key: 'nav.contact' }
]

// Lối tắt các dự án trong menu điện thoại (tên riêng, không dịch)
const projectLinks = [
  { to: '/cyra-estero', label: 'Cyra Estero', code: 'CyraEstero' },
  { to: '/simona-heights', label: 'Simona Heights', code: 'SimonaHeights' },
  { to: '/qterra', label: "Q'Terra", code: 'QTerra' },
  { to: '/the-sailing', label: 'The Sailing', code: 'TheSailing' },
  { to: '/the-ocean-resort', label: 'The Ocean Resort', code: 'OceanResort' },
  { to: '/altara-residences', label: 'Altara Residences', code: 'Altara' }
]

// Đường dẫn hiện tại quy về tiếng Việt để so sánh (VD /en/projects -> /du-an)
const basePath = computed(() => splitPath(route.path).base)

// "Dự án" sáng lên cả khi đang xem trang chi tiết một dự án
const isActive = (to) => {
  const p = basePath.value
  if (to === '/') return p === '/'
  if (to === '/du-an') return p.startsWith('/du-an') || projectLinks.some((x) => x.to === p)
  return p.startsWith(to)
}

const handleScroll = () => { isScrolled.value = window.scrollY > 20 }
const onKey = (e) => { if (e.key === 'Escape') isOpen.value = false }
onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})

watch(() => route.fullPath, () => { isOpen.value = false })
watch(isOpen, (val) => {
  document.body.style.overflow = val ? 'hidden' : ''
})

const consult = () => {
  isOpen.value = false
  const current = projectLinks.find((x) => x.to === basePath.value)
  openLead({ project: current?.code || '', source: 'navbar' })
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
