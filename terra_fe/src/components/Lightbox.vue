<template>
  <Teleport to="body">
    <Transition name="lightbox-fade" appear>
      <div v-if="modelValue !== null" class="fixed inset-0 z-[90] flex flex-col bg-black/92" role="dialog" aria-modal="true" :aria-label="current?.caption || t('media.view')" @click.self="close">
        <div class="flex items-center justify-between px-4 py-3 text-white">
          <p class="text-sm text-terra-light">
            <span v-if="items.length > 1">{{ modelValue + 1 }} / {{ items.length }}</span>
            <span v-if="current?.caption" :class="items.length > 1 ? 'ml-3' : ''">{{ current.caption }}</span>
          </p>
          <button ref="closeBtn" type="button" class="rounded-full p-2 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-gold-light" :aria-label="t('common.close')" @click="close">
            <BrandIcon name="close" :size="26" />
          </button>
        </div>

        <div class="relative flex-1 overflow-auto" @click.self="close">
          <!-- key theo modelValue: đổi ảnh (bấm mũi tên/vuốt) cũng có hiệu ứng
               chuyển cảnh riêng, không chỉ lúc mở/đóng lightbox -->
          <Transition name="lightbox-slide" mode="out-in">
            <img
              v-if="current"
              :key="modelValue"
              :src="current.src"
              :alt="current.caption || alt || t('media.projectImage')"
              class="mx-auto my-auto block max-h-full select-none"
              :class="zoomed ? 'max-w-none w-[220%] cursor-zoom-out' : 'max-w-full object-contain cursor-zoom-in h-full'"
              @click="zoomed = !zoomed"
            />
          </Transition>
        </div>

        <template v-if="items.length > 1">
          <button type="button" class="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-3 text-white hover:bg-black/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-gold-light" :aria-label="t('media.prev')" @click="step(-1)">
            <BrandIcon name="chevron-left" />
          </button>
          <button type="button" class="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-3 text-white hover:bg-black/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-gold-light" :aria-label="t('media.next')" @click="step(1)">
            <BrandIcon name="chevron-right" />
          </button>
        </template>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import BrandIcon from './BrandIcon.vue'
import { t } from '@/i18n'

// modelValue = chỉ số ảnh đang mở, null = đóng
const props = defineProps({
  modelValue: { type: Number, default: null },
  items: { type: Array, required: true },
  alt: { type: String, default: '' }
})
const emit = defineEmits(['update:modelValue'])

const zoomed = ref(false)
const closeBtn = ref(null)
const current = computed(() => (props.modelValue === null ? null : props.items[props.modelValue]))

const close = () => emit('update:modelValue', null)
const step = (d) => {
  zoomed.value = false
  emit('update:modelValue', (props.modelValue + d + props.items.length) % props.items.length)
}

const onKey = (e) => {
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowLeft' && props.items.length > 1) step(-1)
  else if (e.key === 'ArrowRight' && props.items.length > 1) step(1)
}

watch(
  () => props.modelValue,
  async (v) => {
    if (v !== null) {
      zoomed.value = false
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKey)
      await nextTick()
      closeBtn.value?.focus()
    } else {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKey)
})
</script>

<style scoped>
/* Mở/đóng toàn bộ lightbox: fade nền đen */
.lightbox-fade-enter-active,
.lightbox-fade-leave-active {
  transition: opacity 0.25s ease;
}
.lightbox-fade-enter-from,
.lightbox-fade-leave-to {
  opacity: 0;
}

/* Chuyển ảnh trong lightbox (bấm mũi tên trái/phải) */
.lightbox-slide-enter-active,
.lightbox-slide-leave-active {
  transition: opacity 0.18s ease;
}
.lightbox-slide-enter-from,
.lightbox-slide-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .lightbox-fade-enter-active,
  .lightbox-fade-leave-active,
  .lightbox-slide-enter-active,
  .lightbox-slide-leave-active {
    transition: none !important;
  }
}
</style>
