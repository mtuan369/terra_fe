<template>
  <div class="overflow-x-clip">
    <section class="relative flex min-h-[70vh] md:min-h-[80vh] items-center overflow-hidden bg-terra-ink">
      <img :src="imgBanner" :alt="altara.ui.heroAlt" class="absolute inset-0 h-full w-full object-cover object-center md:object-top" fetchpriority="high" />
      <div class="absolute inset-0 bg-gradient-to-r from-terra-ink/95 via-terra-ink/45 to-transparent"></div>

      <div class="relative z-10 mx-auto flex w-full max-w-7xl justify-center md:justify-end px-4 py-16 sm:px-6 lg:px-8">
        <div class="max-w-2xl text-center md:text-right">
          <p data-aos="fade-down" class="mb-3 md:mb-4 inline-block border-l-4 md:border-l-0 md:border-r-4 border-terra-red pl-4 md:pl-0 md:pr-4 font-serif text-base md:text-lg text-terra-gold-light">{{ altara.heroLine }}</p>
          <h1 data-aos="fade-left" data-aos-delay="200" class="font-serif text-5xl md:text-8xl font-bold text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">Altara</h1>
          <p data-aos="fade-up" data-aos-delay="400" class="mt-4 md:mt-5 font-serif text-base md:text-2xl italic leading-relaxed text-terra-light">{{ altara.tagline }}</p>
          <div data-aos="fade-up" data-aos-delay="600" class="mt-8 md:mt-10 flex flex-col md:flex-row justify-center md:justify-end gap-4">
            <button type="button" class="btn-red w-full md:w-auto" @click="askAndTrack('hero')">{{ altara.ui.ctaPrice }}</button>
            <a :href="`tel:${company.hotline}`" @click="trackEvent('Click_Hotline', { location: 'hero_project', project: 'Altara' })" class="btn-outline-gold w-full md:w-auto text-center">{{ t('common.call') }} {{ company.hotlineText }}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Mục lục nhanh: đưa mọi thông tin dự án lên ngay đầu trang -->
    <ProjectQuickNav />

    <section class="border-b border-terra-gold/30 bg-white" data-aos="fade-up">
      <dl class="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-terra-gold/30 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        <div v-for="f in altara.facts" :key="f.label" class="flex flex-col-reverse px-4 py-6 md:py-7 text-center border-b md:border-b-0 border-terra-gold/20">
          <dt class="mt-1 text-xs md:text-sm text-terra-mid font-sans">{{ f.label }}</dt>
          <dd class="text-gold-foil font-serif text-2xl md:text-4xl font-bold">{{ f.value }}</dd>
        </div>
      </dl>
    </section>

    <section class="py-16 bg-terra-paper border-t border-terra-gold/20" data-aos="fade-up">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading :sub="altara.ui.gallerySub">{{ altara.ui.galleryTitle }}</SectionHeading>
        <div class="mt-10">
          <ImageGallery :items="dynamicGallery" />
        </div>
      </div>
    </section>

    <section id="bang-gia" class="relative overflow-hidden bg-white py-16 md:py-24 border-t-4 border-terra-gold">
      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading data-aos="fade-up">{{ altara.ui.priceTitle }}</SectionHeading>
        <div class="mt-10 md:mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <article v-for="(item, i) in dynamicProducts" :key="item.key" class="flex flex-col overflow-hidden bg-white shadow-sm border border-terra-gold/20 group" data-aos="fade-up" :data-aos-delay="i * 100">
            <div class="aspect-[4/3] overflow-hidden bg-gray-100 relative">
              <img :src="item.image || imgBanner" :alt="item.imageAlt || item.title" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" :style="item.image ? null : { objectPosition: ['15% 50%', '50% 50%', '85% 50%', '30% 30%'][i % 4] }" />
              <!-- Chưa có ảnh riêng cho loại căn: hiện nhãn loại căn + diện tích để các thẻ phân biệt rõ -->
              <div v-if="!item.image" class="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-terra-ink/85 via-terra-ink/20 to-transparent p-4 text-left text-white">
                <span class="w-fit bg-terra-red px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider">{{ item.title }}</span>
                <span v-if="item.area" class="mt-1 font-serif text-2xl font-bold text-terra-gold-light drop-shadow">{{ item.area }}</span>
              </div>
            </div>
            <div class="flex flex-1 flex-col p-5 md:p-6 text-center font-sans">
              <h3 class="font-serif text-lg md:text-xl font-bold text-terra-ink">{{ item.title }}</h3>
              <p v-if="item.area" class="mt-2 text-xs md:text-sm text-terra-mid">{{ altara.ui.area }} <strong class="text-terra-ink">{{ item.area }}</strong></p>
              <p v-if="item.price" class="mt-1 text-xs md:text-sm text-terra-mid">{{ altara.ui.priceFrom }} <strong class="text-terra-red">{{ item.price }}</strong></p>
              <button type="button" class="mt-5 md:mt-6 w-full bg-terra-red px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-terra-red-deep focus:outline-none" @click="askAndTrack('bang-gia', item.title)">
                {{ altara.ui.getDetailPrice }}
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
    <!-- Bài tổng quan + tài liệu do trang quản trị nhập -->
    <!-- Video dự án từ kênh YouTube công ty -->
    <ProjectVideos project-code="Altara" />

    <!-- Pháp lý & chính sách bán hàng -->
    <ProjectDocs project-code="Altara" />
    <ProjectExtras project-code="Altara" />

    <!-- Tin tức dự án -->
    <ProjectNews project-code="Altara" />

    <section class="border-t-2 border-terra-gold bg-white py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-12">
          <div class="space-y-12 md:space-y-20 lg:col-span-7 font-sans">
            <div id="tong-quan" data-aos="fade-right">
              <h2 class="font-serif text-2xl md:text-4xl font-bold text-terra-red">{{ altara.ui.overviewTitle }}</h2>
              <p class="mt-4 md:mt-5 leading-relaxed text-terra-dark text-sm md:text-base">{{ altara.intro }}</p>
              <dl class="mt-6 md:mt-8 divide-y divide-terra-gold/30 border-y border-terra-gold/30 text-sm md:text-base">
                <div v-for="[k, v] in altara.overview" :key="k" class="grid gap-1 py-3 sm:grid-cols-[170px,1fr] sm:gap-4 hover:bg-terra-gold-bg transition-colors">
                  <dt class="font-semibold text-terra-mid">{{ k }}</dt>
                  <dd class="text-terra-ink">{{ v }}</dd>
                </div>
              </dl>
            </div>

            <div id="hoi-dap" data-aos="fade-up">
              <h2 class="mb-4 md:mb-6 font-serif text-2xl md:text-4xl font-bold text-terra-red">{{ altara.ui.faqTitle }}</h2>
              <FaqAccordion :items="altara.faq" />
            </div>
          </div>

          <div id="lead-form" class="lg:col-span-5" data-aos="fade-left">
            <div class="top-28 border-t-4 border-terra-red bg-white p-6 md:p-8 shadow-2xl lg:sticky rounded-sm">
              <h2 class="font-serif text-2xl md:text-3xl font-bold text-terra-ink">{{ altara.ui.formTitle }}</h2>
              <p class="mb-6 mt-3 text-xs md:text-sm leading-relaxed text-terra-mid font-sans">{{ altara.ui.formSub }}</p>
              <LeadForm project="Altara" source="sticky-form" tone="light" />
              <p class="mt-6 border-t border-terra-gold/20 pt-4 text-center text-xs md:text-sm text-terra-mid font-sans">
                {{ altara.ui.hotline }}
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
import { ref, onMounted } from 'vue'
import AOS from 'aos'
import FaqAccordion from '@/components/FaqAccordion.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import LeadForm from '@/components/LeadForm.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import ProjectNews from '@/components/ProjectNews.vue'
import ProjectExtras from '@/components/ProjectExtras.vue' // IMPORT MỚI
import { company } from '@/data/company'
import { altara as altaraBase, altaraI18n } from '@/data/altara'
import { locale, localize, t } from '@/i18n'
import { loadMedia, loadProducts } from '@/composables/useProjectMedia'
import { useLeadModal } from '@/composables/useLeadModal'
import { useSeo } from '@/composables/useSeo'
import { trackEvent } from '@/utils/tracking'

import imgBanner from '../assets/img_altara/altara-residences-quy-nhon.jpg'

// Dữ liệu dự án theo ngôn ngữ đang chọn
const altara = localize(altaraBase, altaraI18n)

useSeo({
  title: altara.ui.seoTitle,
  description: altara.ui.seoDesc,
  image: imgBanner
})

const { openLead } = useLeadModal()
const askAndTrack = (source, interest = '') => {
  trackEvent('View_Price', { project: 'Altara', type: interest })
  openLead({ project: altara.code, interest, source })
}

const projectGallery = [{ src: imgBanner, caption: altara.ui.gallery[0] }]

// Bảng giá + thư viện ảnh lấy từ trang quản trị; chưa nhập thì dùng dữ liệu mặc định
const staticProducts = altara.products.map((p) => ({ ...p }))
const dynamicProducts = ref(staticProducts)
const fetchProducts = async () => {
  const list = await loadProducts('Altara', staticProducts)
  // Mô tả ảnh admin nhập là tiếng Việt -> chỉ dùng ở trang tiếng Việt
  dynamicProducts.value = list.map((p) => ({ ...p, area: p.area ?? p.tier, imageAlt: locale.value === 'vi' ? p.raw?.imageAlt : '' }))
}

const dynamicGallery = ref(projectGallery)
const fetchGallery = async () => { dynamicGallery.value = await loadMedia('Altara', 'GALLERY', projectGallery, { name: altara.name }) }

onMounted(async () => {
  trackEvent('View_Project', { project_name: 'Altara' })
  await Promise.all([fetchProducts(), fetchGallery()])
  setTimeout(() => { AOS.refresh() }, 100)
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
