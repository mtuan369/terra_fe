<template>
  <div class="overflow-x-clip">
    <section class="relative flex min-h-[70vh] md:min-h-[80vh] items-center overflow-hidden bg-terra-ink">
      <img :src="imgBanner" :alt="thesailing.ui.heroAlt" class="absolute inset-0 h-full w-full object-cover object-center md:object-top" fetchpriority="high" />
      <div class="absolute inset-0 bg-gradient-to-r from-terra-ink/95 via-terra-ink/45 to-transparent"></div>

      <div class="relative z-10 mx-auto flex w-full max-w-7xl justify-center md:justify-end px-4 py-16 sm:px-6 lg:px-8">
        <div class="max-w-2xl text-center md:text-right">
          <p data-aos="fade-down" class="mb-3 md:mb-4 inline-block border-l-4 md:border-l-0 md:border-r-4 border-terra-red pl-4 md:pl-0 md:pr-4 font-serif text-base md:text-lg text-terra-gold-light">{{ thesailing.heroLine }}</p>
          <h1 data-aos="fade-left" data-aos-delay="200" class="font-serif text-5xl md:text-8xl font-bold text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">The Sailing</h1>
          <p data-aos="fade-up" data-aos-delay="400" class="mt-4 md:mt-5 font-serif text-base md:text-2xl italic leading-relaxed text-terra-light">{{ thesailing.tagline }}</p>
          <div data-aos="fade-up" data-aos-delay="600" class="mt-8 md:mt-10 flex flex-col md:flex-row justify-center md:justify-end gap-4">
            <button type="button" class="btn-red w-full md:w-auto" @click="askAndTrack('hero')">{{ thesailing.ui.ctaPrice }}</button>
            <a :href="`tel:${company.hotline}`" @click="trackEvent('Click_Hotline', { location: 'hero_project', project: 'TheSailing' })" class="btn-outline-gold w-full md:w-auto text-center">{{ t('common.call') }} {{ company.hotlineText }}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Mục lục nhanh: đưa mọi thông tin dự án lên ngay đầu trang -->
    <ProjectQuickNav />

    <section class="border-b border-terra-gold/30 bg-white" data-aos="fade-up">
      <dl class="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-terra-gold/30 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        <div v-for="f in thesailing.facts" :key="f.label" class="flex flex-col-reverse px-4 py-6 md:py-7 text-center border-b md:border-b-0 border-terra-gold/20">
          <dt class="mt-1 text-xs md:text-sm text-terra-mid font-sans">{{ f.label }}</dt>
          <dd class="text-gold-foil font-serif text-2xl md:text-4xl font-bold">{{ f.value }}</dd>
        </div>
      </dl>
    </section>

    <section class="py-16 bg-terra-paper border-t border-terra-gold/20" data-aos="fade-up">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading :sub="thesailing.ui.gallerySub">{{ thesailing.ui.galleryTitle }}</SectionHeading>
        <div class="mt-10">
          <ImageGallery :items="dynamicGallery" />
        </div>
      </div>
    </section>

    <section class="py-16 md:py-24 bg-white" data-aos="fade-up">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading>{{ thesailing.ui.mapTitle }}</SectionHeading>
        <div class="mt-8 md:mt-10 flex flex-wrap justify-center">
          <TabList v-model="activeTab" :tabs="planTabs" :label="thesailing.ui.chooseMap" />
        </div>
        <div class="mt-8 md:mt-10" data-aos="fade-up" data-aos-delay="200">
          <Transition name="fade" mode="out-in">
            <ImageMagnifier :key="activePlan.key" :src="activePlan.src" :alt="activePlan.alt" :zoom-level="activePlan.zoom" />
          </Transition>
        </div>
      </div>
    </section>

    <section id="bang-gia" class="relative overflow-hidden bg-white py-16 md:py-24 border-t-4 border-terra-gold">
      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading data-aos="fade-up">{{ thesailing.ui.priceTitle }}</SectionHeading>
        <div class="mt-10 md:mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <article v-for="(item, i) in dynamicProducts" :key="item.key" class="flex flex-col overflow-hidden bg-white shadow-sm border border-terra-gold/20 group" data-aos="fade-up" :data-aos-delay="i * 100">
            <div class="aspect-[4/3] overflow-hidden bg-gray-100 relative">
              <img :src="item.image || unitCover('TheSailing', unitKey(item)) || imgBanner" :alt="item.imageAlt || item.title" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            </div>
            <div class="flex flex-1 flex-col p-5 md:p-6 text-center font-sans">
              <h3 class="font-serif text-lg md:text-xl font-bold text-terra-ink">{{ item.title }}</h3>
              <p v-if="item.area" class="mt-2 text-xs md:text-sm text-terra-mid">{{ thesailing.ui.area }} <strong class="text-terra-ink">{{ item.area }}</strong></p>
              <p v-if="item.price" class="mt-1 text-xs md:text-sm text-terra-mid">{{ thesailing.ui.priceFrom }} <strong class="text-terra-red">{{ item.price }}</strong></p>
              <UnitPhotos class="mt-3 block" project="TheSailing" :type="unitKey(item)" />
              <button type="button" class="mt-5 md:mt-6 w-full bg-terra-red px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-terra-red-deep focus:outline-none" @click="askAndTrack('bang-gia', item.title)">
                {{ thesailing.ui.getDetailPrice }}
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
    <!-- Video dự án từ kênh YouTube công ty -->
    <ProjectVideos project-code="TheSailing" />

    <!-- Pháp lý & chính sách bán hàng -->
    <ProjectDocs project-code="TheSailing" />

    <!-- Bài tổng quan + tài liệu do trang quản trị nhập -->
    <ProjectExtras project-code="TheSailing" />

    <!-- Tin tức dự án -->
    <ProjectNews project-code="TheSailing" />

    <section class="border-t-2 border-terra-gold bg-white py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-12">
          <div class="space-y-12 md:space-y-20 lg:col-span-7 font-sans">
            <div id="tong-quan" data-aos="fade-right">
              <h2 class="font-serif text-2xl md:text-4xl font-bold text-terra-red">{{ thesailing.ui.overviewTitle }}</h2>
              <p class="mt-4 md:mt-5 leading-relaxed text-terra-dark text-sm md:text-base">{{ thesailing.intro }}</p>
              <dl class="mt-6 md:mt-8 divide-y divide-terra-gold/30 border-y border-terra-gold/30 text-sm md:text-base">
                <div v-for="[k, v] in thesailing.overview" :key="k" class="grid gap-1 py-3 sm:grid-cols-[170px,1fr] sm:gap-4 hover:bg-terra-gold-bg transition-colors">
                  <dt class="font-semibold text-terra-mid">{{ k }}</dt>
                  <dd class="text-terra-ink">{{ v }}</dd>
                </div>
              </dl>
            </div>

            <div id="hoi-dap" data-aos="fade-up">
              <h2 class="mb-4 md:mb-6 font-serif text-2xl md:text-4xl font-bold text-terra-red">{{ thesailing.ui.faqTitle }}</h2>
              <FaqAccordion :items="thesailing.faq" />
            </div>
          </div>

          <div id="lead-form" class="lg:col-span-5" data-aos="fade-left">
            <div class="top-28 border-t-4 border-terra-red bg-white p-6 md:p-8 shadow-2xl lg:sticky rounded-sm">
              <h2 class="font-serif text-2xl md:text-3xl font-bold text-terra-ink">{{ thesailing.ui.formTitle }}</h2>
              <p class="mb-6 mt-3 text-xs md:text-sm leading-relaxed text-terra-mid font-sans">{{ thesailing.ui.formSub }}</p>
              <LeadForm project="TheSailing" source="sticky-form" tone="light" />
              <p class="mt-6 border-t border-terra-gold/20 pt-4 text-center text-xs md:text-sm text-terra-mid font-sans">
                {{ thesailing.ui.hotline }}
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
import UnitPhotos from '@/components/UnitPhotos.vue'
import ProjectDocs from '@/components/ProjectDocs.vue'
import { unitCover, unitKey } from '@/data/units'
import { ref, computed, onMounted } from 'vue'
import AOS from 'aos'
import FaqAccordion from '@/components/FaqAccordion.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import ImageMagnifier from '@/components/ImageMagnifier.vue'
import LeadForm from '@/components/LeadForm.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import TabList from '@/components/TabList.vue'
import ProjectNews from '@/components/ProjectNews.vue'
import ProjectExtras from '@/components/ProjectExtras.vue'
import { company } from '@/data/company'
import { thesailing as thesailingBase, thesailingI18n } from '@/data/thesailing'
import { locale, localize, t } from '@/i18n'
import { loadMedia, loadProducts } from '@/composables/useProjectMedia'
import { useLeadModal } from '@/composables/useLeadModal'
import { useSeo } from '@/composables/useSeo'
import { trackEvent } from '@/utils/tracking'

import imgBanner from '../assets/img_thesailing/the-sailing-quy-nhon-2.jpg'
import imgViTri from '../assets/img_thesailing/vi_tri.jpg' 
import imgMb8_16 from '../assets/img_thesailing/mb_8-16.jpg'
import imgMb17 from '../assets/img_thesailing/mb_17.jpg'
import imgMb18_24 from '../assets/img_thesailing/mb_18-24.jpg'
import imgMb33_34 from '../assets/img_thesailing/mb_33-34.jpg'
import imgMb35 from '../assets/img_thesailing/mb_35.jpg'
import imgMb67 from '../assets/img_thesailing/mb_67.jpg'
import imgMbTowerA from '../assets/img_thesailing/mb-tower-a.jpg'

// Dữ liệu dự án theo ngôn ngữ đang chọn
const thesailing = localize(thesailingBase, thesailingI18n)

useSeo({
  title: thesailing.ui.seoTitle,
  description: thesailing.ui.seoDesc,
  image: imgBanner
})

const { openLead } = useLeadModal()
const askAndTrack = (source, interest = '') => {
  trackEvent('View_Price', { project: 'TheSailing', type: interest })
  openLead({ project: thesailing.code, interest, source })
}

const activeTab = ref('vi-tri')
const P = thesailing.ui.plans // [nhãn tab, mô tả ảnh] theo ngôn ngữ
const planImages = { 'vi-tri': imgViTri, 'mb-8-16': imgMb8_16, 'mb-17': imgMb17, 'mb-18-24': imgMb18_24, 'mb-33-34': imgMb33_34, 'mb-35': imgMb35, 'mb-67': imgMb67, 'mb-tower-a': imgMbTowerA }
const plans = Object.fromEntries(Object.entries(planImages).map(([k, src]) => [k, { src, alt: P[k][1], zoom: 2.5 }]))
const planTabs = Object.keys(planImages).map((key) => ({ key, label: P[key][0] }))

const activePlan = computed(() => ({ key: activeTab.value, ...plans[activeTab.value] }))

const projectGallery = [imgBanner, imgViTri, imgMbTowerA].map((src, i) => ({ src, caption: thesailing.ui.gallery[i] }))

// Bảng giá + thư viện ảnh lấy từ trang quản trị; chưa nhập thì dùng dữ liệu mặc định
const staticProducts = thesailing.products.map((p) => ({ ...p }))
const dynamicProducts = ref(staticProducts)
const fetchProducts = async () => {
  const list = await loadProducts('TheSailing', staticProducts)
  // Mô tả ảnh admin nhập là tiếng Việt -> chỉ dùng ở trang tiếng Việt
  dynamicProducts.value = list.map((p) => ({ ...p, area: p.area ?? p.tier, imageAlt: locale.value === 'vi' ? p.raw?.imageAlt : '' }))
}

const dynamicGallery = ref(projectGallery)
const fetchGallery = async () => { dynamicGallery.value = await loadMedia('TheSailing', 'GALLERY', projectGallery, { name: thesailing.name }) }

onMounted(async () => {
  trackEvent('View_Project', { project_name: 'TheSailing' })
  await Promise.all([fetchProducts(), fetchGallery()])
  setTimeout(() => { AOS.refresh() }, 100)
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
