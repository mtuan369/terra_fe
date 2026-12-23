<template>
  <div class="overflow-x-clip">
    <!-- 1. HERO -->
    <section class="relative flex min-h-[70vh] md:min-h-[80vh] items-center overflow-hidden bg-terra-ink">
      <img :src="simona.gallery[0].src" class="absolute inset-0 h-full w-full object-cover md:hidden" alt="Simona Heights" />
      <video class="absolute inset-0 h-full w-full object-cover opacity-70 hidden md:block" autoplay loop muted playsinline preload="metadata" :poster="simona.gallery[0].src" aria-hidden="true">
        <source :src="videoBanner" type="video/mp4" />
      </video>
      <div class="absolute inset-0 bg-gradient-to-r from-terra-ink/95 via-terra-ink/55 to-transparent"></div>

      <div class="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p data-aos="fade-down" class="mb-4 inline-block border-l-4 border-terra-red pl-4 font-serif text-sm md:text-lg text-terra-gold-light">{{ simona.ui.heroKicker }}</p>
        <h1 data-aos="fade-right" data-aos-delay="200" class="font-serif font-black uppercase drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
          <span class="block text-5xl md:text-9xl text-white">Simona</span>
          <span class="text-gold-foil block text-4xl md:text-8xl">Heights</span>
        </h1>
        <p data-aos="fade-up" data-aos-delay="400" class="mt-4 md:mt-6 max-w-xl font-serif text-base md:text-2xl italic leading-relaxed text-terra-light">{{ simona.tagline }}</p>
        <div data-aos="fade-up" data-aos-delay="600" class="mt-8 md:mt-10 flex flex-col md:flex-row gap-4">
          <button type="button" class="btn-red w-full md:w-auto" @click="askAndTrack('hero')">{{ simona.ui.ctaPrice }}</button>
          <a :href="`tel:${company.hotline}`" @click="trackEvent('Click_Hotline', { location: 'hero_project', project: 'SimonaHeights' })" class="btn-outline-gold w-full md:w-auto text-center">{{ t('common.call') }} {{ company.hotlineText }}</a>
        </div>
      </div>
    </section>

    <!-- Mục lục nhanh: đưa mọi thông tin dự án lên ngay đầu trang -->
    <ProjectQuickNav />

    <!-- Số liệu nhanh -->
    <section class="border-b border-terra-gold/30 bg-white" data-aos="fade-up">
      <dl class="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-terra-gold/30 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        <div v-for="f in simona.facts" :key="f.label" class="flex flex-col-reverse px-4 py-6 md:py-7 text-center border-b md:border-b-0 border-terra-gold/20">
          <dt class="mt-1 text-xs md:text-sm text-terra-mid">{{ f.label }}</dt>
          <dd class="text-gold-foil font-serif text-2xl md:text-4xl font-bold">{{ f.value }}</dd>
        </div>
      </dl>
    </section>

    <!-- 2. GIỚI THIỆU & VỊ TRÍ -->
    <section class="relative overflow-hidden py-16 md:py-24 bg-white">
      <ArchSketch class="absolute -left-16 bottom-0 w-[300px] md:w-[360px] text-terra-gold-tan/40" />
      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-center gap-10 md:gap-14 lg:grid-cols-2">
          <div data-aos="fade-right" class="text-center md:text-left">
            <h2 class="font-serif text-3xl md:text-5xl font-bold leading-tight text-terra-ink">
              {{ simona.ui.h2a }}
              <span class="block font-light italic text-terra-gold-dark mt-2">{{ simona.ui.h2b }}</span>
            </h2>
            <div class="mt-5 h-1 w-16 bg-brand-strip mx-auto md:mx-0"></div>
            <p class="mt-6 text-base md:text-lg leading-relaxed text-terra-dark">{{ simona.intro }}</p>
            <p class="mt-4 leading-relaxed text-terra-dark text-sm md:text-base">{{ simona.location.lead }}</p>
            <p class="mt-4 text-terra-dark text-sm md:text-base">{{ simona.ui.frontages }} <strong>{{ simona.location.streets.join(simona.ui.and) }}</strong>.</p>
          </div>

          <figure data-aos="fade-left" class="border-4 border-white bg-terra-gold-bg p-2 shadow-2xl">
            <img :src="simona.gallery[1].src" :alt="simona.ui.aerialAlt" loading="lazy" class="h-auto w-full object-cover" />
            <figcaption class="px-1 pt-2 text-xs md:text-sm text-terra-mid">{{ simona.ui.aerialCaption }}</figcaption>
          </figure>
        </div>

        <div class="mt-12 md:mt-16 grid gap-10 lg:grid-cols-[1.2fr,1fr]" data-aos="fade-up">
          <dl class="divide-y divide-terra-gold/30 border-y border-terra-gold/30 text-sm md:text-base">
            <div v-for="[k, v] in simona.overview" :key="k" class="grid gap-1 py-3 sm:grid-cols-[160px,1fr] sm:gap-4">
              <dt class="font-semibold text-terra-mid">{{ k }}</dt>
              <dd class="text-terra-ink">{{ v }}</dd>
            </div>
          </dl>
          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <article v-for="(tw, idx) in simona.towers" :key="tw.name" class="border-l-4 border-terra-red bg-terra-paper px-6 py-5 shadow-sm" :data-aos="'fade-left'" :data-aos-delay="idx * 100">
              <h3 class="font-serif text-xl md:text-2xl font-bold text-terra-ink">{{ tw.name }}</h3>
              <p class="mt-1 text-sm md:text-base text-terra-dark">{{ tw.sub }}</p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. KHÁM PHÁ KHÔNG GIAN -->
    <section class="border-y border-terra-gold/20 py-16 md:py-24 bg-terra-paper" data-aos="fade-up">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading>{{ simona.ui.explore }}</SectionHeading>
        <div class="mt-8 md:mt-10 flex justify-center" data-aos="zoom-in">
          <TabList v-model="activeTab" :tabs="tabs" :label="simona.ui.chooseMap" />
        </div>
        <div class="mt-8 md:mt-10" data-aos="fade-up" data-aos-delay="200">
          <Transition name="fade" mode="out-in">
            <ImageMagnifier :key="activeTab" :src="activeTab === 'tien-ich' ? imgTienIch : imgSaBan" :alt="activeTab === 'tien-ich' ? simona.ui.altAmenities : simona.ui.altMaster" :zoom-level="activeTab === 'tien-ich' ? 3 : 2.5" />
          </Transition>
        </div>
      </div>
    </section>

    <!-- 4. SẢN PHẨM -->
    <section id="san-pham" class="relative overflow-hidden bg-white py-16 md:py-24 border-t-4 border-terra-gold">
      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading data-aos="fade-up">{{ simona.ui.productsTitle }}</SectionHeading>

        <div class="mt-10 md:mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
          <article v-for="(item, i) in dynamicProducts" :key="item.key" class="flex flex-col overflow-hidden border border-terra-gold/30 bg-white shadow-sm group" data-aos="fade-up" :data-aos-delay="i * 100">
            <div class="aspect-[4/3] bg-gray-100 overflow-hidden relative">
              <img :src="item.image" :alt="item.title" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            </div>
            <div class="flex flex-1 flex-col p-5 md:p-6 text-center border-t border-terra-gold/20 font-sans">
              <h3 class="font-serif text-lg md:text-xl font-bold text-terra-ink">{{ item.title }}</h3>
              <div class="mx-auto my-3 md:my-4 h-[2px] w-12 bg-terra-red"></div>
              <p v-if="item.tier" class="text-sm text-terra-mid">{{ simona.ui.segment }} <strong class="text-terra-ink">{{ item.tier }}</strong></p>
              <p v-if="item.price" class="mt-1 text-sm text-terra-mid">{{ simona.ui.priceFrom }} <strong class="text-terra-red">{{ item.price }}</strong></p>
              <UnitPhotos class="mt-3 block" project="SimonaHeights" :type="unitKey(item)" />
              <button type="button" class="mt-5 md:mt-6 w-full bg-terra-ink px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-terra-red focus:outline-none" @click="askAndTrack('san-pham', item.title)">
                {{ simona.ui.getDetailPrice }}
              </button>
            </div>
          </article>
        </div>

        <p v-if="simona.productExtra.length" class="mt-8 text-center text-terra-dark font-sans text-sm md:text-base" data-aos="fade-in" data-aos-delay="400">
          {{ simona.ui.alsoHas }}
          <button v-for="(x, i) in simona.productExtra" :key="x" type="button" class="mx-1 font-semibold text-terra-red underline underline-offset-4 hover:text-terra-red-deep" @click="askAndTrack('san-pham', x)">{{ x }}<span v-if="i < simona.productExtra.length - 1" class="text-terra-dark no-underline">,</span></button>
        </p>
      </div>
    </section>
    <!-- Video dự án từ kênh YouTube công ty -->
    <ProjectVideos project-code="SimonaHeights" />

    <!-- Pháp lý & chính sách bán hàng -->
    <ProjectDocs project-code="SimonaHeights" />

    <!-- Bài tổng quan + tài liệu do trang quản trị nhập -->
    <ProjectExtras project-code="SimonaHeights" />

    <!-- Tin tức dự án -->
    <ProjectNews project-code="SimonaHeights" />

    <!-- 6. NỘI DUNG + FORM DÍNH -->
    <section class="border-t-2 border-terra-gold bg-terra-paper py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-12">
          <div class="space-y-12 md:space-y-20 lg:col-span-7 font-sans">
            <div data-aos="fade-right">
              <h2 class="font-serif text-2xl md:text-4xl font-bold text-terra-red">{{ simona.concept.title }}</h2>
              <p class="mt-4 md:mt-5 text-base md:text-lg leading-relaxed text-terra-dark">{{ simona.concept.text }}</p>
              <ul class="mt-6 grid gap-4 sm:grid-cols-3">
                <li v-for="b in simona.concept.bullets" :key="b" class="border-l-4 border-terra-red bg-white p-4 md:p-5 font-serif text-sm md:text-base font-bold leading-snug text-terra-gold-deep shadow-sm">{{ b }}</li>
              </ul>
            </div>

            <div id="tien-ich" data-aos="fade-up">
              <h2 class="font-serif text-2xl md:text-4xl font-bold text-terra-red">{{ simona.ui.amenitiesTitle }}</h2>
              <p class="mt-4 md:mt-5 leading-relaxed text-terra-dark text-sm md:text-base">{{ simona.amenitiesLead }}</p>
              <div class="mt-6 md:mt-8">
                <ImageGallery :items="dynamicAmenities" />
              </div>
            </div>

            <div id="phoi-canh" data-aos="fade-up">
              <h2 class="font-serif text-2xl md:text-4xl font-bold text-terra-red">{{ simona.ui.galleryTitle }}</h2>
              <div class="mt-6 md:mt-8">
                <ImageGallery :items="dynamicGallery" />
              </div>
            </div>

            <div id="quy-nhon" data-aos="fade-up">
              <h2 class="font-serif text-2xl md:text-4xl font-bold text-terra-red">{{ simona.market.title }}</h2>
              <ul class="mt-6 space-y-3">
                <li v-for="p in simona.market.points" :key="p" class="flex items-start gap-3 text-base md:text-lg text-terra-dark">
                  <BrandIcon name="check" :size="20" class="mt-1 shrink-0 text-terra-red" /> {{ p }}
                </li>
              </ul>
            </div>

            <p class="border-t border-terra-gold/30 pt-6 text-xs md:text-sm leading-relaxed text-terra-mid">{{ simona.disclaimer }}</p>
          </div>

          <!-- Form dính -->
          <div id="lead-form" class="lg:col-span-5" data-aos="fade-left">
            <div class="top-28 border-t-4 border-terra-red bg-white p-6 md:p-8 shadow-2xl lg:sticky rounded-sm">
              <h2 class="font-serif text-2xl md:text-3xl font-bold text-terra-ink">{{ simona.ui.formTitle }}</h2>
              <p class="mb-6 mt-3 text-xs md:text-sm leading-relaxed text-terra-mid font-sans">{{ simona.ui.formSub }}</p>
              <LeadForm project="SimonaHeights" source="sticky-form" tone="light" />
              <p class="mt-6 border-t border-terra-gold/20 pt-4 text-center text-xs md:text-sm text-terra-mid font-sans">
                {{ simona.ui.hotline }}
                <a :href="`tel:${company.hotline}`" class="ml-1 font-bold text-terra-red transition-colors hover:text-terra-red-deep">{{ company.hotlineText }}</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import ProjectVideos from '@/components/ProjectVideos.vue'
import ProjectQuickNav from '@/components/ProjectQuickNav.vue'
import { ref, onMounted } from 'vue'
import AOS from 'aos'
import ArchSketch from '@/components/ArchSketch.vue'
import BrandIcon from '@/components/BrandIcon.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import ImageMagnifier from '@/components/ImageMagnifier.vue'
import LeadForm from '@/components/LeadForm.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import TabList from '@/components/TabList.vue'
import ProjectNews from '@/components/ProjectNews.vue'
import UnitPhotos from '@/components/UnitPhotos.vue'
import ProjectDocs from '@/components/ProjectDocs.vue'
import { unitCover, unitKey } from '@/data/units'
import ProjectExtras from '@/components/ProjectExtras.vue' // IMPORT MỚI
import { company } from '@/data/company'
import { simona as simonaBase, simonaI18n } from '@/data/simona'
import { localize, t } from '@/i18n'
import { loadMedia, loadProducts } from '@/composables/useProjectMedia'
import { useLeadModal } from '@/composables/useLeadModal'
import { useSeo } from '@/composables/useSeo'
import { trackEvent } from '@/utils/tracking' // THÊM TRACKING

import videoBanner from '../assets/imgsimona/web-simona-maps-2.mp4'
import imgTienIch from '../assets/imgsimona/tienich.jpg'
import imgSaBan from '../assets/imgsimona/saban.jpg'
import imgSimona1PN from '../assets/imgsimona/1PN.jpg'
import imgSimona2PN from '../assets/imgsimona/can-2pn.jpg'
import imgSimona3PN from '../assets/imgsimona/can-3pn.jpg'
import imgSimonaTriple from '../assets/imgsimona/can-triple-key.jpg'

// Dữ liệu dự án theo ngôn ngữ đang chọn (đổi ngôn ngữ -> trang tải lại với bản dịch)
const simona = localize(simonaBase, simonaI18n)

useSeo({
  title: simona.ui.seoTitle,
  description: simona.ui.seoDesc,
  image: simona.gallery[0].src
})

const { openLead } = useLeadModal()
const askAndTrack = (source, interest = '') => {
  trackEvent('View_Price', { project: 'SimonaHeights', type: interest })
  openLead({ project: simona.code, interest, source })
}

const activeTab = ref('tien-ich')
const tabs = [
  { key: 'tien-ich', label: simona.ui.tabAmenities },
  { key: 'sa-ban', label: simona.ui.tabMaster }
]

const productImages = { '1pn': imgSimona1PN, '2pn': imgSimona2PN, '3pn': imgSimona3PN, triple: imgSimonaTriple, penthouse: unitCover('SimonaHeights', 'penthouse') }
const staticProducts = simona.products.map((p) => ({ ...p, image: productImages[p.key], key: p.key }))

// Ảnh / sản phẩm từ trang quản trị (EN/ZH: chỉ dùng khi đã dịch, nếu không dùng bản mặc định đã dịch)
const dynamicGallery = ref([])
const fetchGallery = async () => { dynamicGallery.value = await loadMedia('SimonaHeights', 'GALLERY', simona.gallery, { name: 'Simona Heights', defaultCaption: 'Phối cảnh Simona Heights' }) }
const dynamicAmenities = ref([])
const fetchAmenities = async () => { dynamicAmenities.value = await loadMedia('SimonaHeights', 'AMENITIES', simona.amenities, { name: 'Simona Heights', defaultCaption: 'Tiện ích' }) }
const dynamicProducts = ref([])
const fetchProducts = async () => { dynamicProducts.value = await loadProducts('SimonaHeights', staticProducts) }

onMounted(async () => {
  trackEvent('View_Project', { project_name: 'SimonaHeights' }) // TRACKING DỰ ÁN
  await Promise.all([fetchGallery(), fetchProducts(), fetchAmenities()]) 
  setTimeout(() => { AOS.refresh() }, 100)
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
