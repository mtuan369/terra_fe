<template>
  <Teleport to="body">
    <Transition name="am-fade">
      <div v-if="modelValue" class="fixed inset-0 z-[120] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4" @click.self="close">
        <div class="flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-xl bg-white shadow-2xl sm:rounded-xl" :class="widthClass" role="dialog" aria-modal="true">
          <div class="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h3 class="font-bold text-terra-ink">{{ title }}</h3>
            <button type="button" class="rounded-full p-1.5 text-gray-500 hover:bg-gray-100" aria-label="Đóng" @click="close">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <div class="flex-1 overflow-y-auto p-5"><slot /></div>
          <div v-if="$slots.footer" class="flex flex-wrap justify-end gap-2 border-t border-gray-100 bg-gray-50 px-5 py-3"><slot name="footer" /></div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, onBeforeUnmount, watch } from 'vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '' },
  size: { type: String, default: 'md' } // sm | md | lg | xl
})
const emit = defineEmits(['update:modelValue'])
const close = () => emit('update:modelValue', false)
const widthClass = computed(() => ({ sm: 'sm:max-w-md', md: 'sm:max-w-xl', lg: 'sm:max-w-3xl', xl: 'sm:max-w-5xl' })[props.size])

const onKey = (e) => { if (e.key === 'Escape') close() }
watch(() => props.modelValue, (v) => {
  if (v) window.addEventListener('keydown', onKey)
  else window.removeEventListener('keydown', onKey)
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<style scoped>
.am-fade-enter-active, .am-fade-leave-active { transition: opacity 0.2s ease; }
.am-fade-enter-from, .am-fade-leave-to { opacity: 0; }
</style>
