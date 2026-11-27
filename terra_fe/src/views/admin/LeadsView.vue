<template>
  <div class="mx-auto max-w-7xl space-y-5">
    <!-- Bộ lọc -->
    <div class="grid gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:grid-cols-[1.5fr_1fr_1fr_1fr_auto]">
      <input v-model="q" type="search" placeholder="Tìm tên, số điện thoại, ghi chú..." class="field" />
      <select v-model="fProject" class="field">
        <option value="">Tất cả dự án</option>
        <option v-for="p in projects" :key="p.projectCode" :value="p.projectCode">{{ p.projectName }}</option>
      </select>
      <select v-model="fStatus" class="field">
        <option value="">Mọi trạng thái</option>
        <option v-for="s in LEAD_STATUSES" :key="s.value" :value="s.value">{{ s.label }}</option>
      </select>
      <select v-model="fDays" class="field">
        <option :value="0">Toàn thời gian</option>
        <option :value="1">Hôm nay</option>
        <option :value="7">7 ngày</option>
        <option :value="30">30 ngày</option>
        <option :value="90">90 ngày</option>
      </select>
      <div class="flex gap-2">
        <button type="button" class="rounded border border-gray-300 bg-white px-3 py-2 text-sm font-bold hover:bg-gray-50" @click="load"><BrandIcon name="refresh" :size="16" /></button>
        <button type="button" class="flex items-center gap-1.5 rounded bg-green-700 px-4 py-2 text-sm font-bold text-white hover:bg-green-800" @click="exportCsv"><BrandIcon name="download" :size="16" /> Excel</button>
      </div>
    </div>

    <div class="flex flex-wrap gap-2 text-xs font-bold">
      <span class="rounded-full bg-white px-3 py-1 shadow-sm">{{ filtered.length }} khách</span>
      <span v-for="s in LEAD_STATUSES" :key="s.value" class="rounded-full border px-3 py-1" :class="s.cls">{{ s.label }}: {{ countBy(s.value) }}</span>
    </div>

    <p v-if="loading" class="py-12 text-center text-sm text-gray-500">Đang tải...</p>
    <p v-else-if="!filtered.length" class="rounded-xl border border-dashed bg-white py-12 text-center text-sm text-gray-500">Không có khách phù hợp bộ lọc.</p>

    <!-- Bảng (desktop) -->
    <div v-else class="hidden overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm lg:block">
      <table class="min-w-full divide-y divide-gray-200 text-sm">
        <thead class="bg-gray-50 text-left text-xs font-bold uppercase text-gray-500">
          <tr><th class="px-4 py-3">Thời gian</th><th class="px-4 py-3">Khách hàng</th><th class="px-4 py-3">Dự án</th><th class="px-4 py-3">Nguồn / Trang</th><th class="px-4 py-3">Trạng thái</th><th class="px-4 py-3">Ghi chú nội bộ</th><th class="px-4 py-3"></th></tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
          <tr v-for="l in filtered" :key="l.id" class="align-top hover:bg-red-50/30">
            <td class="whitespace-nowrap px-4 py-3 text-xs text-gray-500">{{ fmtDateTime(l.createdAt) }}</td>
            <td class="px-4 py-3">
              <p class="font-bold">{{ l.fullName }}</p>
              <a :href="'tel:' + l.phone" class="font-mono font-bold text-terra-red hover:underline">{{ l.phone }}</a>
              <a :href="'https://zalo.me/' + l.phone.replace(/^\+84/, '0')" target="_blank" rel="noopener" class="ml-2 text-xs font-bold text-[#0068ff]">Zalo</a>
            </td>
            <td class="px-4 py-3"><span class="whitespace-nowrap rounded-full bg-terra-gold-bg px-2 py-1 text-xs font-bold text-terra-gold-dark">{{ projectName(l.targetProject) }}</span></td>
            <td class="max-w-[260px] px-4 py-3 text-xs text-gray-600">
              <p class="font-bold text-terra-ink">{{ sourceOf(l.notes) }}</p>
              <p class="truncate" :title="l.notes">{{ l.notes }}</p>
            </td>
            <td class="px-4 py-3">
              <select :value="l.status || 'NEW'" class="rounded-full border px-2 py-1 text-xs font-bold" :class="statusCls(l.status)" @change="update(l, { status: $event.target.value })">
                <option v-for="s in LEAD_STATUSES" :key="s.value" :value="s.value">{{ s.label }}</option>
              </select>
            </td>
            <td class="px-4 py-3"><textarea :value="l.adminNote" rows="2" maxlength="1000" placeholder="VD: Đã gọi, hẹn xem nhà mẫu thứ 7" class="w-56 rounded border border-gray-200 px-2 py-1 text-xs" @change="update(l, { adminNote: $event.target.value })"></textarea></td>
            <td class="px-4 py-3"><button type="button" class="text-xs font-bold text-gray-400 hover:text-red-600" @click="remove(l)">Xóa</button></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Thẻ (mobile / tablet) -->
    <div v-if="filtered.length && !loading" class="space-y-3 lg:hidden">
      <div v-for="l in filtered" :key="l.id" class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div class="flex items-start justify-between gap-2">
          <div>
            <p class="font-bold">{{ l.fullName }}</p>
            <p class="text-xs text-gray-500">{{ fmtDateTime(l.createdAt) }} · {{ projectName(l.targetProject) }}</p>
          </div>
          <select :value="l.status || 'NEW'" class="rounded-full border px-2 py-1 text-xs font-bold" :class="statusCls(l.status)" @change="update(l, { status: $event.target.value })">
            <option v-for="s in LEAD_STATUSES" :key="s.value" :value="s.value">{{ s.label }}</option>
          </select>
        </div>
        <div class="mt-3 flex gap-2">
          <a :href="'tel:' + l.phone" class="flex-1 rounded bg-terra-red py-2 text-center text-sm font-bold text-white">Gọi {{ l.phone }}</a>
          <a :href="'https://zalo.me/' + l.phone.replace(/^\+84/, '0')" target="_blank" rel="noopener" class="rounded bg-[#0068ff] px-4 py-2 text-sm font-bold text-white">Zalo</a>
        </div>
        <p class="mt-2 text-xs text-gray-500"><b class="text-terra-ink">{{ sourceOf(l.notes) }}</b> · {{ l.notes }}</p>
        <textarea :value="l.adminNote" rows="2" maxlength="1000" placeholder="Ghi chú chăm sóc..." class="mt-2 w-full rounded border border-gray-200 px-2 py-1 text-sm" @change="update(l, { adminNote: $event.target.value })"></textarea>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import BrandIcon from '@/components/BrandIcon.vue'
import adminApi, { apiMessage } from '@/utils/adminApi'
import { downloadCsv, fmtDateTime } from '@/utils/csv'
import { LEAD_STATUSES, useAdminData } from '@/composables/useAdminData'
import { useToast } from '@/composables/useToast'

const emit = defineEmits(['leads-changed'])
const toast = useToast()
const { projects, loadProjects, projectName } = useAdminData()

const leads = ref([])
const loading = ref(false)
const q = ref('')
const fProject = ref('')
const fStatus = ref('')
const fDays = ref(0)

// Nguồn khách (khớp logic phía máy chủ)
const sourceOf = (notes) => {
  const n = (notes || '').toLowerCase()
  if (n.includes('gclid=')) return 'Google Ads'
  if (n.includes('fbclid=') || n.includes('utm_source=facebook') || n.includes('utm_source=fb')) return 'Facebook'
  if (n.includes('ttclid=') || n.includes('utm_source=tiktok')) return 'TikTok'
  if (n.includes('utm_source=zalo')) return 'Zalo'
  const m = n.match(/utm_source=([^;|\s]+)/)
  if (m) return m[1].includes('google') ? 'Google Ads' : 'Chiến dịch: ' + m[1]
  if (n.includes('referrer=') && n.includes('google.')) return 'Google tự nhiên (SEO)'
  if (n.includes('referrer=')) return 'Website khác'
  return 'Trực tiếp / không rõ'
}

const statusCls = (s) => (LEAD_STATUSES.find((x) => x.value === (s || 'NEW')) || LEAD_STATUSES[0]).cls

const filtered = computed(() => {
  const k = q.value.trim().toLowerCase()
  const since = fDays.value ? (fDays.value === 1 ? new Date(new Date().setHours(0, 0, 0, 0)) : new Date(Date.now() - fDays.value * 86400000)) : null
  return leads.value.filter((l) =>
    (!k || [l.fullName, l.phone, l.notes, l.adminNote].some((v) => (v || '').toLowerCase().includes(k))) &&
    (!fProject.value || l.targetProject === fProject.value) &&
    (!fStatus.value || (l.status || 'NEW') === fStatus.value) &&
    (!since || new Date(l.createdAt) >= since))
})
const countBy = (s) => filtered.value.filter((l) => (l.status || 'NEW') === s).length

const load = async () => {
  loading.value = true
  try {
    const res = await adminApi.get('/admin/leads')
    leads.value = res.data?.data || []
  } catch (e) {
    toast.error(apiMessage(e, 'Không tải được danh sách khách'))
  } finally {
    loading.value = false
  }
}

const update = async (l, patch) => {
  try {
    const res = await adminApi.patch(`/admin/leads/${l.id}`, patch)
    Object.assign(l, res.data.data)
    toast.success('Đã cập nhật')
    emit('leads-changed')
  } catch (e) {
    toast.error(apiMessage(e, 'Không cập nhật được'))
  }
}

const remove = async (l) => {
  if (!confirm(`Xóa khách "${l.fullName}"? Không thể khôi phục.`)) return
  try {
    await adminApi.delete(`/admin/leads/${l.id}`)
    leads.value = leads.value.filter((x) => x.id !== l.id)
    emit('leads-changed')
  } catch (e) {
    toast.error(apiMessage(e, 'Không xóa được'))
  }
}

const exportCsv = () => {
  const label = (s) => LEAD_STATUSES.find((x) => x.value === (s || 'NEW'))?.label
  downloadCsv(`khach-hang-terra-${new Date().toISOString().slice(0, 10)}.csv`,
    ['Thời gian', 'Họ tên', 'Điện thoại', 'Dự án', 'Nguồn', 'Trạng thái', 'Ghi chú nội bộ', 'Thông tin form'],
    filtered.value.map((l) => [fmtDateTime(l.createdAt), l.fullName, l.phone, projectName(l.targetProject), sourceOf(l.notes), label(l.status), l.adminNote, l.notes]))
}

onMounted(() => {
  loadProjects()
  load()
  window.addEventListener('terra:new-lead', load)
})
onBeforeUnmount(() => window.removeEventListener('terra:new-lead', load))
</script>

<style scoped>
.field {
  @apply w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-terra-gold focus:ring-2 focus:ring-terra-gold/30;
}
</style>
