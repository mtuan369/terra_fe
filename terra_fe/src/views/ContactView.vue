<template>
  <div class="bg-terra-paper pb-24 min-h-screen">
    <!-- Hero -->
    <section class="relative overflow-hidden bg-terra-ink py-20 md:py-28">
      <ArchSketch class="absolute -left-10 top-0 w-[300px] text-white/[0.05]" />
      <div class="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8" data-aos="fade-up">
        <h1 class="font-serif text-4xl md:text-6xl font-black text-white mb-4">{{ t('contact.title') }}</h1>
        <p class="mt-4 text-terra-light text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          {{ t('contact.sub') }}
        </p>
      </div>
    </section>

    <!-- Nội dung chính -->
    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
      <div class="grid gap-8 lg:grid-cols-2">
        
        <!-- Cột thông tin -->
        <div class="bg-white p-8 md:p-10 shadow-xl border border-terra-gold/20 flex flex-col justify-center" data-aos="fade-right">
          <h2 class="font-serif text-3xl font-bold text-terra-ink mb-8">{{ t('contact.info') }}</h2>
          
          <ul class="space-y-6">
            <li class="flex items-start gap-4">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-terra-gold-bg text-terra-red">
                <BrandIcon name="pin" :size="20" />
              </span>
              <div>
                <h4 class="font-bold text-terra-ink">{{ t('contact.office') }}</h4>
                <p class="mt-1 text-sm text-terra-dark leading-relaxed">{{ companyText('address') }}</p>
              </div>
            </li>
            <li class="flex items-start gap-4">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-terra-gold-bg text-terra-red">
                <BrandIcon name="phone" :size="20" />
              </span>
              <div>
                <h4 class="font-bold text-terra-ink">{{ t('contact.hotline') }}</h4>
                <a :href="`tel:${company.hotline}`" class="mt-1 block text-lg font-bold text-terra-red hover:underline">{{ company.hotlineText }}</a>
              </div>
            </li>
            <li class="flex items-start gap-4">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-terra-gold-bg text-terra-red">
                <BrandIcon name="chat" :size="20" />
              </span>
              <div>
                <h4 class="font-bold text-terra-ink">{{ t('contact.email') }}</h4>
                <a :href="`mailto:${company.email}`" class="mt-1 block text-sm text-terra-mid hover:text-terra-red">{{ company.email }}</a>
              </div>
            </li>
          </ul>

          <!-- Bản đồ -->
          <div class="mt-10 h-64 w-full rounded-sm overflow-hidden border border-terra-gold/30 shadow-sm">
            <iframe 
              :src="mapSrc" :title="t('footer.mapTitle')" 
              width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        <!-- Cột Form -->
        <div class="border-t-4 border-terra-red bg-white p-8 md:p-10 shadow-xl flex flex-col justify-center" data-aos="fade-left">
          <h2 class="font-serif text-3xl font-bold text-terra-ink mb-2">{{ t('contact.send') }}</h2>
          <p class="text-sm text-terra-mid mb-8">{{ t('contact.sendSub') }}</p>
          <!-- Sử dụng component LeadForm có sẵn, mặc định là chọn dự án -->
          <LeadForm source="page-contact" tone="light" :cta-label="t('form.ctaContact')" />
        </div>

      </div>
    </section>
  </div>
</template>

<script setup>
import ArchSketch from '@/components/ArchSketch.vue'
import BrandIcon from '@/components/BrandIcon.vue'
import LeadForm from '@/components/LeadForm.vue'
import { company, companyText } from '@/data/company'
import { useSeo } from '@/composables/useSeo'
import { localeInfo, t } from '@/i18n'

const mapSrc = `https://maps.google.com/maps?q=Terra%20Viet%20Land,%20225%20L%C3%AA%20%C4%90%E1%BB%A9c%20Th%E1%BB%8D,%20Quy%20Nh%C6%A1n,%20Gia%20Lai&t=&z=16&ie=UTF8&iwloc=&output=embed&hl=${localeInfo.value.code}`

useSeo({
  title: t('contact.seoTitle'),
  description: t('contact.seoDesc')
})
</script>
