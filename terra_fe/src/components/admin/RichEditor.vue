<template>
  <!-- Bộ bảo vệ: nếu trình soạn thảo đầy đủ gặp lỗi khi khởi động, vẫn có khung soạn thảo đơn giản để viết bài -->
  <RichEditorCore v-if="!failed" :model-value="modelValue" :project-code="projectCode" @update:model-value="(v) => $emit('update:modelValue', v)" />
  <div v-else class="rounded-md border border-amber-300 bg-white">
    <p class="border-b border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
      Trình soạn thảo đầy đủ chưa tải được (thử nhấn Ctrl+F5). Tạm thời bạn vẫn viết và dán nội dung (kể cả bảng, ảnh) vào khung dưới đây được.
    </p>
    <div
      ref="box"
      contenteditable="true"
      class="simple-editor min-h-[420px] px-4 py-3 leading-relaxed focus:outline-none"
      @input="$emit('update:modelValue', $event.target.innerHTML)"
    ></div>
  </div>
</template>

<script setup>
import { nextTick, onErrorCaptured, ref, watch } from 'vue'
import RichEditorCore from './RichEditorCore.vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  projectCode: { type: String, default: '' }
})
defineEmits(['update:modelValue'])

const failed = ref(false)
const box = ref(null)

onErrorCaptured((err) => {
  console.error('[RichEditor] Lỗi trình soạn thảo, chuyển sang chế độ đơn giản:', err)
  failed.value = true
  return false
})

// Nạp nội dung vào khung đơn giản (không ghi đè khi đang gõ)
watch([failed, () => props.modelValue], async () => {
  if (!failed.value) return
  await nextTick()
  if (box.value && document.activeElement !== box.value && box.value.innerHTML !== props.modelValue) box.value.innerHTML = props.modelValue || ''
}, { immediate: true })
</script>

<style scoped>
.simple-editor :deep(table) { border-collapse: collapse; width: 100%; }
.simple-editor :deep(td), .simple-editor :deep(th) { border: 1px solid #d9c9a3; padding: 4px 8px; }
.simple-editor :deep(img) { max-width: 100%; }
</style>
