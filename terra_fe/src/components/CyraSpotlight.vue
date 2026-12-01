<template>
  <!-- DỰ ÁN TRỌNG ĐIỂM: Cyra Estero (Terra Việt Land đang tập trung phân phối) -->
  <section class="relative overflow-hidden bg-terra-ink text-white" aria-labelledby="cyra-spot-title">
    <picture>
      <source media="(max-width: 767px)" :srcset="cyra.hero.mobile" />
      <img :src="cyra.hero.desktop" :alt="cyra.name" loading="lazy" class="absolute inset-0 h-full w-full object-cover opacity-60" />
    </picture>
    <div class="absolute inset-0 bg-gradient-to-r from-terra-ink via-terra-ink/80 to-terra-ink/10"></div>

    <div class="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr,0.9fr] lg:px-8">
      <div data-aos="fade-right">
        <p class="inline-flex items-center gap-2 rounded-full bg-terra-red px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em]">
          <span class="h-2 w-2 animate-pulse rounded-full bg-terra-gold-light"></span>{{ L.kicker }}
        </p>
        <h2 id="cyra-spot-title" class="mt-5 font-serif text-4xl font-black leading-tight md:text-6xl">
          Cyra <span class="text-gold-foil">Estero</span>
        </h2>
        <p class="mt-3 font-serif text-lg italic text-terra-gold-light md:text-2xl">{{ cyra.tagline }}</p>
        <p class="mt-5 max-w-xl text-sm leading-relaxed text-white/85 md:text-base">{{ cyra.intro }}</p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <button type="button" class="btn-red" @click="ask">{{ L.price }}</button>
          <router-link :to="lp('/cyra-estero')" class="btn-outline-gold text-center">{{ t('common.viewProject') }}</router-link>
        </div>
      </div>

      <dl class="grid grid-cols-2 gap-3 self-end" data-aos="fade-left">
        <div v-for="f in cyra.facts" :key="f.label" class="rounded-sm border border-white/15 bg-white/10 px-4 py-5 text-center backdrop-blur-sm">
          <dd class="text-gold-foil font-serif text-3xl font-bold md:text-4xl">{{ f.value }}</dd>
          <dt class="mt-1 text-xs text-white/80 md:text-sm">{{ f.label }}</dt>
        </div>
        <div class="col-span-2 rounded-sm border border-terra-gold/40 bg-terra-gold/15 px-4 py-3 text-center text-sm">
          {{ L.f1 }}
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup>
import { cyraestero, cyraesteroI18n } from '@/data/cyraestero'
import { useLeadModal } from '@/composables/useLeadModal'
import { trackEvent } from '@/utils/tracking'
import { localize, lp, pick, t } from '@/i18n'

const cyra = localize(cyraestero, cyraesteroI18n)
const L = pick({
  vi: { kicker: 'Dự án trọng điểm', price: 'Nhận bảng giá Cyra Estero', f1: 'Terra Việt Land – Đại lý phân phối chính thức F1' },
  en: { kicker: 'Spotlight project', price: 'Get the Cyra Estero price list', f1: 'Terra Viet Land – Official F1 distributor' },
  zh: { kicker: '重点项目', price: '获取 Cyra Estero 价格表', f1: 'Terra Viet Land – 官方一级代理' }
})
const { openLead } = useLeadModal()
const ask = () => {
  trackEvent('View_Price', { project: 'CyraEstero', source: 'home-spotlight' })
  openLead({ project: 'CyraEstero', source: 'home-spotlight' })
}
</script>
