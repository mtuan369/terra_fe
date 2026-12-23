<template>
  <div class="overflow-x-clip">
    <!-- 1. HERO -->
    <section class="relative flex min-h-[70vh] md:min-h-[80vh] items-center overflow-hidden bg-terra-ink">
      <img :src="imgBanner" :alt="qterra.ui.heroAlt" class="absolute inset-0 h-full w-full object-cover object-center md:object-top" fetchpriority="high" />
      <div class="absolute inset-0 bg-gradient-to-r from-terra-ink/95 via-terra-ink/45 to-transparent"></div>

      <div class="relative z-10 mx-auto flex w-full max-w-7xl justify-center md:justify-end px-4 py-16 sm:px-6 lg:px-8">
        <div class="max-w-2xl text-center md:text-right">
          <p data-aos="fade-down" class="mb-3 md:mb-4 inline-block border-l-4 md:border-l-0 md:border-r-4 border-terra-red pl-4 md:pl-0 md:pr-4 font-serif text-base md:text-lg text-terra-gold-light">{{ qterra.heroLine }}</p>
          <h1 data-aos="fade-left" data-aos-delay="200" class="font-serif text-6xl md:text-9xl font-bold text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">Q'Terra</h1>
          <p data-aos="fade-up" data-aos-delay="400" class="mt-4 md:mt-5 font-serif text-base md:text-2xl italic leading-relaxed text-terra-light">{{ qterra.tagline }}</p>
          <div data-aos="fade-up" data-aos-delay="600" class="mt-8 md:mt-10 flex flex-col md:flex-row justify-center md:justify-end gap-4">
            <button type="button" class="btn-red w-full md:w-auto" @click="askAndTrack('hero')">{{ qterra.ui.ctaPrice }}</button>
            <a :href="`tel:${company.hotline}`" @click="trackEvent('Click_Hotline', { location: 'hero_project', project: 'QTerra' })" class="btn-outline-gold w-full md:w-auto text-center">{{ t('common.call') }} {{ company.hotlineText }}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Mục lục nhanh: đưa mọi thông tin dự án lên ngay đầu trang -->
    <ProjectQuickNav />

    <!-- 2. SỐ LIỆU NHANH -->
    <section class="border-b border-terra-gold/30 bg-white" data-aos="fade-up">
      <dl class="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-terra-gold/30 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        <div v-for="f in qterra.facts" :key="f.label" class="flex flex-col-reverse px-4 py-6 md:py-7 text-center border-b md:border-b-0 border-terra-gold/20">
          <dt class="mt-1 text-xs md:text-sm text-terra-mid font-sans">{{ f.label }}</dt>
          <dd class="text-gold-foil font-serif text-2xl md:text-4xl font-bold">{{ f.value }}</dd>
        </div>
      </dl>
    </section>

    <!-- 3. BẢN ĐỒ & QUY HOẠCH -->
    <section class="py-16 md:py-24 bg-white" data-aos="fade-up">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading>{{ qterra.ui.mapTitle }}</SectionHeading>
        <div class="mt-8 md:mt-10 flex justify-center" data-aos="zoom-in">
          <TabList v-model="activeTab" :tabs="planTabs" :label="qterra.ui.chooseMap" />
        </div>
        <div class="mt-8 md:mt-10" data-aos="fade-up" data-aos-delay="200">
          <Transition name="fade" mode="out-in">
            <ImageMagnifier :key="activePlan.key" :src="activePlan.src" :alt="activePlan.alt" :zoom-level="activePlan.zoom" />
          </Transition>
        </div>
      </div>
    </section>

    <!-- 4. BẢNG GIÁ -->
    <section id="bang-gia" class="relative overflow-hidden bg-terra-paper py-16 md:py-24 border-t-4 border-terra-gold">
      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading :sub="qterra.priceNote" data-aos="fade-up">{{ qterra.ui.priceTitle }}</SectionHeading>
        <div class="mt-10 md:mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <article v-for="(item, i) in dynamicProducts" :key="item.key" class="flex flex-col overflow-hidden bg-white shadow-sm border border-terra-gold/20 group" data-aos="fade-up" :data-aos-delay="i * 100">
            <div class="aspect-[4/3] overflow-hidden bg-gray-100 relative">
              <img :src="item.image" :alt="item.title" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            </div>
            <div class="flex flex-1 flex-col p-5 md:p-6 text-center font-sans">
              <h3 class="font-serif text-lg md:text-xl font-bold text-terra-ink">{{ item.title }}</h3>
              <p v-if="item.area" class="mt-2 md:mt-3 text-xs md:text-sm text-terra-mid">{{ qterra.ui.area }} <strong class="text-terra-ink">{{ item.area }}</strong></p>
              <p v-if="item.price" class="mt-1 text-xs md:text-sm text-terra-mid">{{ qterra.ui.priceFrom }} <strong class="text-terra-red">{{ item.price }}</strong></p>
              <button type="button" class="mt-5 md:mt-6 w-full bg-terra-red px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-terra-red-deep focus:outline-none" @click="askAndTrack('bang-gia', item.title)">
                {{ qterra.ui.getDetailPrice }}
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
    <!-- Bài tổng quan + tài liệu do trang quản trị nhập -->
    <!-- Video dự án từ kênh YouTube công ty -->
    <ProjectVideos project-code="QTerra" />

    <!-- Pháp lý & chính sách bán hàng -->
    <ProjectDocs project-code="QTerra" />
    <ProjectExtras project-code="QTerra" />

    <!-- Tin tức dự án -->
    <ProjectNews project-code="QTerra" />

    <!-- 6. TỔNG QUAN + FORM -->
    <section class="border-t-2 border-terra-gold bg-white py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-12">
          <div class="space-y-12 md:space-y-20 lg:col-span-7 font-sans">
            <!-- Tổng quan -->
            <div id="tong-quan" data-aos="fade-right">
              <h2 class="font-serif text-2xl md:text-4xl font-bold text-terra-red">{{ qterra.ui.overviewTitle }}</h2>
              <p class="mt-4 md:mt-5 leading-relaxed text-terra-dark text-sm md:text-base">{{ qterra.intro }}</p>
              <dl class="mt-6 md:mt-8 divide-y divide-terra-gold/30 border-y border-terra-gold/30 text-sm md:text-base">
                <div v-for="[k, v] in qterra.overview" :key="k" class="grid gap-1 py-3 sm:grid-cols-[170px,1fr] sm:gap-4 hover:bg-terra-gold-bg transition-colors">
                  <dt class="font-semibold text-terra-mid">{{ k }}</dt>
                  <dd class="text-terra-ink">{{ v }}</dd>
                </div>
              </dl>
            </div>

            <!-- Vị trí -->
            <div id="vi-tri" data-aos="fade-up">
              <h2 class="font-serif text-2xl md:text-4xl font-bold text-terra-red">{{ qterra.ui.locationTitle }}</h2>
              <p class="mt-4 md:mt-5 leading-relaxed text-terra-dark text-sm md:text-base">{{ qterra.location.lead }}</p>
              <p class="mt-4 leading-relaxed text-terra-dark text-sm md:text-base">{{ qterra.ui.streetsBefore }} {{ qterra.location.streets.join(', ') }}.</p>
              
              <h3 class="mt-8 md:mt-10 font-serif text-xl font-bold text-terra-ink">{{ qterra.ui.travel }}</h3>
              <ul class="mt-4 grid gap-3 sm:grid-cols-2">
                <li v-for="d in qterra.location.distances" :key="d.place" class="flex items-center justify-between border-l-4 border-terra-gold bg-white shadow-sm px-4 py-3 hover:shadow-md transition-shadow text-sm md:text-base">
                  <span class="text-terra-ink">{{ d.place }}</span>
                  <strong class="text-terra-red">{{ d.time }}</strong>
                </li>
              </ul>

              <h3 class="mt-8 md:mt-10 font-serif text-xl font-bold text-terra-ink">{{ qterra.ui.advantages }}</h3>
              <ol class="mt-4 space-y-4 md:space-y-5">
                <li v-for="(a, i) in qterra.location.advantages" :key="a.title" class="flex gap-4 group">
                  <span class="text-gold-foil w-8 shrink-0 text-right font-serif text-2xl md:text-3xl font-black leading-none group-hover:scale-110 transition-transform">{{ i + 1 }}</span>
                  <div>
                    <h4 class="font-bold text-terra-ink text-sm md:text-base">{{ a.title }}</h4>
                    <p class="mt-1 leading-relaxed text-terra-dark text-xs md:text-sm">{{ a.text }}</p>
                  </div>
                </li>
              </ol>
            </div>

            <!-- Tiện ích -->
            <div id="tien-ich" data-aos="fade-up">
              <h2 class="font-serif text-2xl md:text-4xl font-bold text-terra-red">{{ qterra.ui.amenitiesTitle }}</h2>
              <div class="mt-6 md:mt-8"><ImageGallery :items="dynamicAmenities" /></div>
              <div class="mt-8 md:mt-10 grid gap-8 sm:grid-cols-2 text-sm md:text-base">
                <div>
                  <h3 class="font-serif text-xl font-bold text-terra-ink">{{ qterra.ui.inside }}</h3>
                  <ul class="mt-4 space-y-2">
                    <li v-for="a in qterra.amenities.inside" :key="a" class="flex gap-3 text-terra-dark">
                      <span class="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-terra-red"></span>{{ a }}
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 class="font-serif text-xl font-bold text-terra-ink">{{ qterra.ui.outside }}</h3>
                  <ul class="mt-4 space-y-2">
                    <li v-for="a in qterra.amenities.outside" :key="a" class="flex gap-3 text-terra-dark">
                      <span class="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-terra-gold"></span>{{ a }}
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <!-- Layout căn hộ -->
            <div id="mat-bang" data-aos="fade-up">
              <h2 class="font-serif text-2xl md:text-4xl font-bold text-terra-red">{{ qterra.ui.layoutTitle }}</h2>
              <p class="mt-4 md:mt-5 leading-relaxed text-terra-dark text-sm md:text-base">{{ qterra.design }}</p>
              <dl class="mt-6 md:mt-8 divide-y divide-terra-gold/30 border-y border-terra-gold/30 text-sm md:text-base">
                <div v-for="[k, v] in qterra.floors" :key="k" class="grid gap-1 py-3 sm:grid-cols-[120px,1fr] sm:gap-4 hover:bg-terra-gold-bg transition-colors">
                  <dt class="font-bold text-terra-gold-dark">{{ k }}</dt>
                  <dd class="text-terra-ink">{{ v }}</dd>
                </div>
              </dl>

              <h3 class="mt-8 md:mt-10 font-serif text-xl font-bold text-terra-ink">{{ qterra.ui.layouts }}</h3>
              <div class="mt-4 flex justify-center">
                <TabList v-model="layoutTab" :tabs="qterra.layouts" :label="qterra.ui.chooseLayout" />
              </div>
              <div class="mt-6">
                <button type="button" class="block w-full focus:outline-none overflow-hidden group" :aria-label="fill(qterra.ui.zoomLayout, activeLayout.label)" @click="layoutViewer = 0">
                  <img :src="activeLayout.src" :alt="fill(qterra.ui.layoutAlt, activeLayout.label)" loading="lazy" class="h-auto w-full group-hover:scale-105 transition-transform duration-500" />
                </button>
              </div>
              <Lightbox v-model="layoutViewer" :items="[{ src: activeLayout.src, caption: fill(qterra.ui.layoutCaption, activeLayout.label) }]" />
            </div>

            <!-- Tiến độ -->
            <div id="tien-do" data-aos="fade-up">
              <h2 class="font-serif text-2xl md:text-4xl font-bold text-terra-red">{{ qterra.ui.progressTitle }}</h2>
              <p class="mt-4 md:mt-5 leading-relaxed text-terra-dark text-sm md:text-base">{{ qterra.progress.summary }}</p>
              <div class="mt-6"><ImageGallery :items="dynamicGallery" aspect="aspect-[16/10]" /></div>
              <ul class="mt-6 md:mt-8 space-y-3 text-sm md:text-base">
                <li v-for="l in qterra.legal" :key="l" class="flex items-start gap-3 text-terra-ink">
                  <BrandIcon name="check" :size="20" class="mt-0.5 shrink-0 text-terra-red" /> {{ l }}
                </li>
              </ul>
              <button type="button" class="mt-6 md:mt-8 border border-terra-red px-6 py-3 font-semibold text-terra-red transition-colors hover:bg-terra-red hover:text-white focus:outline-none w-full md:w-auto" @click="ask('phap-ly')">
                {{ qterra.ui.getLegal }}
              </button>
            </div>

            <!-- FAQ -->
            <div id="hoi-dap" data-aos="fade-up">
              <h2 class="mb-4 md:mb-6 font-serif text-2xl md:text-4xl font-bold text-terra-red">{{ qterra.ui.faqTitle }}</h2>
              <FaqAccordion :items="qterra.faq" />
            </div>
          </div>

          <!-- Form dính -->
          <div id="lead-form" class="lg:col-span-5" data-aos="fade-left">
            <div class="top-28 border-t-4 border-terra-red bg-white p-6 md:p-8 shadow-2xl lg:sticky rounded-sm">
              <h2 class="font-serif text-2xl md:text-3xl font-bold text-terra-ink">{{ qterra.ui.formTitle }}</h2>
              <p class="mb-6 mt-3 text-xs md:text-sm leading-relaxed text-terra-mid font-sans">{{ qterra.ui.formSub }}</p>
              <LeadForm project="QTerra" source="sticky-form" tone="light" />
              <p class="mt-6 border-t border-terra-gold/20 pt-4 text-center text-xs md:text-sm text-terra-mid font-sans">
                {{ qterra.ui.hotline }}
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
import ProjectDocs from '@/components/ProjectDocs.vue'
import { computed, ref, onMounted } from 'vue'
import AOS from 'aos'
import BrandIcon from '@/components/BrandIcon.vue'
import FaqAccordion from '@/components/FaqAccordion.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import ImageMagnifier from '@/components/ImageMagnifier.vue'
import LeadForm from '@/components/LeadForm.vue'
import Lightbox from '@/components/Lightbox.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import TabList from '@/components/TabList.vue'
import ProjectNews from '@/components/ProjectNews.vue'
import ProjectExtras from '@/components/ProjectExtras.vue' // IMPORT MỚI
import { company } from '@/data/company'
import { qterra as qterraBase, qterraI18n } from '@/data/qterra'
import { localize, t } from '@/i18n'
import { loadMedia, loadProducts } from '@/composables/useProjectMedia'
import { useLeadModal } from '@/composables/useLeadModal'
import { useSeo } from '@/composables/useSeo'
import { trackEvent } from '@/utils/tracking'

import imgBanner from '../assets/img-qterra/Bannner.jpg'
import imgPhoiCanh from '../assets/img-qterra/phoi-canh-q-terra.jpg'
import imgViTri from '../assets/img-qterra/vi-tri-du-an-can-ho-q-terra.jpg'
import imgTang3_20 from '../assets/img-qterra/tang-3-11-12a-20.jpg'
import imgTang12 from '../assets/img-qterra/tang-12.jpg'
import imgTang22_39 from '../assets/img-qterra/tang-22-30-32-39.jpg'
import imgTang31 from '../assets/img-qterra/tang-31.jpg'
import imgStudio from '../assets/img-qterra/can-ho-studio.png'
import img1PN from '../assets/img-qterra/q-terra-1-phong-ngu.jpg'
import img2PN from '../assets/img-qterra/q-terra-2-phong-ngu.jpg'
import img2PNGoc from '../assets/img-qterra/q-terra-2-phong-ngu-can-goc.jpg'

// Dữ liệu dự án theo ngôn ngữ đang chọn
const qterra = localize(qterraBase, qterraI18n)
const fill = (tpl, name) => tpl.replace('{name}', name)

useSeo({
  title: qterra.ui.seoTitle,
  description: qterra.ui.seoDesc,
  image: imgBanner
})

const { openLead } = useLeadModal()
const askAndTrack = (source, interest = '') => {
  trackEvent('View_Price', { project: 'QTerra', type: interest })
  openLead({ project: qterra.code, interest, source })
}
const ask = (source, interest = '') => openLead({ project: qterra.code, interest, source })

const activeTab = ref('phoi-canh')
const P = qterra.ui.plans // [nhãn tab, mô tả ảnh] theo ngôn ngữ
const plans = {
  'phoi-canh': { src: imgPhoiCanh, alt: P['phoi-canh'][1], zoom: 3 },
  'vi-tri': { src: imgViTri, alt: P['vi-tri'][1], zoom: 2.5 },
  'tang-3-20': { src: imgTang3_20, alt: P['tang-3-20'][1], zoom: 2.5 },
  'tang-12': { src: imgTang12, alt: P['tang-12'][1], zoom: 2.5 },
  'tang-22-39': { src: imgTang22_39, alt: P['tang-22-39'][1], zoom: 2.5 },
  'tang-31': { src: imgTang31, alt: P['tang-31'][1], zoom: 2.5 }
}
const planTabs = Object.keys(plans).map((key) => ({ key, label: P[key][0] }))
const activePlan = computed(() => ({ key: activeTab.value, ...plans[activeTab.value] }))

const layoutTab = ref('studio')
const layoutViewer = ref(null)
const activeLayout = computed(() => qterra.layouts.find((l) => l.key === layoutTab.value))

const productImages = { studio: imgStudio, '1pn': img1PN, '2pn': img2PN, '2pn-goc': img2PNGoc }
const staticProducts = qterra.products.map((p) => ({ ...p, image: productImages[p.key], key: p.key }))

// Ảnh / sản phẩm từ trang quản trị (EN/ZH: chỉ dùng khi đã dịch)
const dynamicGallery = ref([])
const fetchGallery = async () => { dynamicGallery.value = await loadMedia('QTerra', 'GALLERY', qterra.progress.photos, { name: "Q'Terra", defaultCaption: 'Tiến độ cập nhật' }) }
const dynamicAmenities = ref([])
const fetchAmenities = async () => { dynamicAmenities.value = await loadMedia('QTerra', 'AMENITIES', qterra.amenities.gallery, { name: "Q'Terra", defaultCaption: 'Tiện ích nội khu' }) }
const dynamicProducts = ref([])
const fetchProducts = async () => {
  const list = await loadProducts('QTerra', staticProducts)
  dynamicProducts.value = list.map((p) => ({ ...p, area: p.area ?? p.tier }))
}

onMounted(async () => {
  trackEvent('View_Project', { project_name: 'QTerra' })
  await Promise.all([fetchGallery(), fetchProducts(), fetchAmenities()]) 
  setTimeout(() => { AOS.refresh() }, 100)
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
