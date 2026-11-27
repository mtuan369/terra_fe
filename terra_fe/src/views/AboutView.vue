<template>
  <div class="overflow-hidden">
    <!-- Hero -->
    <section class="relative overflow-hidden bg-terra-ink py-20 md:py-28">
      <ArchSketch class="absolute -right-10 bottom-0 w-[320px] text-white/[0.06] md:w-[460px]" />
      <div class="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8" data-aos="fade-up">
        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-terra-gold-light">{{ t('about.kicker') }}</p>
        <h1 class="mt-4 font-serif text-4xl font-black text-white md:text-6xl">Terra Viet Land</h1>
        <p class="mt-5 font-serif text-lg italic text-terra-light md:text-2xl">{{ companyText('slogan') }}</p>
        <p class="mx-auto mt-6 max-w-2xl leading-relaxed text-terra-light">{{ brand.promise }}</p>
      </div>
    </section>

    <!-- Câu chuyện thương hiệu -->
    <section class="bg-white py-16 md:py-24">
      <div class="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[auto_1fr] md:gap-16 lg:px-8">
        <img :src="logo" :alt="t('about.logoAlt')" class="mx-auto w-40 md:w-56" data-aos="zoom-in" />
        <div data-aos="fade-left">
          <h2 class="font-serif text-3xl font-bold text-terra-red md:text-4xl">{{ t('about.brandTitle') }}</h2>
          <div class="mt-4 h-1 w-16 bg-brand-strip"></div>
          <p class="mt-6 text-base leading-loose text-terra-dark md:text-lg">{{ brand.meaning }}</p>
          <p class="mt-4 leading-relaxed text-terra-dark">
            {{ t('about.intro', { name: companyText('name') }) }}
          </p>
        </div>
      </div>
    </section>

    <!-- Giá trị cốt lõi -->
    <section class="bg-terra-paper py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading>{{ t('about.values') }}</SectionHeading>
        <ul class="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-5">
          <li v-for="(v, i) in brand.values" :key="v.title" class="flex flex-col items-center text-center" :class="i === 4 ? 'col-span-2 md:col-span-1' : ''" data-aos="fade-up" :data-aos-delay="i * 80">
            <span class="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-terra-gold/60 bg-white text-terra-gold-dark shadow-sm md:h-20 md:w-20"><BrandIcon :name="v.icon" :size="32" /></span>
            <h3 class="font-serif text-lg font-bold">{{ v.title }}</h3>
            <p class="mt-1 text-sm text-terra-mid">{{ v.tail }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Đội ngũ & cách làm việc -->
    <section class="bg-white py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading :sub="t('about.teamSub')">{{ t('about.team') }}</SectionHeading>
        <div class="mt-12 grid gap-6 md:grid-cols-2">
          <article v-for="(p, i) in brand.pillars" :key="p.title" class="border-l-4 border-terra-gold bg-terra-paper p-6 shadow-sm md:p-8" data-aos="fade-up" :data-aos-delay="(i % 2) * 100">
            <h3 class="font-serif text-2xl font-bold text-terra-gold-dark"><span class="mr-2 text-terra-red">{{ i + 1 }}.</span>{{ p.title }}</h3>
            <ul class="mt-4 space-y-2.5 text-terra-dark">
              <li v-for="item in p.items" :key="item" class="flex gap-3"><span class="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-terra-red"></span><span class="leading-relaxed">{{ item }}</span></li>
            </ul>
          </article>
        </div>
        <div class="mt-10 grid overflow-hidden rounded-sm border border-terra-gold/30 bg-white shadow-lg sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="m in brand.mindset" :key="m.title" class="border-b border-terra-gold/20 p-6 sm:border-r">
            <h3 class="font-serif text-lg font-bold text-terra-red">{{ m.title }}</h3>
            <p class="mt-3 text-sm leading-relaxed text-terra-dark">{{ m.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Hành trình -->
    <section class="bg-terra-paper py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading>{{ t('about.journey') }}</SectionHeading>
        <ol class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <li v-for="(step, i) in brand.journey" :key="step" class="flex items-center gap-4 border border-terra-gold/40 bg-white p-5 lg:flex-col lg:text-center" data-aos="fade-up" :data-aos-delay="i * 80">
            <span class="text-gold-foil font-serif text-4xl font-black leading-none">{{ i + 1 }}</span>
            <span class="font-serif font-bold text-terra-ink">{{ step }}</span>
          </li>
        </ol>
      </div>
    </section>

    <!-- Thông tin pháp lý + CTA -->
    <section class="border-t-4 border-terra-gold bg-white py-16 md:py-20">
      <div class="mx-auto grid max-w-5xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        <div>
          <h2 class="font-serif text-2xl font-bold text-terra-ink md:text-3xl">{{ t('about.company') }}</h2>
          <dl class="mt-6 divide-y divide-terra-gold/30 border-y border-terra-gold/30 text-sm">
            <div class="grid gap-1 py-3 sm:grid-cols-[120px_1fr]"><dt class="font-semibold text-terra-mid">{{ t('about.companyName') }}</dt><dd>{{ companyText('name') }}</dd></div>
            <div class="grid gap-1 py-3 sm:grid-cols-[120px_1fr]"><dt class="font-semibold text-terra-mid">{{ t('about.taxCode') }}</dt><dd>{{ company.taxCode }}</dd></div>
            <div class="grid gap-1 py-3 sm:grid-cols-[120px_1fr]"><dt class="font-semibold text-terra-mid">{{ t('about.address') }}</dt><dd>{{ companyText('address') }}</dd></div>
            <div class="grid gap-1 py-3 sm:grid-cols-[120px_1fr]"><dt class="font-semibold text-terra-mid">Hotline</dt><dd><a :href="`tel:${company.hotline}`" class="font-bold text-terra-red">{{ company.hotlineText }}</a></dd></div>
            <div class="grid gap-1 py-3 sm:grid-cols-[120px_1fr]"><dt class="font-semibold text-terra-mid">{{ t('contact.email') }}</dt><dd><a :href="`mailto:${company.email}`" class="hover:text-terra-red">{{ company.email }}</a></dd></div>
          </dl>
          <router-link :to="lp('/du-an')" class="btn-red mt-8">{{ t('about.viewProjects') }}</router-link>
        </div>
        <div class="border-t-4 border-terra-red bg-terra-paper p-6 shadow-xl md:p-8">
          <h2 class="font-serif text-2xl font-bold text-terra-ink">{{ t('about.connect') }}</h2>
          <p class="mb-6 mt-2 text-sm text-terra-mid">{{ t('about.connectSub') }}</p>
          <LeadForm source="page-about" tone="light" :cta-label="t('form.ctaSend')" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import ArchSketch from '@/components/ArchSketch.vue'
import BrandIcon from '@/components/BrandIcon.vue'
import LeadForm from '@/components/LeadForm.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { brand, company, companyText } from '@/data/company'
import { useSeo } from '@/composables/useSeo'
import { lp, t } from '@/i18n'
import logo from '../assets/LOGO.png'

useSeo({
  title: t('about.seoTitle'),
  description: t('about.seoDesc'),
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: companyText('name'),
    alternateName: company.shortName,
    url: window.location.origin,
    logo: window.location.origin + '/LOGO.png',
    telephone: company.hotline,
    email: company.email,
    taxID: company.taxCode,
    address: { '@type': 'PostalAddress', streetAddress: companyText('address'), addressLocality: 'Quy Nhon', addressRegion: 'Gia Lai', addressCountry: 'VN' },
    sameAs: Object.values(company.social)
  }
})
</script>
