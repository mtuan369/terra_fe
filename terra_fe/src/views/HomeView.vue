<template>
  <div class="overflow-hidden">
    <!-- 1. HERO (Hiển thị full banner không bị cắt) -->
    <section class="relative w-full overflow-hidden bg-white">
      <!-- H1 cho Google (banner là ảnh nên trang chưa có tiêu đề chính) -->
      <h1 class="sr-only">{{ t('home.h1') }}</h1>
      <!-- Sử dụng w-full h-auto để ảnh hiển thị trọn vẹn 100% không bị cắt -->
      <img 
        :src="heroImg" 
        alt="Terra Viet Land" 
        class="block h-auto w-full object-contain" 
        fetchpriority="high" 
      />
      
      <!-- Lớp gradient mờ dần ở đáy để nổi bật nút bấm, không che mất chữ phía trên -->
      <div class="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1/3 bg-gradient-to-t from-black/80 via-black/20 to-transparent md:block"></div>

      <!-- Nút CTA: trên mobile nằm DƯỚI banner (trước đây đè lên che mất nửa ảnh); từ md trở lên ghim ở đáy banner -->
      <div class="relative z-10 flex justify-center bg-terra-paper px-4 py-5 md:absolute md:inset-x-0 md:bottom-12 md:bg-transparent md:py-0">
        <router-link :to="lp('/du-an')" class="btn-red w-full px-12 py-4 text-lg shadow-[0_4px_20px_rgba(154,27,31,0.5)] transition-transform hover:scale-105 sm:w-auto md:text-xl">
          {{ t('home.explore') }}
        </router-link>
      </div>
    </section>

    <!-- 1b. DỰ ÁN TRỌNG ĐIỂM: Cyra Estero -->
    <CyraSpotlight />

    <!-- 2. Ý nghĩa thương hiệu -->
    <section id="thuong-hieu" class="relative overflow-hidden py-16 md:py-28 bg-white">
      <ArchSketch class="absolute -bottom-6 -right-10 w-[300px] md:w-[420px] text-terra-gold-tan/30 md:text-terra-gold-tan/45" />
      <div class="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[auto_1fr] md:gap-20 lg:px-8">
        
        <!-- Logo công ty -->
        <div class="flex justify-center items-center" aria-hidden="true" data-aos="zoom-in">
          <img 
            :src="logoImg" 
            alt="Terra Viet Land Logo" 
            class="w-32 sm:w-40 md:w-48 lg:w-56 h-auto object-contain drop-shadow-md" 
          />
        </div>
        
        <div data-aos="fade-left" class="text-center md:text-left">
          <h2 class="font-serif text-3xl font-bold text-terra-red md:text-4xl">{{ t('home.meaningTitle') }}</h2>
          <div class="mt-4 h-1 w-16 bg-brand-strip mx-auto md:mx-0"></div>
          <p class="mt-6 max-w-2xl font-sans text-base md:text-lg leading-loose text-terra-dark">
            {{ t('home.meaningBefore') }}
            <strong class="font-bold text-terra-gold-dark">{{ t('home.meaningStrong') }}</strong>{{ t('home.meaningAfter') }}
          </p>
        </div>
      </div>
    </section>

    <!-- 3. 5 giá trị thương hiệu -->
    <section class="bg-terra-paper py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading :sub="brand.promise">{{ t('home.values') }}</SectionHeading>
        <ul class="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-5">
          <li v-for="(v, i) in brand.values" :key="v.title" class="flex flex-col items-center text-center" :class="i === 4 ? 'sm:col-span-2 md:col-span-1' : ''" data-aos="fade-up" :data-aos-delay="i * 100">
            <span class="mb-4 flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full border border-terra-gold/60 bg-white text-terra-gold-dark shadow-sm">
              <BrandIcon :name="v.icon" :size="30" class="md:w-[38px] md:h-[38px]" />
            </span>
            <h3 class="font-serif text-lg font-bold text-terra-ink">{{ v.title }}</h3>
            <p class="mt-1 text-sm text-terra-mid">{{ v.tail }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- 4. Giá trị cốt lõi -->
    <section class="border-t border-terra-gold/30 bg-white py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading>{{ t('home.core') }}</SectionHeading>
        <div class="mt-10 md:mt-14 grid gap-6 md:grid-cols-2">
          <article v-for="(p, i) in brand.pillars" :key="p.title" class="border-l-4 border-terra-gold bg-terra-paper p-6 md:p-8 shadow-sm" data-aos="fade-up" :data-aos-delay="(i % 2) * 120">
            <h3 class="font-serif text-2xl font-bold text-terra-gold-dark">
              <span class="mr-2 text-terra-red">{{ i + 1 }}.</span>{{ p.title }}
            </h3>
            <ul class="mt-4 space-y-2.5 text-terra-dark font-sans">
              <li v-for="item in p.items" :key="item" class="flex gap-3">
                <span class="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-terra-red"></span>
                <span class="leading-relaxed text-sm md:text-base">{{ item }}</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- 5. Tư duy phá cách & sáng tạo -->
    <section class="relative overflow-hidden bg-terra-paper py-16 md:py-24">
      <ArchSketch class="absolute -left-12 top-4 w-[280px] md:w-[380px] text-terra-gold/20" />
      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading>{{ t('home.mindset') }}</SectionHeading>
        <div class="mt-10 md:mt-14 overflow-hidden rounded-sm bg-white shadow-xl border border-terra-gold/30" data-aos="fade-up">
          <div class="grid divide-y divide-terra-gold/20 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-terra-gold/20">
            <div v-for="m in brand.mindset" :key="m.title" class="p-6 md:p-7">
              <h3 class="font-serif text-lg font-bold text-terra-red">{{ m.title }}</h3>
              <p class="mt-3 text-sm leading-relaxed text-terra-dark font-sans">{{ m.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. Hành trình kiến tạo giá trị -->
    <section class="py-16 md:py-28 bg-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading>{{ t('home.journey') }}</SectionHeading>
        <ol class="mt-10 md:mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          <li v-for="(step, i) in brand.journey" :key="step" class="relative flex min-h-[200px] md:min-h-[220px] flex-col items-center justify-end rounded-t-[80px] rounded-b-md border-2 border-terra-gold/40 bg-terra-paper px-5 pb-6 md:pb-8 pt-16 text-center shadow-[inset_0_0_0_6px_#fff]" :class="i % 2 ? 'lg:mt-8' : ''" data-aos="fade-up" :data-aos-delay="i * 100">
            <span class="text-gold-foil absolute top-3 font-serif text-5xl md:text-6xl font-black leading-none">{{ i + 1 }}</span>
            <span class="font-serif text-sm md:text-base font-bold text-terra-ink">{{ step }}</span>
          </li>
        </ol>
      </div>
    </section>

    <!-- 7. Dự án nổi bật -->
    <section class="border-t-4 border-terra-gold bg-terra-paper py-16 md:py-32">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading>{{ t('home.featured') }}</SectionHeading>

        <!-- Dự án 1 -->
        <article class="mt-12 md:mt-20 grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <router-link :to="lp('/simona-heights')" class="group relative block w-full overflow-hidden bg-gray-100 shadow-xl aspect-[4/3] lg:aspect-auto lg:h-[520px] border border-terra-gold/20" :aria-label="t('home.viewProjectAria', { name: 'Simona Heights' })" data-aos="fade-right">
            <img :src="simonaImg" :alt="t('home.simonaAlt')" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
          </router-link>
          <div data-aos="fade-left" class="text-center lg:text-left">
            <p class="font-sans font-semibold text-terra-red">{{ t('home.simonaKicker') }}</p>
            <h3 class="mt-2 font-serif text-3xl md:text-5xl font-bold text-terra-ink">Simona Heights</h3>
            <p class="mt-4 md:mt-6 text-base md:text-lg leading-relaxed text-terra-dark font-sans">
              {{ t('home.simonaText') }}
            </p>
            <router-link :to="lp('/simona-heights')" class="mt-6 md:mt-8 inline-block border-b-2 border-terra-gold pb-1 font-bold text-terra-gold-dark transition-colors hover:border-terra-red hover:text-terra-red">
              {{ t('common.viewProject') }}
            </router-link>
          </div>
        </article>

        <!-- Dự án 2 -->
        <article class="mt-16 md:mt-24 grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div class="order-2 lg:order-1 lg:text-right text-center" data-aos="fade-right">
            <p class="font-sans font-semibold text-terra-red">{{ t('home.qterraKicker') }}</p>
            <h3 class="mt-2 font-serif text-3xl md:text-5xl font-bold text-terra-ink">Q'Terra</h3>
            <p class="mt-4 md:mt-6 text-base md:text-lg leading-relaxed text-terra-dark font-sans">
              {{ t('home.qterraText') }}
            </p>
            <router-link :to="lp('/qterra')" class="mt-6 md:mt-8 inline-block border-b-2 border-terra-gold pb-1 font-bold text-terra-gold-dark transition-colors hover:border-terra-red hover:text-terra-red">
              {{ t('common.viewProject') }}
            </router-link>
          </div>
          <router-link :to="lp('/qterra')" class="group relative order-1 block w-full overflow-hidden bg-gray-100 shadow-xl aspect-[4/3] lg:aspect-auto lg:h-[520px] lg:order-2 border border-terra-gold/20" :aria-label="t('home.viewProjectAria', { name: 'Q\'Terra' })" data-aos="fade-left">
            <img :src="qterraImg" :alt="t('home.qterraAlt')" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
          </router-link>
        </article>
      </div>
    </section>

    <!-- 8. TIN TỨC MỚI NHẤT -->
    <section id="tin-tuc" class="relative overflow-hidden border-t-4 border-terra-gold bg-white py-16 md:py-24">
      <div class="pointer-events-none absolute inset-0 opacity-[0.03]" style="background-image: radial-gradient(#c0912d 1px, transparent 1px); background-size: 22px 22px;"></div>

      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading :sub="t('home.latestSub')">
          {{ t('home.latest') }}
        </SectionHeading>

        <div v-if="loadingNews" class="text-center py-20 mt-10">
          <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-terra-red border-t-transparent"></div>
          <p class="mt-4 text-terra-mid font-semibold font-sans">{{ t('home.loadingNews') }}</p>
        </div>

        <div v-else-if="latestNews.length === 0" class="text-center py-16 mt-10 bg-terra-paper border border-terra-gold/30 rounded-sm">
          <p class="text-terra-dark font-serif italic">{{ t('home.noNews') }}</p>
        </div>

        <div v-else class="relative mt-8 md:mt-12 px-0 sm:px-12">
          <Swiper
            :modules="[Pagination, Autoplay, Navigation]"
            :slides-per-view="1"
            :space-between="20"
            :pagination="{ clickable: true }"
            :autoplay="{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }"
            :navigation="{ nextEl: '.swiper-news-next', prevEl: '.swiper-news-prev' }"
            :breakpoints="{ 640: { slidesPerView: 2, spaceBetween: 24 }, 1024: { slidesPerView: 3, spaceBetween: 24 } }"
            class="!pb-14"
          >
            <SwiperSlide v-for="n in latestNews" :key="n.id">
              <router-link
                :to="lp(`/tin-tuc/${n.slug}`)"
                class="group flex flex-col h-full overflow-hidden rounded-sm border border-terra-gold/25 bg-white shadow-[0_6px_24px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1.5 hover:border-terra-gold/60 hover:shadow-[0_18px_44px_rgba(192,145,45,0.15)]"
              >
                <div class="relative h-48 md:h-52 overflow-hidden bg-gray-100 shrink-0">
                  <img
                    :src="assetUrl(n.thumbnailPath)"
                    :alt="tx(n, 'title')"
                    loading="lazy"
                    class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div class="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div class="absolute top-3 left-3 bg-terra-red px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-md">
                    {{ t('common.news') }}
                  </div>
                </div>

                <div class="p-5 md:p-6 flex flex-col flex-1">
                  <p class="flex items-center gap-1.5 text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-terra-gold-dark font-sans">
                    <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                    {{ fmtDate(n.publishedAt || n.createdAt) }}
                  </p>

                  <h3 class="mt-3 line-clamp-2 min-h-[3.5rem] font-serif text-base md:text-lg font-bold leading-snug text-terra-ink transition-colors group-hover:text-terra-red">
                    {{ tx(n, 'title') }}
                  </h3>

                  <p v-if="tx(n, 'summary')" class="mt-2 line-clamp-2 text-xs md:text-sm leading-relaxed text-terra-mid flex-1 font-sans">
                    {{ tx(n, 'summary') }}
                  </p>

                  <span class="mt-4 md:mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-terra-gold-dark transition-colors group-hover:text-terra-red mt-auto pt-4 border-t border-gray-100">
                    {{ t('common.readMore') }}
                    <svg class="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                    </svg>
                  </span>
                </div>
              </router-link>
            </SwiperSlide>
          </Swiper>

          <!-- Nút điều hướng ẩn trên mobile -->
          <button class="swiper-news-prev absolute left-0 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-terra-ink shadow-lg transition-colors hover:bg-terra-gold hover:text-white focus:outline-none md:flex disabled:cursor-not-allowed disabled:opacity-30" :aria-label="t('home.prevNews')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button class="swiper-news-next absolute right-0 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-terra-ink shadow-lg transition-colors hover:bg-terra-gold hover:text-white focus:outline-none md:flex disabled:cursor-not-allowed disabled:opacity-30" :aria-label="t('home.nextNews')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>

        <div v-if="latestNews.length > 0" class="mt-8 md:mt-10 text-center">
          <router-link :to="lp('/tin-tuc')" class="inline-flex items-center gap-2 border border-terra-gold px-6 py-3 md:px-8 md:py-3.5 text-xs md:text-sm font-bold uppercase tracking-widest text-terra-gold-dark transition-colors hover:bg-terra-gold hover:text-white focus:outline-none">
            {{ t('home.allNews') }}
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
          </router-link>
        </div>
      </div>
    </section>

    <!-- 9. Đăng ký tư vấn -->
    <section id="lead-form" class="relative overflow-hidden bg-terra-paper py-16 md:py-24 border-t-4 border-terra-gold">
      <ArchSketch class="absolute -right-10 bottom-0 w-[300px] md:w-[360px] text-terra-gold/30" />
      <div class="relative mx-auto grid max-w-5xl items-center gap-10 md:gap-12 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        <div data-aos="fade-right" class="text-center md:text-left">
          <h2 class="font-serif text-3xl font-bold text-terra-ink md:text-4xl">{{ t('home.needConsult') }}</h2>
          <div class="mt-4 h-1 w-16 bg-brand-strip mx-auto md:mx-0"></div>
          <p class="mt-6 leading-relaxed text-terra-dark font-sans text-sm md:text-base">
            {{ t('home.needConsultText') }}
          </p>
          <p class="mt-6 text-terra-mid font-sans text-sm md:text-base">
            {{ t('home.orCall') }}
            <a :href="`tel:${company.hotline}`" class="ml-1 text-lg md:text-xl font-bold text-terra-red">{{ company.hotlineText }}</a>
          </p>
        </div>
        <div class="border-t-4 border-terra-red bg-white p-6 md:p-8 shadow-xl" data-aos="fade-left">
          <LeadForm tone="light" source="home-cta" :cta-label="t('form.ctaRegister')" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import axios from 'axios'
import AOS from 'aos'
import BrandLogo from '@/components/BrandLogo.vue'
import BrandIcon from '@/components/BrandIcon.vue'
import ArchSketch from '@/components/ArchSketch.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import LeadForm from '@/components/LeadForm.vue'
import CyraSpotlight from '@/components/CyraSpotlight.vue'
import { brand, company } from '@/data/company'
import { API_BASE, assetUrl } from '@/utils/assets'
import { useSeo } from '@/composables/useSeo'
import { companyText } from '@/data/company'
import { fmtDate, hasTx, localeInfo, lp, t, tx } from '@/i18n'

import heroImg from '../assets/banner_terra.png'
import imgSimonaDefault from '../assets/SIMONA_trangchu.jpg'
import imgQterraDefault from '../assets/QTERRA_trangchu.png'
import logoImg from '../assets/LOGO.png'

import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination, Autoplay, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

useSeo({
  title: t('home.seoTitle'),
  description: t('home.seoDesc'),
  image: heroImg,
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'RealEstateAgent',
        name: companyText('name'),
        alternateName: company.shortName,
        url: window.location.origin,
        logo: window.location.origin + '/LOGO.png',
        telephone: company.hotline,
        email: company.email,
        address: { '@type': 'PostalAddress', streetAddress: companyText('address'), addressLocality: 'Quy Nhon', addressRegion: 'Gia Lai', addressCountry: 'VN' },
        sameAs: Object.values(company.social)
      },
      { '@type': 'WebSite', name: company.shortName, url: window.location.origin, inLanguage: localeInfo.value.htmlLang }
    ]
  }
})

const simonaImg = ref(imgSimonaDefault)
const qterraImg = ref(imgQterraDefault)
const latestNews = ref([])
const loadingNews = ref(true)


const fetchProjectImage = async (code, refVar) => {
  try {
    const res = await axios.get(`${API_BASE}/public/media/${code}/GALLERY`)
    const list = res.data?.data || []
    const img = list.find((m) => /\.(jpe?g|png|webp|gif)$/i.test(m.filePath || ''))
    if (img) refVar.value = assetUrl(img.filePath)
  } catch {}
}

const fetchLatestNews = async () => {
  loadingNews.value = true
  try {
    const res = await axios.get(`${API_BASE}/public/news`)
    // Trang EN/ZH chỉ hiện bài đã dịch
    latestNews.value = (res.data?.data || []).filter((n) => hasTx(n, ['title'])).slice(0, 6)
  } catch {
    latestNews.value = []
  } finally {
    loadingNews.value = false
  }
}

onMounted(async () => {
  await Promise.all([
    fetchProjectImage('SimonaHeights', simonaImg),
    fetchProjectImage('QTerra', qterraImg),
    fetchLatestNews()
  ])
  requestAnimationFrame(() => {
    if (typeof AOS.refreshHard === 'function') AOS.refreshHard()
    else AOS.refresh()
  })
})
</script>

<style scoped>
:deep(.swiper-pagination-bullet) { background-color: #c0912d; opacity: 0.3; transition: opacity 0.2s, width 0.2s; }
:deep(.swiper-pagination-bullet-active) { opacity: 1; width: 22px; border-radius: 4px; }
:deep(.swiper-slide) { height: auto; padding: 6px 0; }
</style>
