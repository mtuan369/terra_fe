<template>
  <div class="mx-auto max-w-7xl space-y-6">
    <!-- Tổng quan -->
    <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
      <div v-for="k in summary" :key="k.label" class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <p class="text-[11px] font-bold uppercase tracking-wider text-gray-500">{{ k.label }}</p>
        <p class="mt-1 text-2xl font-black" :class="k.cls">{{ k.value }}</p>
      </div>
    </div>

    <!-- Kỹ thuật -->
    <section class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 class="mb-3 font-bold">Kiểm tra kỹ thuật</h2>
      <ul class="grid gap-2 text-sm md:grid-cols-2">
        <li v-for="t in tech" :key="t.label" class="flex items-start gap-2">
          <span class="mt-1 h-2.5 w-2.5 shrink-0 rounded-full" :class="t.ok === null ? 'bg-gray-300' : t.ok ? 'bg-green-500' : 'bg-red-500'"></span>
          <span><b>{{ t.label }}</b> <span class="text-gray-500">{{ t.note }}</span> <a v-if="t.link" :href="t.link" target="_blank" rel="noopener" class="font-bold text-terra-red hover:underline">Mở ↗</a></span>
        </li>
      </ul>
    </section>

    <!-- Bảng chấm điểm -->
    <section class="rounded-xl border border-gray-200 bg-white shadow-sm">
      <div class="flex flex-wrap items-center gap-3 border-b px-5 py-4">
        <h2 class="font-bold">Chấm điểm từng trang</h2>
        <select v-model="filter" class="ml-auto rounded border px-3 py-1.5 text-sm">
          <option value="all">Tất cả</option>
          <option value="bad">Dưới 50 điểm</option>
          <option value="mid">50–74 điểm</option>
          <option value="good">Từ 75 điểm</option>
        </select>
      </div>
      <p v-if="loading" class="py-10 text-center text-sm text-gray-500">Đang phân tích...</p>
      <ul v-else class="divide-y divide-gray-100">
        <li v-for="r in rows" :key="r.key" class="flex flex-col gap-2 px-5 py-3 md:flex-row md:items-center">
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 text-sm font-black" :class="[scoreColor(r.score), r.score >= 75 ? 'border-green-400' : r.score >= 50 ? 'border-amber-400' : 'border-red-400']">{{ r.score }}</span>
          <div class="min-w-0 flex-1">
            <p class="truncate font-bold">{{ r.title }} <span class="ml-1 rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-gray-500">{{ r.type }}</span></p>
            <p class="truncate text-xs text-gray-500">{{ r.path }} <span v-if="r.kw">· Từ khóa: <b>{{ r.kw }}</b></span></p>
            <p v-if="r.issues.length" class="mt-1 text-xs text-red-600">{{ r.issues.slice(0, 3).join(' · ') }}<span v-if="r.issues.length > 3"> · +{{ r.issues.length - 3 }} mục khác</span></p>
          </div>
          <router-link :to="r.edit" class="shrink-0 rounded border border-gray-300 px-3 py-1.5 text-xs font-bold hover:bg-gray-50">Sửa để cải thiện</router-link>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import adminApi from '@/utils/adminApi'
import { API_BASE } from '@/utils/assets'
import { analyzeSeo, scoreColor } from '@/utils/seoScore'

const loading = ref(true)
const items = ref([])
const filter = ref('all')
const sitemapOk = ref(null)
const sitemapCount = ref(0)
const settings = ref({})

const rows = computed(() => items.value
  .filter((r) => filter.value === 'all' || (filter.value === 'bad' ? r.score < 50 : filter.value === 'mid' ? r.score >= 50 && r.score < 75 : r.score >= 75))
  .sort((a, b) => a.score - b.score))

const summary = computed(() => {
  const n = items.value.length || 1
  const avg = Math.round(items.value.reduce((s, r) => s + r.score, 0) / n)
  return [
    { label: 'Điểm SEO trung bình', value: items.value.length ? avg : '–', cls: scoreColor(avg) },
    { label: 'Trang cần sửa (< 50)', value: items.value.filter((r) => r.score < 50).length, cls: 'text-red-500' },
    { label: 'Thiếu Meta Description', value: items.value.filter((r) => !r.hasDesc).length },
    { label: 'Trang chặn index', value: items.value.filter((r) => r.noindex).length }
  ]
})

const tech = computed(() => [
  { label: 'Sitemap.xml', ok: sitemapOk.value, note: sitemapOk.value ? `${sitemapCount.value} đường dẫn` : 'chưa truy cập được qua tên miền (xem hướng dẫn cấu hình nginx)', link: '/sitemap.xml' },
  { label: 'robots.txt', ok: null, note: 'kiểm tra có dòng Sitemap:', link: '/robots.txt' },
  { label: 'Google Search Console', ok: !!settings.value.gscProperty, note: settings.value.gscProperty || 'chưa khai báo trong Cài đặt', link: 'https://search.google.com/search-console' },
  { label: 'Google Analytics 4', ok: !!settings.value.ga4Id, note: settings.value.ga4Id || 'chưa có mã GA4' },
  { label: 'Google Tag Manager', ok: !!settings.value.gtmId, note: settings.value.gtmId || 'chưa có mã GTM' },
  { label: 'PageSpeed (tốc độ mobile)', ok: null, note: 'kiểm tra định kỳ', link: 'https://pagespeed.web.dev/analysis?url=' + encodeURIComponent(window.location.origin) }
])

onMounted(async () => {
  try {
    const [news, projects, st] = await Promise.all([
      adminApi.get('/admin/news'), adminApi.get('/admin/projects'), adminApi.get('/admin/settings')
    ])
    settings.value = st.data?.data || {}
    const out = []
    ;(projects.data?.data || []).forEach((p) => {
      const r = analyzeSeo({ title: p.projectName, seoTitle: p.seoTitle, seoDescription: p.seoDescription, slug: (p.pagePath || '').replace(/\//g, ''), content: p.overviewHtml || '', focusKeyword: p.focusKeyword, thumbnailAlt: p.imageAlt })
      out.push({ key: 'p' + p.id, type: 'Dự án', title: p.projectName, path: p.pagePath, kw: p.focusKeyword, score: r.score, issues: r.checks.filter((c) => !c.ok).map((c) => c.label), edit: `/admin/projects/${p.projectCode}`, hasDesc: !!p.seoDescription, noindex: p.isIndex === false })
    })
    ;(news.data?.data || []).filter((n) => n.isActive).forEach((n) => {
      const r = analyzeSeo(n)
      out.push({ key: 'n' + n.id, type: 'Bài viết', title: n.title, path: '/tin-tuc/' + n.slug, kw: n.focusKeyword, score: r.score, issues: r.checks.filter((c) => !c.ok).map((c) => c.label), edit: `/admin/news/${n.id}`, hasDesc: !!n.seoDescription, noindex: n.isIndex === false })
    })
    items.value = out
  } finally {
    loading.value = false
  }
  try {
    const txt = await fetch(`${API_BASE}/public/sitemap.xml`).then((r) => (r.ok ? r.text() : ''))
    sitemapCount.value = (txt.match(/<loc>/g) || []).length
    const viaDomain = await fetch('/sitemap.xml').then((r) => r.ok && (r.headers.get('content-type') || '').includes('xml')).catch(() => false)
    sitemapOk.value = viaDomain && sitemapCount.value > 0
  } catch {
    sitemapOk.value = false
  }
})
</script>
