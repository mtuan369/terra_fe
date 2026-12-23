<template>
  <div class="mx-auto max-w-7xl space-y-5">
    <div class="flex flex-wrap items-center gap-3">
      <router-link to="/admin/projects" class="text-sm font-bold text-gray-500 hover:text-terra-ink">← Tất cả dự án</router-link>
      <h2 class="font-serif text-xl font-black">{{ form.projectName || code }}</h2>
      <a v-if="form.pagePath" :href="form.pagePath" target="_blank" rel="noopener" class="ml-auto rounded border border-gray-300 bg-white px-3 py-1.5 text-sm font-bold hover:bg-gray-50">Xem trang ↗</a>
    </div>

    <!-- Tab -->
    <div class="-mx-4 flex gap-1 overflow-x-auto border-b border-gray-200 px-4 md:mx-0 md:px-0">
      <button v-for="t in tabs" :key="t.key" type="button" class="shrink-0 whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-bold transition-colors"
        :class="tab === t.key ? 'border-terra-red text-terra-red' : 'border-transparent text-gray-500 hover:text-terra-ink'" @click="tab = t.key">{{ t.label }}</button>
    </div>

    <p v-if="loading" class="py-12 text-center text-sm text-gray-500">Đang tải...</p>

    <!-- TAB: thông tin + bài tổng quan + SEO -->
    <div v-else-if="tab === 'info'" class="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div class="space-y-5">
        <section class="space-y-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div class="grid gap-3 sm:grid-cols-2">
            <label class="block"><span class="lbl">Tên dự án</span><input v-model="form.projectName" type="text" maxlength="150" class="field" /></label>
            <label class="block"><span class="lbl">Đường dẫn trang <em v-if="corePath" class="font-normal text-gray-400">(cố định, không sửa được)</em></span>
              <input v-model="form.pagePath" type="text" class="field" :class="corePath ? 'cursor-not-allowed bg-gray-100 text-gray-500' : ''" :readonly="!!corePath" placeholder="/ten-du-an" :title="corePath ? 'Địa chỉ trang dự án được cố định trong website. Đổi ở đây sẽ làm Google và link chia sẻ dẫn tới trang lỗi.' : ''" /></label>
            <label class="block"><span class="lbl">Slogan</span><input v-model="form.slogan" type="text" maxlength="255" class="field" /></label>
            <label class="block"><span class="lbl">Vị trí</span><input v-model="form.location" type="text" maxlength="255" class="field" /></label>
          </div>
          <label class="block"><span class="lbl">Mô tả ngắn <em class="font-normal text-gray-400">(hiện ở trang "Dự án")</em></span><textarea v-model="form.description" rows="3" class="field"></textarea></label>
          <div class="grid gap-3 sm:grid-cols-[1fr_auto_auto] sm:items-end">
            <div class="flex items-center gap-3">
              <img v-if="form.imagePath" :src="assetUrl(form.imagePath)" alt="" class="h-16 w-24 rounded object-cover" />
              <label class="cursor-pointer rounded border border-gray-300 bg-white px-3 py-2 text-xs font-bold hover:border-terra-gold">
                {{ uploadingCover ? 'Đang tải...' : 'Đổi ảnh đại diện' }}
                <input type="file" accept="image/*" class="hidden" @change="uploadCover" />
              </label>
            </div>
            <label class="block"><span class="lbl">Thứ tự</span><input v-model.number="form.sortOrder" type="number" class="field w-24" /></label>
            <label class="flex items-center gap-2 pb-2 text-sm font-semibold"><input v-model="form.isActive" type="checkbox" class="h-4 w-4 accent-terra-red" /> Hiển thị</label>
          </div>
        </section>

        <section class="space-y-2">
          <h3 class="font-bold">Bài viết tổng quan dự án</h3>
          <p class="text-xs text-gray-500">Nội dung này hiện ở mục "Giới thiệu chi tiết" trên trang dự án. Dùng Tiêu đề 2/3, chèn ảnh và liên kết nội bộ để tốt cho SEO.</p>
          <RichEditor v-model="form.overviewHtml" :project-code="code" />
        </section>

        <!-- Bản dịch tiếng Anh / tiếng Trung cho trang /en/... và /zh/... -->
        <section class="rounded-xl border border-terra-gold/40 bg-white p-4 shadow-sm md:p-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="font-bold">Bản dịch tiếng Anh / tiếng Trung</h3>
              <p class="mt-0.5 text-xs text-gray-500">Trang dự án tiếng Anh/Trung đã có sẵn nội dung dịch. Ở đây chỉ cần nhập phần bạn tự viết thêm (mô tả, bài tổng quan, SEO). Ô trống = không hiển thị ở ngôn ngữ đó.</p>
            </div>
            <div class="flex rounded-lg border border-gray-200 p-0.5 text-sm font-bold">
              <button v-for="l in ['En', 'Zh']" :key="l" type="button" class="rounded-md px-3 py-1.5" :class="trTab === l ? 'bg-terra-ink text-white' : 'text-gray-600 hover:bg-gray-50'" @click="trTab = l">{{ l.toUpperCase() }}</button>
            </div>
          </div>
          <div :key="trTab" class="mt-4 space-y-3">
            <label class="block"><span class="lbl">Slogan ({{ trTab.toUpperCase() }})</span><input v-model="form['slogan' + trTab]" type="text" maxlength="255" class="field" /></label>
            <label class="block"><span class="lbl">Mô tả ngắn ({{ trTab.toUpperCase() }}) <em class="font-normal text-gray-400">(trang "Dự án")</em></span><textarea v-model="form['description' + trTab]" rows="3" class="field"></textarea></label>
            <div class="grid gap-3 md:grid-cols-2">
              <label class="block"><span class="lbl">SEO Title ({{ trTab.toUpperCase() }})</span><input v-model="form['seoTitle' + trTab]" type="text" maxlength="255" class="field" /></label>
              <label class="block"><span class="lbl">Meta Description ({{ trTab.toUpperCase() }}) <em class="font-normal text-gray-400">{{ (form['seoDescription' + trTab] || '').length }}/300</em></span><textarea v-model="form['seoDescription' + trTab]" rows="2" maxlength="300" class="field"></textarea></label>
            </div>
            <div class="space-y-2">
              <span class="lbl">Bài viết tổng quan ({{ trTab.toUpperCase() }})</span>
              <RichEditor v-model="form['overviewHtml' + trTab]" :project-code="code" />
            </div>
          </div>
        </section>
      </div>

      <aside class="space-y-4 lg:sticky lg:top-0 lg:self-start">
        <button type="button" :disabled="saving" class="w-full rounded-lg bg-terra-red py-3 font-bold uppercase tracking-wider text-white shadow hover:bg-terra-red-deep disabled:opacity-50" @click="save">{{ saving ? 'Đang lưu...' : 'Lưu dự án' }}</button>
        <p v-if="form.updatedAt" class="text-center text-xs text-gray-500">Cập nhật lần cuối: {{ fmtDateTime(form.updatedAt) }}</p>
        <div class="rounded-xl border border-terra-gold/30 bg-terra-paper p-4">
          <h3 class="mb-3 font-bold">SEO trang dự án</h3>
          <SeoPanel :form="form" :title="form.projectName" :content="form.overviewHtml || ''" :fixed-path="form.pagePath || '/'" :show-slug="false" :show-og="false" :thumbnail-alt="form.imageAlt || ''" />
        </div>
      </aside>
    </div>

    <ProductManager v-else-if="tab === 'products'" :fixed-project="code" />
    <MediaManager v-else-if="tab === 'media'" :fixed-project="code" />

    <div v-else-if="tab === 'news'" class="space-y-3">
      <div class="flex justify-between">
        <p class="text-sm text-gray-500">Bài viết gắn với dự án này sẽ hiện ở mục "Tin tức dự án" trên trang dự án.</p>
        <router-link :to="`/admin/news/new?project=${code}`" class="rounded bg-terra-red px-4 py-2 text-sm font-bold text-white">+ Viết bài cho dự án</router-link>
      </div>
      <p v-if="!news.length" class="rounded-xl border border-dashed bg-white py-10 text-center text-sm text-gray-500">Chưa có bài viết nào cho dự án này.</p>
      <router-link v-for="n in news" :key="n.id" :to="`/admin/news/${n.id}`" class="flex items-center gap-4 rounded-xl border bg-white p-3 hover:border-terra-gold">
        <img :src="assetUrl(n.thumbnailPath)" alt="" class="h-14 w-20 shrink-0 rounded object-cover" />
        <div class="min-w-0 flex-1"><p class="truncate font-bold">{{ n.title }}</p><p class="text-xs text-gray-500">{{ fmtDateTime(n.createdAt) }} · {{ n.isActive ? 'Đang hiển thị' : 'Nháp/ẩn' }}</p></div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import RichEditor from '@/components/admin/RichEditor.vue'
import SeoPanel from '@/components/admin/SeoPanel.vue'
import ProductManager from '@/components/admin/ProductManager.vue'
import MediaManager from '@/components/admin/MediaManager.vue'
import adminApi, { apiMessage } from '@/utils/adminApi'
import { assetUrl } from '@/utils/assets'
import { fmtDateTime } from '@/utils/csv'
import { useAdminData } from '@/composables/useAdminData'
import { useToast } from '@/composables/useToast'

const route = useRoute()
const toast = useToast()
const { loadProjects } = useAdminData()
const code = ref(route.params.code)
const tabs = [
  { key: 'info', label: 'Thông tin & bài tổng quan' },
  { key: 'products', label: 'Bảng giá' },
  { key: 'media', label: 'Hình ảnh & tài liệu' },
  { key: 'news', label: 'Tin tức liên quan' }
]
const tab = ref(route.query.tab || 'info')
const loading = ref(true)
const saving = ref(false)
const uploadingCover = ref(false)
const news = ref([])
const dirty = ref(false)
const form = reactive({
  id: null, projectName: '', pagePath: '', slogan: '', location: '', description: '', overviewHtml: '',
  imagePath: '', imageAlt: '', seoTitle: '', seoDescription: '', focusKeyword: '', canonicalUrl: '', isIndex: true,
  sortOrder: 0, isActive: true, updatedAt: null,
  // Bản dịch
  sloganEn: '', descriptionEn: '', overviewHtmlEn: '', seoTitleEn: '', seoDescriptionEn: '',
  sloganZh: '', descriptionZh: '', overviewHtmlZh: '', seoTitleZh: '', seoDescriptionZh: ''
})
const trTab = ref('En')

const load = async () => {
  loading.value = true
  try {
    const res = await adminApi.get(`/admin/projects/${code.value}`)
    const p = res.data.data
    Object.keys(form).forEach((k) => { form[k] = p[k] ?? (typeof form[k] === 'boolean' ? true : k === 'sortOrder' ? 0 : '') })
    form.id = p.id
    form.updatedAt = p.updatedAt
    const nr = await adminApi.get('/admin/news', { params: { projectCode: code.value } })
    news.value = nr.data?.data || []
    setTimeout(() => { dirty.value = false }, 300)
  } catch (e) {
    toast.error(apiMessage(e, 'Không tải được dự án'))
  } finally {
    loading.value = false
  }
}

const save = async () => {
  saving.value = true
  try {
    const { id, updatedAt, ...body } = form
    const res = await adminApi.put(`/admin/projects/${id}`, body)
    form.updatedAt = res.data.data.updatedAt
    dirty.value = false
    toast.success('Đã lưu dự án')
    loadProjects(true)
  } catch (e) {
    toast.error(apiMessage(e, 'Không lưu được'))
  } finally {
    saving.value = false
  }
}

const uploadCover = async (e) => {
  const f = e.target.files?.[0]
  e.target.value = ''
  if (!f) return
  uploadingCover.value = true
  const fd = new FormData()
  fd.append('file', f)
  fd.append('alt', form.imageAlt || form.projectName)
  try {
    const res = await adminApi.post(`/admin/projects/${form.id}/image`, fd)
    form.imagePath = res.data.data.imagePath
    form.imageAlt = res.data.data.imageAlt
    toast.success('Đã cập nhật ảnh đại diện')
  } catch (err) {
    toast.error(apiMessage(err, 'Tải ảnh thất bại'))
  } finally {
    uploadingCover.value = false
  }
}

watch(form, () => { dirty.value = true }, { deep: true })
const beforeUnload = (e) => { if (dirty.value && tab.value === 'info') { e.preventDefault(); e.returnValue = '' } }
onMounted(() => { load(); window.addEventListener('beforeunload', beforeUnload) })
onBeforeUnmount(() => window.removeEventListener('beforeunload', beforeUnload))
// 6 dự án có trang riêng: đường dẫn cố định (đổi sẽ làm sitemap/Google trỏ tới trang lỗi)
const CORE_PATHS = { SimonaHeights: '/simona-heights', QTerra: '/qterra', TheSailing: '/the-sailing', OceanResort: '/the-ocean-resort', Altara: '/altara-residences', CyraEstero: '/cyra-estero' }
const corePath = computed(() => CORE_PATHS[code.value] || '')
watch(corePath, (v) => { if (v) form.pagePath = v }, { immediate: true })
watch(() => form.pagePath, () => { if (corePath.value && form.pagePath !== corePath.value) form.pagePath = corePath.value })
</script>

<style scoped>
.field { @apply w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-terra-gold focus:ring-2 focus:ring-terra-gold/30; }
.lbl { @apply mb-1 block text-xs font-bold text-terra-dark; }
</style>
