<template>
  <div class="space-y-5">
    <!-- Bộ lọc + tải lên -->
    <div class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:p-5">
      <div class="grid gap-3 md:grid-cols-[1fr_1fr_1.4fr]">
        <label v-if="!fixedProject" class="block">
          <span class="mb-1 block text-xs font-bold text-terra-dark">Dự án</span>
          <select v-model="project" class="field" @change="load">
            <option v-for="p in projects" :key="p.projectCode" :value="p.projectCode">{{ p.projectName }}</option>
          </select>
        </label>
        <label class="block">
          <span class="mb-1 block text-xs font-bold text-terra-dark">Loại ảnh</span>
          <select v-model="category" class="field" @change="load">
            <option v-for="c in categories" :key="c.value" :value="c.value">{{ c.label }}</option>
          </select>
        </label>
        <label class="block">
          <span class="mb-1 block text-xs font-bold text-terra-dark">Chú thích chung cho ảnh tải lên <em class="font-normal text-gray-400">(dùng làm ALT)</em></span>
          <input v-model="caption" type="text" maxlength="200" placeholder="VD: Hồ bơi tràn bờ Q'Terra" class="field" />
        </label>
      </div>

      <label
        class="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-4 py-8 text-center transition-colors"
        :class="dragging ? 'border-terra-red bg-red-50' : 'border-gray-300 bg-gray-50 hover:border-terra-gold'"
        @dragover.prevent="dragging = true"
        @dragleave.prevent="dragging = false"
        @drop.prevent="onDrop"
      >
        <BrandIcon name="image" :size="34" class="text-terra-gold" />
        <span class="mt-2 font-bold text-terra-ink">{{ uploading ? `Đang tải lên ${progress}%...` : 'Kéo thả ảnh vào đây hoặc bấm để chọn' }}</span>
        <span class="mt-1 text-xs text-gray-500">Chọn được nhiều ảnh cùng lúc · JPG, PNG, WEBP, GIF, MP4, PDF · tối đa 50MB/tệp · ảnh lớn tự thu nhỏ còn 2000px</span>
        <input type="file" multiple :accept="['DOCUMENT', 'LEGAL', 'SALES_POLICY'].includes(category) ? 'application/pdf' : 'image/*,video/mp4'" class="hidden" :disabled="uploading" @change="onPick" />
      </label>
    </div>

    <!-- Lưới ảnh -->
    <div class="flex items-center justify-between">
      <p class="text-sm font-bold text-terra-ink">{{ items.length }} tệp · {{ categoryLabel }}</p>
      <button type="button" class="text-sm font-bold text-terra-red hover:underline" @click="load">Làm mới</button>
    </div>
    <p v-if="loading" class="py-10 text-center text-sm text-gray-500">Đang tải...</p>
    <p v-else-if="!items.length" class="rounded-lg border border-dashed bg-white py-12 text-center text-sm text-gray-500">Chưa có ảnh trong mục này. Website đang dùng ảnh mặc định.</p>
    <div v-else class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <div v-for="m in items" :key="m.id" class="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div class="relative aspect-[4/3] bg-gray-100">
          <img v-if="isImage(m)" :src="assetUrl(m.filePath)" :alt="m.altText || ''" class="h-full w-full object-cover" loading="lazy" />
          <a v-else :href="assetUrl(m.filePath)" target="_blank" rel="noopener" class="flex h-full items-center justify-center text-sm font-bold text-terra-red underline">{{ m.filePath.split('.').pop().toUpperCase() }} – mở tệp</a>
          <span class="absolute left-2 top-2 rounded bg-black/60 px-2 py-0.5 text-[10px] font-bold text-white">#{{ m.sortOrder || 0 }} · {{ fmtSize(m.fileSize) }}</span>
        </div>
        <div class="space-y-2 p-3">
          <input v-model="m.caption" type="text" maxlength="200" placeholder="Chú thích" class="field !py-1.5 !text-xs" @change="save(m)" />
          <input v-model="m.altText" type="text" maxlength="255" placeholder="ALT (mô tả ảnh cho Google)" class="field !py-1.5 !text-xs" @change="save(m)" />
          <div class="flex items-center gap-2">
            <label class="flex items-center gap-1 text-[11px] text-gray-500">Thứ tự <input v-model.number="m.sortOrder" type="number" class="w-14 rounded border px-1 py-0.5 text-xs" @change="save(m)" /></label>
            <button type="button" class="ml-auto text-[11px] font-bold text-gray-500 hover:text-terra-ink" @click="copy(m)">Copy link</button>
            <button type="button" class="text-[11px] font-bold text-terra-red hover:underline" @click="remove(m)">Xóa</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import BrandIcon from '@/components/BrandIcon.vue'
import adminApi, { apiMessage } from '@/utils/adminApi'
import { assetUrl } from '@/utils/assets'
import { fmtSize } from '@/utils/csv'
import { MEDIA_CATEGORIES, useAdminData } from '@/composables/useAdminData'
import { useToast } from '@/composables/useToast'

const props = defineProps({
  fixedProject: { type: String, default: '' }
})

const toast = useToast()
const { projects, loadProjects } = useAdminData()
// Ẩn các loại ảnh dùng nội bộ khỏi ô chọn khi quản lý theo dự án
const categories = MEDIA_CATEGORIES.filter((c) => !['THUMBNAIL', 'INLINE_IMAGE'].includes(c.value))

const project = ref(props.fixedProject || 'SimonaHeights')
const category = ref('GALLERY')
const caption = ref('')
const items = ref([])
const loading = ref(false)
const uploading = ref(false)
const progress = ref(0)
const dragging = ref(false)

const categoryLabel = computed(() => MEDIA_CATEGORIES.find((c) => c.value === category.value)?.label)
const isImage = (m) => /\.(jpe?g|png|webp|gif)$/i.test(m.filePath || '')

const load = async () => {
  loading.value = true
  try {
    const res = await adminApi.get('/admin/media', { params: { projectCode: project.value, category: category.value } })
    items.value = (res.data?.data || []).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0) || b.id - a.id)
  } catch (e) {
    toast.error(apiMessage(e, 'Không tải được danh sách ảnh'))
  } finally {
    loading.value = false
  }
}

const uploadFiles = async (files) => {
  if (!files.length || uploading.value) return
  uploading.value = true
  progress.value = 0
  const fd = new FormData()
  files.forEach((f) => fd.append('files', f))
  fd.append('projectCode', project.value)
  fd.append('category', category.value)
  if (caption.value.trim()) fd.append('caption', caption.value.trim())
  try {
    const res = await adminApi.post('/admin/media/upload-multiple', fd, {
      onUploadProgress: (e) => { if (e.total) progress.value = Math.round((e.loaded / e.total) * 100) }
    })
    const failed = res.data?.data?.failed || []
    toast.success(res.data?.message || 'Đã tải lên')
    failed.forEach((f) => toast.error(f))
    await load()
  } catch (e) {
    toast.error(apiMessage(e, 'Tải ảnh thất bại'))
  } finally {
    uploading.value = false
  }
}

const onPick = (e) => {
  const files = Array.from(e.target.files || [])
  e.target.value = ''
  uploadFiles(files)
}
const onDrop = (e) => {
  dragging.value = false
  uploadFiles(Array.from(e.dataTransfer?.files || []))
}

const save = async (m) => {
  try {
    await adminApi.put(`/admin/media/${m.id}`, { caption: m.caption || '', altText: m.altText || '', sortOrder: m.sortOrder || 0 })
    toast.success('Đã lưu')
  } catch (e) {
    toast.error(apiMessage(e, 'Không lưu được'))
  }
}

const remove = async (m) => {
  if (!confirm('Xóa ảnh này khỏi website?')) return
  try {
    await adminApi.delete(`/admin/media/${m.id}`)
    items.value = items.value.filter((x) => x.id !== m.id)
    toast.success('Đã xóa ảnh')
  } catch (e) {
    toast.error(apiMessage(e, 'Không xóa được'))
  }
}

const copy = async (m) => {
  const url = window.location.origin + assetUrl(m.filePath)
  try {
    await navigator.clipboard.writeText(url)
    toast.success('Đã copy đường dẫn ảnh')
  } catch {
    prompt('Đường dẫn ảnh:', url)
  }
}

watch(() => props.fixedProject, (v) => { if (v) { project.value = v; load() } })
onMounted(() => {
  loadProjects()
  load()
})
</script>

<style scoped>
.field {
  @apply w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-terra-gold focus:ring-2 focus:ring-terra-gold/30;
}
</style>
