<template>
  <div class="w-full flex justify-center" data-aos="fade-up">
    <div
      ref="container"
      class="relative w-full max-w-5xl overflow-hidden rounded-sm border border-terra-gold/30 shadow-2xl cursor-crosshair bg-white group"
      @mousemove="onMouseMove"
      @mouseenter="isHovering = true"
      @mouseleave="isHovering = false"
    >
      <!-- Vùng ảnh chính tương tác -->
      <button 
        type="button" 
        class="w-full block focus:outline-none" 
        :aria-label="t('media.detail', { name: alt || t('media.floorPlan') })"
        @click="viewer = 0"
      >
        <img
          :src="src"
          :alt="alt || t('media.floorPlan')"
          class="w-full h-auto object-contain transition-transform duration-300 ease-out will-change-transform"
          :style="imgStyle"
          loading="lazy"
        />
      </button>

      <!-- Badge hướng dẫn (Desktop) - Nhẹ nhàng, sang trọng -->
      <div class="absolute bottom-5 right-5 pointer-events-none hidden lg:flex items-center gap-2 bg-terra-ink/85 backdrop-blur text-terra-gold-light text-sm px-4 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
        <BrandIcon name="zoom" :size="16" />
        <span class="font-medium tracking-wide">{{ t('media.clickFull') }}</span>
      </div>

      <!-- Badge hướng dẫn (Mobile) -->
      <div class="absolute bottom-3 right-3 pointer-events-none lg:hidden flex items-center gap-1.5 bg-terra-ink/85 backdrop-blur text-terra-gold-light text-xs px-3 py-1.5 shadow-lg">
        <BrandIcon name="zoom" :size="14" />
        <span class="font-medium">{{ t('media.tapDetail') }}</span>
      </div>
    </div>

    <!-- Giữ lại Lightbox để khách có thể xem ảnh gốc sắc nét nhất -->
    <Lightbox v-model="viewer" :items="[{ src, caption: alt }]" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import BrandIcon from './BrandIcon.vue'
import Lightbox from './Lightbox.vue'
import { t } from '@/i18n'

const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' },
  zoomLevel: { type: Number, default: 2.2 } // Độ phóng to vừa phải, không làm vỡ nét
})

const container = ref(null)
const isHovering = ref(false)
const x = ref(50)
const y = ref(50)
const viewer = ref(null)

// Tính toán tọa độ chuột theo % để dịch chuyển tâm phóng to
const onMouseMove = (e) => {
  if (!container.value) return
  const { left, top, width, height } = container.value.getBoundingClientRect()
  x.value = ((e.clientX - left) / width) * 100
  y.value = ((e.clientY - top) / height) * 100
}

// Style phản hồi thời gian thực
const imgStyle = computed(() => {
  if (!isHovering.value) {
    return {
      transform: 'scale(1)',
      transformOrigin: 'center center'
    }
  }
  return {
    transform: `scale(${props.zoomLevel})`,
    transformOrigin: `${x.value}% ${y.value}%`
  }
})
</script>
