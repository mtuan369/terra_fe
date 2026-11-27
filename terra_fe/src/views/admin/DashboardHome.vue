<template>
  <div class="mx-auto max-w-7xl space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <p class="text-sm text-terra-mid">Xin chào! Số liệu {{ days }} ngày gần nhất.</p>
      <div class="flex gap-1 rounded-lg border bg-white p-1 text-xs font-bold">
        <button v-for="d in [7, 30, 90]" :key="d" type="button" class="rounded px-3 py-1.5" :class="days === d ? 'bg-terra-ink text-white' : 'text-gray-600 hover:bg-gray-100'" @click="setDays(d)">{{ d }} ngày</button>
      </div>
    </div>

    <!-- KPI -->
    <div class="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
      <div v-for="k in kpis" :key="k.label" class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:p-5">
        <p class="text-[11px] font-bold uppercase tracking-wider text-gray-500">{{ k.label }}</p>
        <p class="mt-1 text-2xl font-black md:text-3xl">{{ k.value }}</p>
        <p v-if="k.sub" class="mt-1 text-xs font-semibold" :class="k.subClass || 'text-gray-500'">{{ k.sub }}</p>
      </div>
    </div>

    <div class="grid gap-6 lg:grid-cols-3">
      <!-- Biểu đồ lead theo ngày -->
      <section class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm lg:col-span-2">
        <h2 class="mb-4 font-bold">Khách đăng ký theo ngày</h2>
        <div v-if="stats" class="flex h-48 items-end gap-[2px]">
          <div v-for="p in stats.leadsByDay" :key="p.date" class="group relative flex-1 rounded-t bg-terra-red/80 transition-colors hover:bg-terra-red"
            :style="{ height: (maxDay ? Math.max((p.count / maxDay) * 100, p.count ? 4 : 1) : 1) + '%' }">
            <span class="pointer-events-none absolute -top-8 left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded bg-terra-ink px-2 py-1 text-[10px] text-white group-hover:block">{{ fmtDay(p.date) }}: {{ p.count }}</span>
          </div>
        </div>
        <div v-if="stats" class="mt-2 flex justify-between text-[10px] text-gray-400"><span>{{ fmtDay(stats.leadsByDay[0]?.date) }}</span><span>Hôm nay</span></div>
      </section>

      <!-- Theo nguồn -->
      <section class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 class="mb-4 font-bold">Nguồn khách hàng</h2>
        <BarList :data="stats?.leadsBySource" empty="Chưa có khách trong giai đoạn này" />
      </section>
    </div>

    <div class="grid gap-6 lg:grid-cols-3">
      <section class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 class="mb-4 font-bold">Khách theo dự án</h2>
        <BarList :data="namedProjects" empty="Chưa có dữ liệu" />
      </section>

      <!-- Khách mới nhất -->
      <section class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm lg:col-span-2">
        <div class="mb-4 flex items-center justify-between">
          <h2 class="font-bold">Khách hàng mới nhất</h2>
          <router-link to="/admin/leads" class="text-sm font-bold text-terra-red hover:underline">Xem tất cả →</router-link>
        </div>
        <p v-if="!stats?.recentLeads?.length" class="py-6 text-center text-sm text-gray-500">Chưa có khách đăng ký.</p>
        <ul v-else class="divide-y divide-gray-100">
          <li v-for="l in stats.recentLeads" :key="l.id" class="flex flex-wrap items-center gap-x-4 gap-y-1 py-2.5 text-sm">
            <span class="w-32 shrink-0 text-xs text-gray-500">{{ fmtDateTime(l.createdAt) }}</span>
            <span class="min-w-[120px] flex-1 font-bold">{{ l.fullName }}</span>
            <a :href="'tel:' + l.phone" class="font-mono font-bold text-terra-red">{{ l.phone }}</a>
            <span class="rounded-full bg-terra-gold-bg px-2 py-0.5 text-xs font-bold text-terra-gold-dark">{{ projectName(l.targetProject) }}</span>
          </li>
        </ul>
      </section>
    </div>

    <!-- Thao tác nhanh -->
    <section class="grid grid-cols-2 gap-3 md:grid-cols-4">
      <router-link v-for="a in actions" :key="a.to" :to="a.to" class="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 font-bold shadow-sm transition hover:border-terra-gold hover:shadow-md">
        <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-terra-gold-bg text-terra-gold-dark"><BrandIcon :name="a.icon" :size="20" /></span>
        <span class="text-sm">{{ a.label }}</span>
      </router-link>
    </section>
  </div>
</template>

<script setup>
import { computed, defineComponent, h, onBeforeUnmount, onMounted, ref } from 'vue'
import BrandIcon from '@/components/BrandIcon.vue'
import adminApi, { apiMessage } from '@/utils/adminApi'
import { fmtDateTime } from '@/utils/csv'
import { useAdminData } from '@/composables/useAdminData'
import { useToast } from '@/composables/useToast'

// Thanh ngang đơn giản cho các bảng xếp hạng
const BarList = defineComponent({
  props: { data: Object, empty: String },
  setup(p) {
    return () => {
      const entries = Object.entries(p.data || {})
      if (!entries.length) return h('p', { class: 'py-6 text-center text-sm text-gray-500' }, p.empty)
      const max = Math.max(...entries.map(([, v]) => v))
      return h('ul', { class: 'space-y-3' }, entries.map(([k, v]) =>
        h('li', { key: k }, [
          h('div', { class: 'mb-1 flex justify-between text-xs font-semibold' }, [h('span', { class: 'truncate pr-2' }, k), h('span', v)]),
          h('div', { class: 'h-2 rounded-full bg-gray-100' }, [h('div', { class: 'h-2 rounded-full bg-terra-gold', style: { width: (v / max) * 100 + '%' } })])
        ])))
    }
  }
})

const toast = useToast()
const { loadProjects, projectName } = useAdminData()
const stats = ref(null)
const days = ref(30)

const maxDay = computed(() => Math.max(0, ...(stats.value?.leadsByDay || []).map((p) => p.count)))
const namedProjects = computed(() => {
  const out = {}
  Object.entries(stats.value?.leadsByProject || {}).forEach(([k, v]) => { out[projectName(k)] = v })
  return out
})

const kpis = computed(() => {
  const s = stats.value || {}
  const prev = s.leadsPrevRange || 0
  const cur = s.leadsInRange || 0
  const diff = prev ? Math.round(((cur - prev) / prev) * 100) : null
  return [
    { label: `Khách ${days.value} ngày`, value: cur, sub: diff === null ? '' : `${diff >= 0 ? '↑' : '↓'} ${Math.abs(diff)}% so với kỳ trước`, subClass: diff === null ? '' : diff >= 0 ? 'text-green-600' : 'text-red-600' },
    { label: 'Khách hôm nay', value: s.leadsToday ?? '–', sub: `${s.leadsNew ?? 0} khách chưa xử lý`, subClass: s.leadsNew ? 'text-terra-red' : '' },
    { label: 'Khách từ Google (SEO)', value: s.organicLeads ?? '–', sub: cur ? `${Math.round(((s.organicLeads || 0) / cur) * 100)}% tổng khách` : '' },
    { label: 'Bài viết đang hiển thị', value: s.newsPublished ?? '–', sub: `${s.newsHidden ?? 0} nháp/ẩn · ${s.products ?? 0} sản phẩm` }
  ]
})

const actions = [
  { to: '/admin/news/new', label: 'Viết bài mới', icon: 'edit' },
  { to: '/admin/products', label: 'Cập nhật bảng giá', icon: 'tag' },
  { to: '/admin/media', label: 'Tải ảnh dự án', icon: 'image' },
  { to: '/admin/seo', label: 'Kiểm tra SEO', icon: 'search' }
]

const fmtDay = (d) => (d ? d.slice(8, 10) + '/' + d.slice(5, 7) : '')

const load = async () => {
  try {
    const res = await adminApi.get('/admin/stats', { params: { days: days.value } })
    stats.value = res.data?.data
  } catch (e) {
    toast.error(apiMessage(e, 'Không tải được số liệu'))
  }
}
const setDays = (d) => { days.value = d; load() }

onMounted(() => {
  loadProjects()
  load()
  window.addEventListener('terra:new-lead', load)
})
onBeforeUnmount(() => window.removeEventListener('terra:new-lead', load))
</script>
