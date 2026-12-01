<template>
  <div class="fixed bottom-6 right-5 z-40 hidden flex-col gap-3 md:flex">
    <a :href="`https://zalo.me/${company.zalo}`" target="_blank" rel="noopener" class="flex h-12 w-12 items-center justify-center rounded-full bg-[#0068ff] text-sm font-extrabold text-white shadow-lg ring-2 ring-white transition-transform hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-terra-gold" :aria-label="t('floating.zaloAria')" @click="track('zalo')">Zalo</a>
    <a :href="`tel:${company.hotline}`" class="flex h-12 w-12 items-center justify-center rounded-full bg-terra-red text-white shadow-lg ring-2 ring-white transition-transform hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-terra-gold" :aria-label="t('floating.callAria', { phone: company.hotlineText })" @click="track('call')">
      <BrandIcon name="phone" :size="22" />
    </a>
  </div>

  <div class="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-terra-gold/40 bg-terra-ink text-white shadow-[0_-4px_16px_rgba(0,0,0,0.25)] md:hidden" style="padding-bottom: env(safe-area-inset-bottom)">
    <a :href="`tel:${company.hotline}`" class="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold focus:outline-none focus-visible:bg-white/10" @click="track('call')">
      <BrandIcon name="phone" :size="20" /> {{ t('common.callNow') }}
    </a>
    <a :href="`https://zalo.me/${company.zalo}`" target="_blank" rel="noopener" class="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold focus:outline-none focus-visible:bg-white/10" @click="track('zalo')">
      <BrandIcon name="chat" :size="20" /> {{ t('common.chatZalo') }}
    </a>
    <button type="button" class="flex flex-col items-center gap-1 bg-terra-red py-2.5 text-xs font-bold focus:outline-none focus-visible:bg-terra-red-deep" @click="openFromBar">
      <BrandIcon name="check" :size="20" /> {{ t('common.consult') }}
    </button>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import BrandIcon from './BrandIcon.vue'
import { company } from '@/data/company'
import { useLeadModal } from '@/composables/useLeadModal'
import { trackEvent } from '@/utils/tracking'
import { splitPath, t } from '@/i18n'

const route = useRoute()
const { openLead } = useLeadModal()

const PROJECT_BY_PATH = {
  '/simona-heights': 'SimonaHeights',
  '/qterra': 'QTerra',
  '/the-sailing': 'TheSailing',
  '/the-ocean-resort': 'OceanResort',
  '/altara-residences': 'Altara',
  '/cyra-estero': 'CyraEstero'
}
// Đang ở trang dự án nào (kể cả /en/..., /zh/...) thì form tự chọn sẵn dự án đó
const projectFromRoute = () => PROJECT_BY_PATH[splitPath(route.path).base] || ''
const track = (channel) => trackEvent('Click_' + (channel === 'call' ? 'Hotline' : 'Zalo'), { location: 'floating_bar', page: route.path })
const openFromBar = () => openLead({ project: projectFromRoute(), source: 'mobile-bar' })
</script>
