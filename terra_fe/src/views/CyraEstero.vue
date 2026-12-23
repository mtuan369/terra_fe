<template>
  <div class="overflow-x-clip">
    <!-- ===== HERO ===== -->
    <section class="relative flex min-h-[78vh] items-end overflow-hidden bg-terra-ink md:min-h-[86vh] md:items-center">
      <picture>
        <source media="(max-width: 767px)" :srcset="p.hero.mobile" />
        <img :src="p.hero.desktop" :alt="p.ui.heroAlt" class="absolute inset-0 h-full w-full object-cover" fetchpriority="high" />
      </picture>
      <div class="absolute inset-0 bg-gradient-to-t from-terra-ink/95 via-terra-ink/40 to-transparent md:bg-gradient-to-r md:from-terra-ink/90 md:via-terra-ink/40"></div>

      <div class="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-24 sm:px-6 md:py-20 lg:px-8">
        <div class="max-w-2xl text-center md:text-left">
          <span data-aos="fade-down" class="inline-block rounded-full border border-terra-gold-light/60 bg-black/30 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-terra-gold-light backdrop-blur-sm">{{ p.ui.badge }}</span>
          <h1 data-aos="fade-up" data-aos-delay="150" class="mt-5 font-serif text-5xl font-bold uppercase leading-none tracking-wide text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.7)] md:text-8xl">
            Cyra Estero
            <span class="mt-2 block text-2xl font-normal tracking-[0.35em] text-terra-gold-light md:text-4xl">{{ p.ui.city }}</span>
          </h1>
          <p data-aos="fade-up" data-aos-delay="300" class="mt-6 font-serif text-xl italic text-terra-light md:text-3xl">{{ p.tagline }}</p>
          <p data-aos="fade-up" data-aos-delay="400" class="mt-3 text-sm text-terra-light/90 md:text-base">{{ p.heroLine }}</p>
          <div data-aos="fade-up" data-aos-delay="550" class="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
            <button type="button" class="btn-red w-full sm:w-auto" @click="ask('hero')">{{ p.ui.ctaPrice }}</button>
            <a :href="`tel:${company.hotline}`" class="btn-outline-gold w-full text-center sm:w-auto" @click="trackEvent('Click_Hotline', { location: 'hero_project', project: p.code })">{{ t('common.call') }} {{ company.hotlineText }}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Mục lục nhanh: đưa mọi thông tin dự án lên ngay đầu trang -->
    <ProjectQuickNav />

    <!-- ===== CON SỐ NỔI BẬT ===== -->
    <section class="border-b border-terra-gold/30 bg-white" data-aos="fade-up">
      <dl class="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-terra-gold/30 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        <div v-for="f in p.facts" :key="f.label" class="flex flex-col-reverse border-b border-terra-gold/20 px-3 py-6 text-center md:border-b-0 md:py-7">
          <dt class="mt-1 text-xs text-terra-mid md:text-sm">{{ f.label }}</dt>
          <dd class="text-gold-foil font-serif text-3xl font-bold md:text-5xl">{{ f.value }}</dd>
        </div>
      </dl>
    </section>

    <!-- ===== PHỐ SÔNG ===== -->
    <section class="bg-terra-paper py-16 md:py-24">
      <div class="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div data-aos="fade-right">
          <p class="text-sm font-bold uppercase tracking-[0.3em] text-terra-gold-dark">{{ p.ui.kicker }}</p>
          <h2 class="mt-3 font-serif text-3xl font-bold text-terra-red md:text-5xl">{{ p.ui.riverTitle }}</h2>
          <div class="mt-5 h-1 w-16 bg-brand-strip"></div>
          <p class="mt-6 font-serif text-lg italic leading-relaxed text-terra-dark">{{ p.phoSong }}</p>
          <p class="mt-4 leading-relaxed text-terra-dark">{{ p.intro }}</p>
          <div class="mt-8 grid grid-cols-2 gap-4 text-sm">
            <div class="border-l-4 border-terra-gold bg-white p-4 shadow-sm">
              <p class="text-terra-mid">{{ p.ui.unitArea }}</p>
              <p class="mt-1 font-serif text-xl font-bold text-terra-ink">{{ locale === 'en' ? '32.18 – 73.14 m²' : locale === 'zh' ? '32.18 – 73.14 m²' : '32,18 – 73,14 m²' }}</p>
            </div>
            <div class="border-l-4 border-terra-gold bg-white p-4 shadow-sm">
              <p class="text-terra-mid">{{ p.ui.developer }}</p>
              <p class="mt-1 font-serif text-xl font-bold text-terra-ink">CNT Group</p>
            </div>
          </div>
        </div>
        <div class="relative" data-aos="fade-left">
          <img :src="p.overviewBg" :alt="p.ui.riverAlt" loading="lazy" class="aspect-[4/3] w-full rounded-sm object-cover shadow-2xl" />
          <div class="absolute -bottom-6 -left-4 hidden bg-terra-red px-6 py-4 text-white shadow-xl md:block">
            <p class="font-serif text-3xl font-bold">100%</p>
            <p class="text-xs uppercase tracking-widest">{{ p.ui.loggia }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== VỊ TRÍ ===== -->
    <section id="vi-tri" class="bg-white py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading :sub="p.location.lead">{{ p.ui.locationTitle }}</SectionHeading>
        <div class="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <div data-aos="fade-up">
            <ImageMagnifier :src="isMobile ? p.location.mapMobile : p.location.map" :alt="p.ui.mapAlt" :zoom-level="2.2" />
          </div>
          <ol class="space-y-5" data-aos="fade-left">
            <li v-for="g in p.location.groups" :key="g.time" class="flex gap-4 border border-terra-gold/30 bg-terra-paper p-5">
              <div class="shrink-0 text-center">
                <p class="text-gold-foil font-serif text-4xl font-black leading-none">{{ g.time }}</p>
                <p class="mt-1 text-[11px] font-bold uppercase tracking-widest text-terra-mid">{{ p.ui.minutes }}</p>
              </div>
              <ul class="space-y-1.5 text-sm text-terra-ink">
                <li v-for="pl in g.places" :key="pl" class="flex gap-2"><span class="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-terra-red"></span>{{ pl }}</li>
              </ul>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <!-- ===== 6 LÝ DO ===== -->
    <section class="bg-terra-ink py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading tone="light">{{ p.ui.reasonsTitle }}</SectionHeading>
        <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <article v-for="(r, i) in p.reasons" :key="r.title" class="group overflow-hidden bg-white/[0.04] ring-1 ring-white/10" data-aos="fade-up" :data-aos-delay="(i % 3) * 100">
            <div class="relative aspect-[16/10] overflow-hidden">
              <img :src="r.img" :alt="r.title + ' – ' + p.name" loading="lazy" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span class="absolute left-4 top-4 font-serif text-4xl font-black text-white/90 drop-shadow">0{{ i + 1 }}</span>
            </div>
            <div class="p-6">
              <h3 class="font-serif text-xl font-bold text-terra-gold-light">{{ r.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-terra-light">{{ r.text }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ===== TIỆN ÍCH ===== -->
    <section id="tien-ich" class="bg-terra-paper py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading :sub="p.amenities.intro">{{ p.ui.amenitiesTitle }}</SectionHeading>
        <div class="mt-10 grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4">
          <figure v-for="(a, i) in p.amenities.highlights" :key="a.title" class="group relative cursor-zoom-in overflow-hidden"
            :class="i < 2 ? 'col-span-2 md:col-span-3 aspect-[16/10]' : 'col-span-1 md:col-span-2 aspect-square md:aspect-[4/3]'"
            data-aos="fade-up" :data-aos-delay="i * 80" @click="openAmenity(i)">
            <img :src="a.img" :alt="a.title + ' – ' + p.name" loading="lazy" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-10 font-serif text-sm font-bold text-white md:text-lg">{{ a.title }}</figcaption>
          </figure>
        </div>

        <h3 class="mt-14 text-center font-serif text-2xl font-bold text-terra-ink">{{ p.ui.amenityPlans }}</h3>
        <div class="mt-6 flex justify-center"><TabList v-model="amenityTab" :tabs="p.amenities.plans" :label="p.ui.chooseAmenityPlan" /></div>
        <div class="mt-6">
          <Transition name="fade" mode="out-in">
            <ImageMagnifier :key="amenityTab" :src="amenityPlan.src" :alt="fill(p.ui.amenityPlanAlt, amenityPlan.label)" :zoom-level="2.2" />
          </Transition>
        </div>
      </div>
    </section>

    <!-- ===== MẶT BẰNG TẦNG ===== -->
    <section id="mat-bang" class="bg-white py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading :sub="p.ui.floorSub">{{ p.ui.floorTitle }}</SectionHeading>
        <div class="mt-8 flex justify-center"><TabList v-model="floorTab" :tabs="p.floorPlans" :label="p.ui.chooseFloor" /></div>
        <div class="mt-8 grid gap-6 lg:grid-cols-[1fr_260px] lg:items-start">
          <Transition name="fade" mode="out-in">
            <ImageMagnifier :key="floorTab" :src="floorPlan.src" :alt="fill(p.ui.floorAlt, floorPlan.label)" :zoom-level="2.5" />
          </Transition>
          <div class="border border-terra-gold/30 bg-terra-paper p-5">
            <p class="font-serif text-lg font-bold text-terra-ink">{{ floorPlan.label }}</p>
            <p class="mt-1 text-sm text-terra-mid">{{ p.ui.perFloor }}</p>
            <p class="mt-4 text-xs font-bold uppercase tracking-widest text-terra-gold-dark">{{ p.ui.unitTypes }}</p>
            <ul class="mt-2 space-y-2 text-sm font-semibold">
              <li v-for="(ty, ti) in floorPlan.types" :key="ty" class="flex items-center gap-2"><span class="h-3 w-3 rounded-sm" :style="{ background: typeColor(floorPlanBase.types[ti] || ty) }"></span>{{ ty }}</li>
            </ul>
            <p class="mt-4 text-xs leading-relaxed text-terra-mid">{{ p.ui.zoomHint }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== LAYOUT CĂN HỘ ===== -->
    <section id="layout" class="border-t border-terra-gold/20 bg-terra-paper py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading :sub="p.ui.layoutSub">{{ p.ui.layoutTitle }}</SectionHeading>
        <div class="mt-8 flex justify-center"><TabList v-model="unitTab" :tabs="unitTabs" :label="p.ui.chooseUnit" /></div>
        <Transition name="fade" mode="out-in">
          <div :key="unitTab" class="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div class="overflow-hidden border border-terra-gold/30 bg-white">
              <ImageMagnifier v-if="unitImage(unit)" :src="unitImage(unit)" :alt="fill(p.ui.unitLayoutAlt, `${unit.code} ${unit.rooms}`)" :zoom-level="2" />
              <div v-else class="relative">
                <img :src="floorForUnit(unit)" :alt="fill(p.ui.unitPosAlt, unit.code)" loading="lazy" class="w-full" />
                <span class="absolute bottom-3 left-3 bg-terra-ink/80 px-3 py-1 text-xs font-semibold text-white">{{ fill(p.ui.unitPos, unit.code) }}</span>
              </div>
            </div>
            <div>
              <p class="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest text-terra-ink" :style="{ background: unit.color }">{{ unitLabel(unit) }}</p>
              <h3 class="mt-4 font-serif text-3xl font-bold text-terra-ink md:text-4xl">{{ fill(p.ui.unitTitle, unit.code) }}</h3>
              <p class="mt-1 text-lg font-semibold text-terra-gold-dark">{{ unit.rooms }}</p>
              <dl class="mt-6 grid grid-cols-2 gap-4">
                <div class="border-l-4 border-terra-red bg-white p-4 shadow-sm"><dt class="text-xs text-terra-mid">{{ p.ui.netArea }}</dt><dd class="mt-1 font-serif text-2xl font-bold">{{ unit.net }} m²</dd></div>
                <div class="border-l-4 border-terra-gold bg-white p-4 shadow-sm"><dt class="text-xs text-terra-mid">{{ p.ui.grossArea }}</dt><dd class="mt-1 font-serif text-2xl font-bold">{{ unit.gross }} m²</dd></div>
              </dl>
              <p class="mt-5 leading-relaxed text-terra-dark">{{ unit.note }}</p>
              <button type="button" class="btn-red mt-7 w-full sm:w-auto" @click="ask('layout', unitLabel(unit))">{{ fill(p.ui.unitPrice, unit.code) }}</button>
            </div>
          </div>
        </Transition>
      </div>
    </section>

    <!-- ===== BẢNG GIÁ ===== -->
    <section id="bang-gia" class="border-t-4 border-terra-gold bg-white py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading :sub="p.ui.productsSub">{{ p.ui.productsTitle }}</SectionHeading>
        <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <article v-for="(item, i) in dynamicProducts" :key="item.key" class="group flex flex-col overflow-hidden border border-terra-gold/20 bg-white shadow-sm" data-aos="fade-up" :data-aos-delay="(i % 3) * 100">
            <div class="relative aspect-[4/3] overflow-hidden bg-gray-100">
              <img :src="item.image" :alt="item.imageAlt || item.title + ' – ' + p.name" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            </div>
            <div class="flex flex-1 flex-col p-5 text-center md:p-6">
              <h3 class="font-serif text-lg font-bold text-terra-ink md:text-xl">{{ item.title }}</h3>
              <p v-if="item.area" class="mt-2 text-sm text-terra-mid">{{ p.ui.area }} <strong class="text-terra-ink">{{ item.area }}</strong></p>
              <p v-if="item.price" class="mt-1 text-sm text-terra-mid">{{ p.ui.price }} <strong class="text-terra-red">{{ item.price }}</strong></p>
              <UnitPhotos class="mt-3 block" project="CyraEstero" :type="cyraUnitKey(item)" />
              <div class="mt-auto pt-5"><button type="button" class="w-full bg-terra-red px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-terra-red-deep" @click="ask('bang-gia', item.title)">{{ p.ui.getDetailPrice }}</button></div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ===== THƯ VIỆN ===== -->
    <section id="thu-vien" class="border-t border-terra-gold/20 bg-terra-paper py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading>{{ p.ui.mediaTitle }}</SectionHeading>
        <div class="mt-10"><ImageGallery :items="dynamicGallery" /></div>

        <div v-if="p.videos.length" class="mt-12 grid gap-6 md:grid-cols-2">
          <div v-for="v in p.videos" :key="v.id" class="relative aspect-video overflow-hidden bg-black shadow-lg">
            <iframe v-if="playing === v.id" :src="`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`" :title="v.title" class="absolute inset-0 h-full w-full" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
            <button v-else type="button" class="group absolute inset-0" :aria-label="v.title" @click="playVideo(v)">
              <img :src="v.poster" :alt="v.title" loading="lazy" class="h-full w-full object-cover opacity-80 transition group-hover:opacity-100" />
              <span class="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-terra-red text-white shadow-xl transition group-hover:scale-110">
                <svg class="ml-1 h-7 w-7" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              </span>
              <span class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-left font-semibold text-white">{{ v.title }}</span>
            </button>
          </div>
        </div>

        <a :href="p.brochure.url" target="_blank" rel="noopener" class="mx-auto mt-10 flex max-w-xl items-center gap-4 border border-terra-gold/50 bg-white p-4 shadow-sm transition hover:border-terra-red" @click="trackEvent('Download_Document', { project: p.code, document: 'thong-tin-du-an.pdf' })">
          <img :src="p.brochure.cover" :alt="p.ui.brochureAlt" loading="lazy" class="h-20 w-16 shrink-0 object-cover" />
          <span class="flex-1"><span class="block font-serif font-bold text-terra-ink">{{ p.brochure.title }}</span><span class="text-sm text-terra-mid">{{ p.ui.brochureSub }}</span></span>
          <BrandIcon name="download" :size="24" class="text-terra-red" />
        </a>
      </div>
    </section>

    <!-- ===== ĐỐI TÁC ===== -->
    <section class="bg-white py-14">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p class="text-center text-sm font-bold uppercase tracking-[0.3em] text-terra-gold-dark">{{ p.ui.builtBy }}</p>
        <ul class="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
          <li v-for="pt in p.partners" :key="pt.name" class="flex flex-col items-center gap-3 text-center">
            <div class="flex h-20 w-full items-center justify-center border border-gray-100 bg-white px-4"><img :src="pt.logo" :alt="pt.name" loading="lazy" class="max-h-14 max-w-full object-contain" /></div>
            <span class="text-xs font-semibold text-terra-mid">{{ pt.role }}<br /><b class="text-terra-ink">{{ pt.name }}</b></span>
          </li>
        </ul>
        <p class="mt-8 text-center text-sm text-terra-mid">{{ p.ui.agentBefore }} <b class="text-terra-red">{{ p.ui.agentStrong }}</b> {{ p.ui.agentAfter }}</p>
      </div>
    </section>

    <!-- Bài tổng quan + tài liệu do trang quản trị nhập -->
    <!-- Pháp lý & chính sách bán hàng -->
    <ProjectDocs project-code="CyraEstero" />
    <ProjectExtras :project-code="p.code" />

    <!-- Tin tức dự án -->
    <ProjectNews :project-code="p.code" />

    <!-- ===== TỔNG QUAN + HỎI ĐÁP + FORM ===== -->
    <section class="border-t-2 border-terra-gold bg-white py-16 md:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-12">
          <div class="space-y-12 md:space-y-20 lg:col-span-7">
            <div id="tong-quan" data-aos="fade-right">
              <h2 class="font-serif text-2xl font-bold text-terra-red md:text-4xl">{{ p.ui.overviewTitle }}</h2>
              <dl class="mt-6 divide-y divide-terra-gold/30 border-y border-terra-gold/30 text-sm md:text-base">
                <div v-for="[k, v] in p.overview" :key="k" class="grid gap-1 py-3 transition-colors hover:bg-terra-gold-bg sm:grid-cols-[170px,1fr] sm:gap-4">
                  <dt class="font-semibold text-terra-mid">{{ k }}</dt>
                  <dd class="text-terra-ink">{{ v }}</dd>
                </div>
              </dl>
              <p class="mt-4 text-xs italic text-terra-mid">{{ p.ui.overviewNote }}</p>
            </div>
            <div id="hoi-dap" data-aos="fade-up">
              <h2 class="mb-6 font-serif text-2xl font-bold text-terra-red md:text-4xl">{{ p.ui.faqTitle }}</h2>
              <FaqAccordion :items="p.faq" />
            </div>
          </div>

          <div id="lead-form" class="lg:col-span-5" data-aos="fade-left">
            <div class="top-28 rounded-sm border-t-4 border-terra-red bg-white p-6 shadow-2xl md:p-8 lg:sticky">
              <h2 class="font-serif text-2xl font-bold text-terra-ink md:text-3xl">{{ p.ui.formTitle }}</h2>
              <p class="mb-6 mt-3 text-sm leading-relaxed text-terra-mid">{{ p.ui.formSub }}</p>
              <LeadForm :project="p.code" source="sticky-form" tone="light" />
              <p class="mt-6 border-t border-terra-gold/20 pt-4 text-center text-sm text-terra-mid">
                {{ p.ui.hotline }}
                <a :href="`tel:${company.hotline}`" class="ml-1 font-bold text-terra-red hover:text-terra-red-deep">{{ company.hotlineText }}</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <Lightbox v-model="amenityView" :items="amenityItems" />
  </div>
</template>

<script setup>
import UnitPhotos from '@/components/UnitPhotos.vue'
import ProjectQuickNav from '@/components/ProjectQuickNav.vue'
import ProjectDocs from '@/components/ProjectDocs.vue'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import axios from 'axios'
import AOS from 'aos'
import BrandIcon from '@/components/BrandIcon.vue'
import FaqAccordion from '@/components/FaqAccordion.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import ImageMagnifier from '@/components/ImageMagnifier.vue'
import LeadForm from '@/components/LeadForm.vue'
import Lightbox from '@/components/Lightbox.vue'
import ProjectExtras from '@/components/ProjectExtras.vue'
import ProjectNews from '@/components/ProjectNews.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import TabList from '@/components/TabList.vue'
import { company } from '@/data/company'
import { cyraestero as pBase, cyraesteroI18n } from '@/data/cyraestero'
import { hasTx, locale, localize, t, tx } from '@/i18n'
import { useLeadModal } from '@/composables/useLeadModal'
import { useSeo } from '@/composables/useSeo'
import { API_BASE, assetUrl } from '@/utils/assets'
import { trackEvent } from '@/utils/tracking'

// Dữ liệu dự án theo ngôn ngữ đang chọn
const p = localize(pBase, cyraesteroI18n)
const fill = (tpl, name) => tpl.replace('{name}', name)
// Nhãn loại căn theo ngôn ngữ (VD "1PN+1" -> "1BR+1" / "一居室+1")
const unitLabel = (u) => u.rooms.split(' – ')[0]

useSeo({
  title: p.ui.seoTitle,
  description: p.ui.seoDesc,
  image: p.ogImage,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'ApartmentComplex',
    name: p.name,
    description: p.intro,
    image: [p.ogImage, p.hero.desktop],
    numberOfAccommodationUnits: 210,
    address: { '@type': 'PostalAddress', streetAddress: p.ui.street, addressLocality: 'Quy Nhon', addressRegion: 'Gia Lai', addressCountry: 'VN' },
    amenityFeature: p.amenities.highlights.map((a) => ({ '@type': 'LocationFeatureSpecification', name: a.title, value: true }))
  }
})

const { openLead } = useLeadModal()
const ask = (source, interest = '') => {
  trackEvent('View_Price', { project: p.code, type: interest })
  openLead({ project: p.code, interest, source })
}

// ---- Mặt bằng tiện ích / tầng / layout ----
const amenityTab = ref('tang-tret')
const amenityPlan = computed(() => p.amenities.plans.find((x) => x.key === amenityTab.value))
const floorTab = ref('tang-3a')
const floorPlan = computed(() => p.floorPlans.find((x) => x.key === floorTab.value))
const floorPlanBase = computed(() => pBase.floorPlans.find((x) => x.key === floorTab.value)) // để lấy màu theo loại căn gốc
const unitTabs = p.units.map((u) => ({ key: u.code, label: `${u.code} · ${unitLabel(u)}` }))
const unitTab = ref('ST.01')
const unit = computed(() => p.units.find((u) => u.code === unitTab.value))
const floorForUnit = (u) => (u.type === '3PN' ? p.floorPlans[2].src : u.type === '2PN+1' ? p.floorPlans[1].src : p.floorPlans[0].src)

const TYPE_COLORS = { Studio: '#9cc79a', '1PN+1': '#e9cf6b', '2PN': '#eaa6a6', '2PN+1': '#9ec3e6', '3PN': '#9ec3e6' }
const typeColor = (t) => TYPE_COLORS[t.split(' ')[0]] || '#ddd'

// Ảnh layout từng căn: tải lên Admin › Kho ảnh › Cyra Estero › Mặt bằng, chú thích chứa mã căn (VD "ST.01")
const layoutImages = ref([])
const unitImage = (u) => {
  const m = layoutImages.value.find((x) => (x.caption || x.altText || '').toUpperCase().replace(/\s/g, '').includes(u.code.toUpperCase()))
  return m ? assetUrl(m.filePath) : u.image || ''
}

const isMobile = ref(false)
const onResize = () => { isMobile.value = window.innerWidth < 768 }

// ---- Tiện ích: xem ảnh lớn ----
const amenityView = ref(null)
const amenityItems = p.amenities.highlights.map((a) => ({ src: a.img, caption: a.title }))
const openAmenity = (i) => { amenityView.value = i }

// ---- Video: chỉ tải YouTube khi bấm xem (trang nhẹ hơn) ----
const playing = ref('')
const playVideo = (v) => {
  playing.value = v.id
  trackEvent('Play_Video', { project: p.code, video: v.id })
}

// ---- Bảng giá + thư viện ảnh: ưu tiên dữ liệu nhập trong trang quản trị ----
const dynamicProducts = ref(p.products.map((x) => ({ ...x })))
const dynamicGallery = ref(p.gallery)
const isImg = (m) => /\.(jpe?g|png|webp|gif)$/i.test(m.filePath || '')

const fetchAdminData = async () => {
  const [prod, gal, plans] = await Promise.allSettled([
    axios.get(`${API_BASE}/public/products/${p.code}`),
    axios.get(`${API_BASE}/public/media/${p.code}/GALLERY`),
    axios.get(`${API_BASE}/public/media/${p.code}/FLOOR_PLAN`)
  ])
  if (prod.status === 'fulfilled') {
    const list = prod.value.data?.data || []
    // Trang EN/ZH chỉ dùng sản phẩm admin khi tất cả đã có tên dịch
    if (list.length && list.every((it) => hasTx(it, ['title']))) dynamicProducts.value = list.map((it) => ({ key: String(it.id), title: tx(it, 'title'), area: tx(it, 'areaOrTier'), price: tx(it, 'price'), image: it.imagePath ? assetUrl(it.imagePath) : p.products[0].image, imageAlt: locale.value === 'vi' ? it.imageAlt : '' }))
  }
  if (gal.status === 'fulfilled') {
    const list = (gal.value.data?.data || []).filter(isImg)
    if (list.length) dynamicGallery.value = [...list.map((m, i) => ({ src: assetUrl(m.filePath), caption: locale.value === 'vi' ? m.caption || m.altText || p.name : t('media.imageN', { name: p.name, n: i + 1 }) })), ...p.gallery]
  }
  if (plans.status === 'fulfilled') layoutImages.value = (plans.value.data?.data || []).filter(isImg)
}

onMounted(async () => {
  onResize()
  window.addEventListener('resize', onResize, { passive: true })
  trackEvent('View_Project', { project_name: p.code })
  await fetchAdminData()
  setTimeout(() => AOS.refresh(), 100)
})
onBeforeUnmount(() => window.removeEventListener('resize', onResize))
// Loại căn của thẻ sản phẩm (kể cả sản phẩm admin nhập) -> bộ ảnh layout tương ứng
const cyraUnitKey = (item) => {
  if (['studio', '1pn', '2pn', '2pn1', '3pn'].includes(item.key)) return item.key
  const t = String(item.title || '').toLowerCase().replace(/\s/g, '')
  if (t.includes('studio')) return 'studio'
  if (/2(pn|br)\+1|两居室\+1/.test(t)) return '2pn1'
  if (/1(pn|br)|一居/.test(t)) return '1pn'
  if (/2(pn|br)|两居/.test(t)) return '2pn'
  if (/3(pn|br)|三居/.test(t)) return '3pn'
  return ''
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
