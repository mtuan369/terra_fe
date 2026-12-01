<template>
  <div class="mx-auto max-w-7xl space-y-5">
    <div class="grid gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:grid-cols-[1.5fr_1fr_1fr_1fr_auto]">
      <input v-model="q" type="search" placeholder="Tìm tiêu đề, slug..." class="field" />
      <select v-model="fProject" class="field">
        <option value="">Tất cả dự án</option>
        <option value="GLOBAL">Tin chung</option>
        <option v-for="p in projects" :key="p.projectCode" :value="p.projectCode">{{ p.projectName }}</option>
      </select>
      <select v-model="fCategory" class="field">
        <option value="">Mọi danh mục</option>
        <option v-for="c in categoryOptions()" :key="c.id" :value="c.id">{{ c.label }}</option>
      </select>
      <select v-model="fStatus" class="field">
        <option value="">Mọi trạng thái</option>
        <option value="published">Đang hiển thị</option>
        <option value="hidden">Nháp / đã ẩn</option>
      </select>
      <router-link to="/admin/news/new" class="flex items-center justify-center rounded bg-terra-red px-4 py-2 text-sm font-bold text-white hover:bg-terra-red-deep">+ Viết bài</router-link>
    </div>

    <p v-if="loading" class="py-12 text-center text-sm text-gray-500">Đang tải...</p>
    <p v-else-if="!filtered.length" class="rounded-xl border border-dashed bg-white py-12 text-center text-sm text-gray-500">Chưa có bài viết phù hợp.</p>

    <div v-else class="space-y-3">
      <div v-for="p in filtered" :key="p.id" class="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center">
        <router-link :to="`/admin/news/${p.id}`" class="shrink-0"><img :src="assetUrl(p.thumbnailPath)" :alt="p.thumbnailAlt || p.title" class="h-40 w-full rounded object-cover sm:h-16 sm:w-24" /></router-link>
        <div class="min-w-0 flex-1">
          <router-link :to="`/admin/news/${p.id}`" class="line-clamp-2 font-serif font-bold hover:text-terra-red">{{ p.title }}</router-link>
          <p class="mt-0.5 truncate text-xs text-gray-500">/tin-tuc/{{ p.slug }}</p>
          <div class="mt-1 flex flex-wrap gap-1.5 text-[11px] font-bold">
            <span class="rounded-full px-2 py-0.5" :class="p.isActive ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'">{{ p.isActive ? 'Đang hiển thị' : 'Nháp / ẩn' }}</span>
            <span class="rounded-full bg-terra-gold-bg px-2 py-0.5 text-terra-gold-dark">{{ projectName(p.projectCode) }}</span>
            <span v-if="p.categoryId" class="rounded-full bg-blue-50 px-2 py-0.5 text-blue-700">{{ categoryName(p.categoryId) }}</span>
            <span class="rounded-full px-2 py-0.5" :class="seo(p) >= 75 ? 'bg-green-50 text-green-700' : seo(p) >= 50 ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-600'">SEO {{ seo(p) }}</span>
            <span v-if="!p.isIndex" class="rounded-full bg-gray-800 px-2 py-0.5 text-white">noindex</span>
            <!-- Đã có bản dịch tiếng Anh / tiếng Trung chưa (chưa dịch = không hiện ở /en, /zh) -->
            <span v-for="l in ['En', 'Zh']" :key="l" class="rounded-full px-2 py-0.5" :class="p['title' + l] && p['content' + l] ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-400'" :title="p['title' + l] && p['content' + l] ? 'Đã dịch' : 'Chưa dịch'">{{ l.toUpperCase() }}</span>
            <span class="font-normal text-gray-400">{{ fmtDateTime(p.updatedAt || p.createdAt) }}</span>
          </div>
        </div>
        <div class="flex shrink-0 flex-wrap gap-2 text-xs font-bold">
          <router-link :to="`/admin/news/${p.id}`" class="rounded border border-gray-300 px-3 py-1.5 hover:bg-gray-50">Sửa</router-link>
          <a v-if="p.isActive" :href="`/tin-tuc/${p.slug}`" target="_blank" rel="noopener" class="rounded border border-gray-300 px-3 py-1.5 hover:bg-gray-50">Xem ↗</a>
          <button type="button" class="rounded border px-3 py-1.5" :class="p.isActive ? 'border-gray-300 hover:bg-gray-50' : 'border-green-600 text-green-700 hover:bg-green-50'" @click="toggle(p)">{{ p.isActive ? 'Ẩn' : 'Xuất bản' }}</button>
          <button type="button" class="rounded border border-red-200 px-3 py-1.5 text-red-600 hover:bg-red-50" @click="remove(p)">Xóa</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import adminApi, { apiMessage } from '@/utils/adminApi'
import { assetUrl } from '@/utils/assets'
import { fmtDateTime } from '@/utils/csv'
import { analyzeSeo } from '@/utils/seoScore'
import { useAdminData } from '@/composables/useAdminData'
import { useToast } from '@/composables/useToast'

const toast = useToast()
const { projects, loadProjects, loadCategories, projectName, categoryName, categoryOptions } = useAdminData()
const posts = ref([])
const loading = ref(false)
const q = ref('')
const fProject = ref('')
const fCategory = ref('')
const fStatus = ref('')

const scoreCache = new Map()
const seo = (p) => {
  const key = p.id + ':' + (p.updatedAt || '')
  if (!scoreCache.has(key)) scoreCache.set(key, analyzeSeo({ ...p }).score)
  return scoreCache.get(key)
}

const filtered = computed(() => {
  const k = q.value.trim().toLowerCase()
  return posts.value.filter((p) =>
    (!k || p.title.toLowerCase().includes(k) || p.slug.includes(k)) &&
    (!fProject.value || (p.projectCode || 'GLOBAL') === fProject.value) &&
    (!fCategory.value || p.categoryId === fCategory.value) &&
    (!fStatus.value || (fStatus.value === 'published' ? p.isActive : !p.isActive)))
})

const load = async () => {
  loading.value = true
  try {
    const res = await adminApi.get('/admin/news')
    posts.value = res.data?.data || []
  } catch (e) {
    toast.error(apiMessage(e, 'Không tải được bài viết'))
  } finally {
    loading.value = false
  }
}

const toggle = async (p) => {
  try {
    const res = await adminApi.patch(`/admin/news/${p.id}/status`, { isActive: !p.isActive })
    Object.assign(p, res.data.data)
    toast.success(res.data.message)
  } catch (e) {
    toast.error(apiMessage(e, 'Không đổi được trạng thái'))
  }
}

const remove = async (p) => {
  if (!confirm(`Xóa bài "${p.title}"? Bài sẽ biến mất khỏi website và nằm trong Thùng rác 30 ngày (khôi phục được).\n(Muốn tạm ẩn thì bấm "Ẩn".)`)) return
  try {
    await adminApi.delete(`/admin/news/${p.id}`)
    posts.value = posts.value.filter((x) => x.id !== p.id)
    toast.success('Đã xóa bài viết')
  } catch (e) {
    toast.error(apiMessage(e, 'Không xóa được'))
  }
}

onMounted(() => {
  loadProjects()
  loadCategories()
  load()
})
</script>

<style scoped>
.field { @apply w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-terra-gold focus:ring-2 focus:ring-terra-gold/30; }
</style>
