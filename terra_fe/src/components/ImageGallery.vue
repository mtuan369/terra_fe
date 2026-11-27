<template>
  <div class="relative group w-full overflow-hidden">
    <!-- Thêm :key="items.length" để fix triệt để lỗi đơ slider khi gọi API -->
    <swiper
      :key="items.length"
      :modules="[Navigation, Pagination, Autoplay]"
      :slides-per-view="1"
      :space-between="20"
      :navigation="{ nextEl: '.swiper-next', prevEl: '.swiper-prev' }"
      :pagination="{ clickable: true }"
      :autoplay="{ delay: 4000, disableOnInteraction: false }"
      :breakpoints="{
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
      }"
      class="w-full pb-12"
    >
      <swiper-slide v-for="(item, i) in items" :key="item.src" class="overflow-hidden rounded-sm bg-terra-ink border border-terra-gold/20 shadow-md">
        <button type="button" class="block w-full focus:outline-none relative group/item" :aria-label="t('media.viewNamed', { name: item.caption })" @click="open = i">
          <!-- Đã thêm class 'aspect-[4/3]' cố định và object-cover để ảnh không bị vỡ -->
          <img :src="item.src" :alt="item.caption" loading="lazy" class="w-full object-cover transition-transform duration-700 group-hover/item:scale-110" :class="aspect || 'aspect-[4/3]'" />
          <span class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-12 text-left text-sm font-semibold text-white tracking-wide">
            {{ item.caption }}
          </span>
        </button>
      </swiper-slide>
    </swiper>

    <button class="swiper-prev absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 shadow text-terra-ink flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-terra-gold hover:text-white -ml-5 group-hover:-ml-2 hidden md:flex">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
    </button>
    <button class="swiper-next absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 shadow text-terra-ink flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-terra-gold hover:text-white -mr-5 group-hover:-mr-2 hidden md:flex">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
    </button>

    <Lightbox v-model="open" :items="items" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Lightbox from './Lightbox.vue'
import { t } from '@/i18n'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

defineProps({
  items: { type: Array, required: true },
  aspect: { type: String, default: 'aspect-[4/3]' }
})

const open = ref(null)
</script>

<style>
.swiper-pagination-bullet-active {
  background-color: #9a1b1f !important;
}
.swiper-button-disabled {
  opacity: 0.3 !important;
  cursor: not-allowed;
}
</style>
