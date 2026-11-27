<template>
  <AdminModal :model-value="modelValue" :title="title" size="xl" @update:model-value="$emit('update:modelValue', $event)">
    <div class="mb-4 flex flex-wrap items-center gap-2">
      <select v-model="project" class="rounded border px-3 py-2 text-sm" @change="load">
        <option value="">Tất cả dự án</option>
        <option value="GLOBAL_NEWS">Ảnh bài viết</option>
        <option value="NEWS">Ảnh bìa tin tức</option>
        <option v-for="p in projects" :key="p.projectCode" :value="p.projectCode">{{ p.projectName }}</option>
      </select>
      <input v-model="q" type="search" placeholder="Tìm theo chú thích..." class="min-w-[180px] flex-1 rounded border px-3 py-2 text-sm" />
      <label class="cursor-pointer rounded bg-terra-ink px-4 py-2 text-sm font-bold text-white hover:bg-black">
        {{ uploading ? 'Đang tải...' : '+ Tải ảnh mới' }}
        <input type="file" accept="image/*" class="hidden" :disabled="uploading" @change="upload" />
      </label>
    </div>

    <p v-if="loading" class="py-10 text-center text-sm text-gray-500">Đang tải kho ảnh...</p>
    <p v-else-if="!filtered.length" class="py-10 text-center text-sm text-gray-500">Chưa có ảnh. Bấm "Tải ảnh mới".</p>
    <div v-else class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
      <button v-for="m in filtered" :key="m.id" type="button" class="group overflow-hidden rounded-lg border-2 text-left transition"
        :class="selected?.id === m.id ? 'border-terra-red ring-2 ring-terra-red/30' : 'border-transparent hover:border-terra-gold'" @click="selected = m">
        <img :src="assetUrl(m.filePath)" :alt="m.altText || m.caption || ''" class="aspect-[4/3] w-full bg-gray-100 object-cover" loading="lazy" />
        <span class="block truncate px-2 py-1 text-xs text-gray-600">{{ m.caption || 'Không chú thích' }}</span>
      </button>
    </div>

    <template #footer>
      <button type="button" class="rounded border px-4 py-2 text-sm font-semibold" @click="$emit('update:modelValue', false)">Hủy</button>
      <button type="button" :disabled="!selected" class="rounded bg-terra-red px-5 py-2 text-sm font-bold text-white disabled:opacity-40" @click="choose">Chọn ảnh này</button>
    </template>
  </AdminModal>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import AdminModal from './AdminModal.vue'
import adminApi, { apiMessage } from '@/utils/adminApi'
import { assetUrl } from '@/utils/assets'
import { useAdminData } from '@/composables/useAdminData'
import { useToast } from '@/composables/useToast'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: 'Chọn ảnh từ kho' },
  projectCode: { type: String, default: '' },
  uploadCategory: { type: String, default: 'INLINE_IMAGE' }
})
const emit = defineEmits(['update:modelValue', 'select'])
const { projects, loadProjects } = useAdminData()
const toast = useToast()

const project = ref(props.projectCode)
const items = ref([])
const q = ref('')
const loading = ref(false)
const uploading = ref(false)
const selected = ref(null)

const isImage = (m) => /\.(jpe?g|png|webp|gif)$/i.test(m.filePath || '')
const filtered = computed(() => {
  const k = q.value.trim().toLowerCase()
  return items.value.filter((m) => isImage(m) && (!k || (m.caption || '').toLowerCase().includes(k)))
})

const load = async () => {
  loading.value = true
  try {
    const res = await adminApi.get('/admin/media', { params: { projectCode: project.value || undefined } })
    items.value = res.data?.data || []
  } catch (e) {
    toast.error(apiMessage(e, 'Không tải được kho ảnh'))
  } finally {
    loading.value = false
  }
}

const upload = async (e) => {
  const file = e.target.files?.[0]
  e.target.value = ''
  if (!file) return
  uploading.value = true
  const fd = new FormData()
  fd.append('file', file)
  fd.append('projectCode', project.value || 'GLOBAL_NEWS')
  fd.append('category', props.uploadCategory)
  fd.append('caption', file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '))
  try {
    const res = await adminApi.post('/admin/media/upload', fd)
    items.value.unshift(res.data.data)
    selected.value = res.data.data
  } catch (err) {
    toast.error(apiMessage(err, 'Tải ảnh thất bại'))
  } finally {
    uploading.value = false
  }
}

const choose = () => {
  emit('select', selected.value)
  emit('update:modelValue', false)
}

watch(() => props.modelValue, (open) => {
  if (open) {
    selected.value = null
    project.value = props.projectCode && props.projectCode !== 'GLOBAL' ? props.projectCode : ''
    loadProjects()
    load()
  }
})
</script>
