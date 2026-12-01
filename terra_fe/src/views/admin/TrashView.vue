<template>
  <div class="space-y-4">
    <div class="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      Bài viết, sản phẩm, khách hàng và ảnh bị xóa được giữ ở đây <b>30 ngày</b> rồi tự xóa vĩnh viễn.
      Bấm <b>Khôi phục</b> nếu lỡ xóa nhầm. Sao lưu toàn bộ dữ liệu hằng ngày được làm riêng trên máy chủ.
    </div>

    <div class="flex flex-wrap gap-2">
      <button v-for="f in filters" :key="f.key" type="button" class="rounded-full border px-4 py-1.5 text-sm font-semibold"
        :class="filter === f.key ? 'border-terra-red bg-terra-red text-white' : 'border-gray-300 bg-white text-terra-ink hover:bg-gray-50'"
        @click="filter = f.key">{{ f.label }} <span class="opacity-70">({{ count(f.key) }})</span></button>
    </div>

    <p v-if="loading" class="py-10 text-center text-sm text-gray-500">Đang tải...</p>
    <p v-else-if="!shown.length" class="rounded-lg border border-dashed bg-white py-12 text-center text-sm text-gray-500">Thùng rác trống.</p>

    <ul v-else class="divide-y rounded-lg border bg-white">
      <li v-for="it in shown" :key="it.id" class="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center">
        <span class="w-24 shrink-0 rounded bg-gray-100 px-2 py-1 text-center text-xs font-bold text-gray-600">{{ typeLabel[it.itemType] || it.itemType }}</span>
        <div class="min-w-0 flex-1">
          <p class="truncate font-semibold text-terra-ink">{{ it.title || '(không tên)' }}</p>
          <p class="text-xs text-gray-500">Xóa lúc {{ fmt(it.deletedAt) }} bởi {{ it.deletedBy || 'admin' }} · còn {{ daysLeft(it.deletedAt) }} ngày</p>
        </div>
        <div class="flex gap-2">
          <button type="button" class="rounded bg-green-600 px-3 py-1.5 text-sm font-bold text-white hover:bg-green-700 disabled:opacity-50" :disabled="busy === it.id" @click="restore(it)">Khôi phục</button>
          <button type="button" class="rounded border border-gray-300 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50" :disabled="busy === it.id" @click="purge(it)">Xóa vĩnh viễn</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import adminApi, { apiMessage } from '@/utils/adminApi'
import { useToast } from '@/composables/useToast'

const toast = useToast()
const items = ref([])
const loading = ref(true)
const busy = ref(null)
const filter = ref('')
const RETENTION = 30
const typeLabel = { NEWS: 'Bài viết', PRODUCT: 'Sản phẩm', LEAD: 'Khách hàng', MEDIA: 'Ảnh' }
const filters = [{ key: '', label: 'Tất cả' }, ...Object.entries(typeLabel).map(([key, label]) => ({ key, label }))]

const shown = computed(() => items.value.filter((i) => !filter.value || i.itemType === filter.value))
const count = (k) => items.value.filter((i) => !k || i.itemType === k).length
const fmt = (s) => (s ? new Date(s).toLocaleString('vi-VN') : '')
const daysLeft = (s) => Math.max(0, RETENTION - Math.floor((Date.now() - new Date(s).getTime()) / 86400000))

const load = async () => {
  loading.value = true
  try {
    items.value = (await adminApi.get('/admin/trash')).data.data || []
  } catch (e) {
    toast.error(apiMessage(e, 'Không tải được thùng rác'))
  } finally {
    loading.value = false
  }
}

const restore = async (it) => {
  busy.value = it.id
  try {
    const res = await adminApi.post(`/admin/trash/${it.id}/restore`)
    items.value = items.value.filter((x) => x.id !== it.id)
    toast.success(res.data.message)
  } catch (e) {
    toast.error(apiMessage(e, 'Không khôi phục được'))
  } finally {
    busy.value = null
  }
}

const purge = async (it) => {
  if (!confirm(`Xóa vĩnh viễn "${it.title}"? Thao tác này KHÔNG hoàn tác được.`)) return
  busy.value = it.id
  try {
    await adminApi.delete(`/admin/trash/${it.id}`)
    items.value = items.value.filter((x) => x.id !== it.id)
    toast.success('Đã xóa vĩnh viễn')
  } catch (e) {
    toast.error(apiMessage(e, 'Không xóa được'))
  } finally {
    busy.value = null
  }
}

onMounted(load)
</script>
