<template>
  <div class="report mx-auto max-w-7xl space-y-6">
    <!-- Bộ lọc -->
    <div class="no-print flex flex-wrap items-end gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <label class="block"><span class="lbl">Khoảng thời gian</span>
        <select v-model.number="days" class="field" @change="load">
          <option :value="7">7 ngày</option><option :value="30">30 ngày (tháng)</option><option :value="90">90 ngày (quý)</option><option :value="365">12 tháng</option><option :value="0">Toàn bộ</option>
        </select>
      </label>
      <label class="block min-w-[200px]"><span class="lbl">Dự án</span>
        <select v-model="project" class="field" @change="load">
          <option value="">Tất cả dự án</option>
          <option v-for="p in projects" :key="p.projectCode" :value="p.projectCode">{{ p.projectName }}</option>
        </select>
      </label>
      <div class="ml-auto flex gap-2">
        <button type="button" class="flex items-center gap-1.5 rounded bg-green-700 px-4 py-2 text-sm font-bold text-white" @click="exportCsv"><BrandIcon name="download" :size="16" /> Excel</button>
        <button type="button" class="flex items-center gap-1.5 rounded bg-terra-ink px-4 py-2 text-sm font-bold text-white" @click="printPdf"><BrandIcon name="download" :size="16" /> PDF</button>
      </div>
    </div>

    <h2 class="hidden text-xl font-bold print:block">Báo cáo Terra Việt Land – {{ days ? days + ' ngày' : 'toàn bộ' }} {{ project ? '– ' + projectName(project) : '' }} ({{ new Date().toLocaleDateString('vi-VN') }})</h2>

    <!-- KPI nội bộ -->
    <section>
      <h3 class="mb-3 text-sm font-bold uppercase tracking-wider text-terra-gold-dark">Chuyển đổi khách hàng (dữ liệu website)</h3>
      <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
        <div v-for="k in kpis" :key="k.label" class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <p class="text-[11px] font-bold uppercase tracking-wider text-gray-500">{{ k.label }}</p>
          <p class="mt-1 text-2xl font-black">{{ k.value }}</p>
          <p v-if="k.sub" class="text-xs font-semibold" :class="k.cls || 'text-gray-500'">{{ k.sub }}</p>
        </div>
      </div>
    </section>

    <div class="grid gap-6 md:grid-cols-2">
      <section v-for="t in tables" :key="t.title" class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h3 class="mb-3 font-bold">{{ t.title }}</h3>
        <p v-if="!t.rows.length" class="py-4 text-center text-sm text-gray-500">Chưa có dữ liệu</p>
        <table v-else class="w-full text-sm">
          <tbody class="divide-y divide-gray-100">
            <tr v-for="[k, v] in t.rows" :key="k"><td class="py-2 pr-3">{{ k }}</td><td class="py-2 text-right font-bold">{{ v }}</td><td class="w-16 py-2 text-right text-xs text-gray-500">{{ pct(v) }}</td></tr>
          </tbody>
        </table>
      </section>
    </div>

    <!-- Chỉ số Google -->
    <section class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h3 class="mb-1 font-bold">Chỉ số từ Google Search Console & GA4</h3>
      <p class="mb-4 text-sm text-gray-500">
        Organic Users/Sessions, lượt hiển thị, lượt nhấp, CTR, vị trí trung bình, số từ khóa Top 3/Top 10, trang đích tốt nhất, tình trạng lập chỉ mục.
        Hiện các chỉ số này xem qua báo cáo Looker Studio bên dưới (kết nối trực tiếp tài khoản Google của bạn).
      </p>
      <div v-if="lookerUrl" class="no-print h-[720px] overflow-hidden rounded-lg border">
        <iframe :src="lookerUrl" class="h-full w-full" frameborder="0" allowfullscreen sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"></iframe>
      </div>
      <div v-else class="rounded-lg border border-dashed p-6 text-center text-sm text-gray-500">
        Chưa cấu hình báo cáo Looker Studio. Vào <router-link to="/admin/settings" class="font-bold text-terra-red">Cài đặt hệ thống</router-link> và dán đường dẫn nhúng (Embed URL).
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import BrandIcon from '@/components/BrandIcon.vue'
import adminApi, { apiMessage } from '@/utils/adminApi'
import { downloadCsv } from '@/utils/csv'
import { LEAD_STATUSES, useAdminData } from '@/composables/useAdminData'
import { useToast } from '@/composables/useToast'

const toast = useToast()
const { projects, loadProjects, projectName } = useAdminData()
const days = ref(30)
const project = ref('')
const stats = ref(null)
const lookerUrl = ref('')

const total = computed(() => stats.value?.leadsInRange || 0)
const pct = (v) => (total.value ? Math.round((v / total.value) * 100) + '%' : '')

const kpis = computed(() => {
  const s = stats.value || {}
  const prev = s.leadsPrevRange || 0
  const diff = prev ? Math.round(((total.value - prev) / prev) * 100) : null
  const closed = s.leadsByStatus?.CLOSED || 0
  return [
    { label: 'Tổng khách đăng ký', value: total.value, sub: diff === null ? '' : `${diff >= 0 ? '↑' : '↓'} ${Math.abs(diff)}% so với kỳ trước`, cls: diff >= 0 ? 'text-green-600' : 'text-red-600' },
    { label: 'Khách từ Google (SEO)', value: s.organicLeads ?? 0, sub: pct(s.organicLeads || 0) + ' tổng khách' },
    { label: 'Đã chốt', value: closed, sub: total.value ? `Tỷ lệ chốt ${Math.round((closed / total.value) * 100)}%` : '' },
    { label: 'Nội dung', value: s.newsPublished ?? 0, sub: 'bài viết đang hiển thị' }
  ]
})

const statusLabel = (k) => LEAD_STATUSES.find((s) => s.value === k)?.label || k
const tables = computed(() => {
  const s = stats.value || {}
  return [
    { title: 'Khách theo nguồn', rows: Object.entries(s.leadsBySource || {}) },
    { title: 'Khách theo dự án', rows: Object.entries(s.leadsByProject || {}).map(([k, v]) => [projectName(k), v]) },
    { title: 'Trang đích tạo ra khách', rows: Object.entries(s.leadsByLanding || {}).slice(0, 10) },
    { title: 'Trạng thái chăm sóc', rows: Object.entries(s.leadsByStatus || {}).map(([k, v]) => [statusLabel(k), v]) }
  ]
})

const load = async () => {
  try {
    const res = await adminApi.get('/admin/stats', { params: { days: days.value, project: project.value || undefined } })
    stats.value = res.data?.data
  } catch (e) {
    toast.error(apiMessage(e, 'Không tải được báo cáo'))
  }
}

const exportCsv = () => {
  const rows = []
  kpis.value.forEach((k) => rows.push(['Tổng quan', k.label, k.value]))
  tables.value.forEach((t) => t.rows.forEach(([k, v]) => rows.push([t.title, k, v])))
  ;(stats.value?.leadsByDay || []).forEach((p) => rows.push(['Khách theo ngày', p.date, p.count]))
  downloadCsv(`bao-cao-terra-${new Date().toISOString().slice(0, 10)}.csv`, ['Nhóm', 'Chỉ tiêu', 'Giá trị'], rows)
}
const printPdf = () => window.print() // chọn "Lưu dưới dạng PDF" trong hộp thoại in

onMounted(async () => {
  loadProjects()
  load()
  try {
    const st = await adminApi.get('/admin/settings')
    lookerUrl.value = st.data?.data?.lookerStudioUrl || 'https://datastudio.google.com/embed/reporting/8cebc252-b118-4358-806b-af5af43e10d8/page/EnEDG'
  } catch { /* bỏ qua */ }
})
</script>

<style scoped>
.field { @apply w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-terra-gold; }
.lbl { @apply mb-1 block text-xs font-bold text-terra-dark; }
@media print {
  .no-print { display: none !important; }
}
</style>
