<template>
  <Teleport to="body">
    <!-- Backdrop fade riêng + panel fade/scale (desktop) hoặc slide-up (mobile) riêng,
         2 tầng animation độc lập nên cảm giác tự nhiên hơn 1 fade chung. -->
    <Transition name="modal-backdrop">
      <div v-if="state.open" class="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="lead-modal-title" @click.self="closeLead">
        <Transition name="modal-panel" appear>
          <div class="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-md border-t-4 border-terra-red bg-white p-7 shadow-2xl sm:rounded-sm">
            <button ref="closeBtn" type="button" class="absolute right-3 top-3 rounded-full p-2 text-terra-mid hover:bg-terra-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-red" :aria-label="t('common.close')" @click="closeLead">
              <BrandIcon name="close" :size="22" />
            </button>
            <p v-if="state.kicker" class="mb-2 inline-block rounded-full bg-terra-red/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-terra-red">{{ state.kicker }}</p>
            <h2 id="lead-modal-title" class="pr-8 font-serif text-2xl font-black text-terra-ink">{{ state.title || t('modal.title') }}</h2>
            <p class="mb-6 mt-2 text-sm text-terra-mid">{{ state.sub || t('modal.sub') }}</p>
            <LeadForm :key="formKey" :project="state.project" :preset-interest="state.interest" :source="state.source || 'modal'" @success="onSuccess" />
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import BrandIcon from './BrandIcon.vue'
import LeadForm from './LeadForm.vue'
import { useLeadModal } from '@/composables/useLeadModal'
import { t } from '@/i18n'

const { state, closeLead } = useLeadModal()
const closeBtn = ref(null)
const formKey = ref(0)

const onKey = (e) => {
  if (e.key === 'Escape') closeLead()
}
const onSuccess = () => {
  /* giữ modal mở để khách thấy thông báo; khách tự đóng */
}

watch(
  () => state.open,
  async (open) => {
    if (open) {
      formKey.value += 1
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
/* Lớp nền (backdrop) tối dần/sáng dần */
.modal-backdrop-enter-active,
.modal-backdrop-leave-active {
  transition: opacity 0.25s ease;
}
.modal-backdrop-enter-from,
.modal-backdrop-leave-to {
  opacity: 0;
}

/* Khung form: fade + trượt nhẹ từ dưới lên (tự nhiên cho cả bottom-sheet trên
   mobile lẫn modal giữa màn hình trên desktop) */
.modal-panel-enter-active {
  transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
.modal-panel-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.modal-panel-enter-from,
.modal-panel-leave-to {
  opacity: 0;
  transform: translateY(24px) scale(0.98);
}

@media (prefers-reduced-motion: reduce) {
  .modal-backdrop-enter-active,
  .modal-backdrop-leave-active,
  .modal-panel-enter-active,
  .modal-panel-leave-active {
    transition: none !important;
  }
}
</style>
