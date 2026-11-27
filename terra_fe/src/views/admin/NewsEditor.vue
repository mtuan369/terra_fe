<template>
  <div class="mx-auto max-w-7xl">
    <div class="mb-4 flex flex-wrap items-center gap-3">
      <router-link to="/admin/news" class="text-sm font-bold text-gray-500 hover:text-terra-ink">← Danh sách bài viết</router-link>
      <span v-if="isEdit" class="rounded-full px-2.5 py-0.5 text-xs font-bold" :class="form.isActive ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'">{{ form.isActive ? 'Đang hiển thị' : 'Nháp / đã ẩn' }}</span>
      <a v-if="isEdit && form.isActive" :href="`/tin-tuc/${form.slug}`" target="_blank" rel="noopener" class="text-sm font-bold text-terra-red hover:underline">Xem trên web ↗</a>
      <a v-if="isEdit && form.isActive && trDone.en" :href="`/en/news/${form.slug}`" target="_blank" rel="noopener" class="text-sm font-bold text-terra-red hover:underline">EN ↗</a>
      <a v-if="isEdit && form.isActive && trDone.ru" :href="`/ru/news/${form.slug}`" target="_blank" rel="noopener" class="text-sm font-bold text-terra-red hover:underline">RU ↗</a>
    </div>

    <div v-if="restorable" class="mb-4 flex flex-wrap items-center gap-3 rounded-lg border border-terra-gold bg-terra-gold-bg px-4 py-3 text-sm">
      <span class="flex-1">Có bản nháp chưa lưu từ lần trước ({{ fmtDateTime(restorable.savedAt) }}).</span>
      <button type="button" class="rounded bg-terra-ink px-3 py-1.5 text-xs font-bold text-white" @click="restoreDraft">Khôi phục</button>
      <button type="button" class="text-xs font-bold text-gray-500" @click="discardDraft">Bỏ qua</button>
    </div>

    <p v-if="loading" class="py-16 text-center text-sm text-gray-500">Đang tải bài viết...</p>

    <div v-else class="grid gap-6 lg:grid-cols-[1fr_370px]">
      <!-- CỘT TRÁI: nội dung -->
      <div class="min-w-0 space-y-5">
        <section class="space-y-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:p-5">
          <label class="block">
            <span class="lbl">Tiêu đề bài viết (H1) *</span>
            <textarea v-model="form.title" rows="2" maxlength="255" placeholder="VD: Bảng giá căn hộ Q'Terra Quy Nhơn mới nhất tháng 11/2026" class="field resize-none !text-lg !font-bold" @input="onTitle"></textarea>
            <span class="mt-1 block text-right text-[11px]" :class="form.title.length > 100 ? 'text-amber-600' : 'text-gray-400'">{{ form.title.length }} ký tự</span>
          </label>

          <div class="grid gap-3 sm:grid-cols-2">
            <label class="block">
              <span class="lbl">Gắn vào dự án</span>
              <select v-model="form.projectCode" class="field">
                <option value="GLOBAL">Tin chung (không thuộc dự án)</option>
                <option v-for="p in projects" :key="p.projectCode" :value="p.projectCode">{{ p.projectName }}</option>
              </select>
            </label>
            <label class="block">
              <span class="lbl">Danh mục <router-link to="/admin/categories" class="font-normal text-terra-red hover:underline">(quản lý)</router-link></span>
              <select v-model="form.categoryId" class="field">
                <option :value="null">Chưa phân loại</option>
                <option v-for="c in categoryOptions()" :key="c.id" :value="c.id">{{ c.label }}</option>
              </select>
            </label>
          </div>
        </section>

        <!-- Ảnh đại diện -->
        <section class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:p-5">
          <span class="lbl">Ảnh đại diện (ảnh bìa) *</span>
          <div class="grid gap-4 sm:grid-cols-[240px_1fr]">
            <div class="relative aspect-[16/10] overflow-hidden rounded-lg border-2 border-dashed bg-gray-50">
              <img v-if="thumbPreview" :src="thumbPreview" alt="" class="h-full w-full object-cover" />
              <span v-else class="absolute inset-0 flex items-center justify-center p-3 text-center text-xs text-gray-400">Chưa có ảnh. Nên dùng ảnh ngang 1200×630 để chia sẻ Facebook/Zalo đẹp.</span>
            </div>
            <div class="space-y-3">
              <div class="flex flex-wrap gap-2">
                <label class="cursor-pointer rounded bg-terra-ink px-4 py-2 text-xs font-bold text-white hover:bg-black">Tải ảnh từ máy<input type="file" accept="image/*" class="hidden" @change="onThumb" /></label>
                <button type="button" class="rounded border border-gray-300 px-4 py-2 text-xs font-bold hover:border-terra-gold" @click="pickerOpen = true">Chọn từ kho ảnh</button>
              </div>
              <p v-if="thumbFile" class="text-xs text-gray-500">{{ thumbFile.name }} · {{ fmtSize(thumbFile.size) }} <span v-if="thumbFile.size > 3145728" class="text-amber-600">(ảnh lớn sẽ được tự thu nhỏ)</span></p>
              <label class="block">
                <span class="lbl">ALT ảnh đại diện</span>
                <input v-model="form.thumbnailAlt" type="text" maxlength="255" :placeholder="form.title || 'Mô tả ảnh'" class="field" />
              </label>
            </div>
          </div>
        </section>

        <!-- Nội dung -->
        <section class="space-y-2">
          <span class="lbl">Nội dung chi tiết *</span>
          <RichEditor v-model="form.content" :project-code="form.projectCode" />
        </section>

        <section class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:p-5">
          <label class="block">
            <span class="lbl">Tóm tắt (sapo) <em class="font-normal text-gray-400">– để trống sẽ tự lấy đoạn đầu bài</em></span>
            <textarea v-model="form.summary" rows="3" maxlength="500" placeholder="2–3 câu giới thiệu nội dung chính, hiện dưới tiêu đề bài và ở danh sách tin." class="field"></textarea>
          </label>
        </section>

        <!-- BẢN DỊCH: bài chỉ hiện ở trang tiếng Anh / tiếng Nga khi đã nhập tiêu đề + nội dung của ngôn ngữ đó -->
        <section class="rounded-xl border border-terra-gold/40 bg-white p-4 shadow-sm md:p-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="font-bold text-terra-ink">Bản dịch tiếng Anh / tiếng Nga</h3>
              <p class="mt-0.5 text-xs text-gray-500">Không bắt buộc. Bài chưa dịch sẽ <b>không hiện</b> ở trang /en và /ru (khách nước ngoài không thấy chữ tiếng Việt).</p>
            </div>
            <div class="flex rounded-lg border border-gray-200 p-0.5 text-sm font-bold">
              <button v-for="l in TR_LANGS" :key="l.code" type="button" class="flex items-center gap-1.5 rounded-md px-3 py-1.5" :class="trTab === l.code ? 'bg-terra-ink text-white' : 'text-gray-600 hover:bg-gray-50'" @click="trTab = l.code">
                {{ l.label }}
                <span class="h-2 w-2 rounded-full" :class="trDone[l.code] ? 'bg-green-500' : 'bg-gray-300'" :title="trDone[l.code] ? 'Đã dịch' : 'Chưa dịch'"></span>
              </button>
            </div>
          </div>

          <div :key="trTab + trKey" class="mt-4 space-y-4">
            <p class="rounded bg-terra-paper px-3 py-2 text-xs text-gray-600">
              Đang nhập bản <b>{{ trLang.name }}</b> ·
              <span :class="trDone[trTab] ? 'text-green-700' : 'text-amber-700'">{{ trDone[trTab] ? 'Đã đủ tiêu đề và nội dung – bài sẽ hiện ở trang ' + trLang.path : 'Chưa đủ – cần tiêu đề và nội dung' }}</span>
              <button type="button" class="ml-2 font-bold text-terra-red underline" @click="copyFromVi">Chép bản tiếng Việt sang để dịch</button>
            </p>
            <label class="block">
              <span class="lbl">Tiêu đề ({{ trLang.label }})</span>
              <input v-model="form['title' + trSuffix]" type="text" maxlength="255" class="field !font-bold" :placeholder="trLang.code === 'en' ? 'VD: Q\'Terra Quy Nhon price list – November 2026' : 'Напр.: Цены Q\'Terra Quy Nhon – ноябрь 2026'" />
            </label>
            <label class="block">
              <span class="lbl">Tóm tắt ({{ trLang.label }}) <em class="font-normal text-gray-400">– để trống sẽ tự lấy đoạn đầu bài</em></span>
              <textarea v-model="form['summary' + trSuffix]" rows="2" maxlength="500" class="field"></textarea>
            </label>
            <div class="space-y-2">
              <span class="lbl">Nội dung ({{ trLang.label }})</span>
              <RichEditor v-model="form['content' + trSuffix]" :project-code="form.projectCode" />
            </div>
            <div class="grid gap-4 md:grid-cols-2">
              <label class="block">
                <span class="lbl">SEO Title ({{ trLang.label }})</span>
                <input v-model="form['seoTitle' + trSuffix]" type="text" maxlength="255" class="field" :placeholder="form['title' + trSuffix]" />
              </label>
              <label class="block">
                <span class="lbl">Meta Description ({{ trLang.label }}) <em class="font-normal text-gray-400">{{ (form['seoDescription' + trSuffix] || '').length }}/300</em></span>
                <textarea v-model="form['seoDescription' + trSuffix]" rows="2" maxlength="300" class="field"></textarea>
              </label>
            </div>
          </div>
        </section>
      </div>

      <!-- CỘT PHẢI: xuất bản + SEO -->
      <aside class="space-y-4 lg:sticky lg:top-0 lg:max-h-[calc(100dvh-8rem)] lg:self-start lg:overflow-y-auto lg:pb-4">
        <div class="space-y-2 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <button type="button" :disabled="saving" class="w-full rounded-lg bg-terra-red py-3 font-bold uppercase tracking-wider text-white shadow transition hover:bg-terra-red-deep disabled:opacity-50" @click="submit(true)">
            {{ saving === 'pub' ? 'Đang lưu...' : isEdit && form.isActive ? 'Cập nhật bài viết' : 'Xuất bản' }}
          </button>
          <button type="button" :disabled="saving" class="w-full rounded-lg border border-gray-300 py-2.5 text-sm font-bold text-terra-ink hover:bg-gray-50 disabled:opacity-50" @click="submit(false)">
            {{ saving === 'draft' ? 'Đang lưu...' : isEdit && form.isActive ? 'Chuyển về nháp (ẩn)' : 'Lưu nháp' }}
          </button>
          <p v-if="uploadPct" class="text-center text-xs text-gray-500">Đang tải ảnh lên: {{ uploadPct }}%</p>
          <div v-if="isEdit" class="border-t pt-2 text-xs text-gray-500">
            <p v-if="meta.publishedAt">Ngày đăng: {{ fmtDateTime(meta.publishedAt) }}</p>
            <p v-if="meta.updatedAt">Cập nhật: {{ fmtDateTime(meta.updatedAt) }}</p>
          </div>
        </div>

        <div class="rounded-xl border border-terra-gold/30 bg-terra-paper p-4">
          <h3 class="mb-3 font-bold">Công cụ SEO</h3>
          <SeoPanel :form="form" :title="form.title" :content="form.content" :thumbnail-alt="form.thumbnailAlt" @slug-edited="slugTouched = true" />
        </div>
      </aside>
    </div>

    <MediaPicker v-model="pickerOpen" :project-code="form.projectCode" upload-category="THUMBNAIL" title="Chọn ảnh đại diện" @select="onPicked" />
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router'
import RichEditor from '@/components/admin/RichEditor.vue'
import SeoPanel from '@/components/admin/SeoPanel.vue'
import MediaPicker from '@/components/admin/MediaPicker.vue'
import adminApi, { apiMessage } from '@/utils/adminApi'
import { assetUrl } from '@/utils/assets'
import { fmtDateTime, fmtSize } from '@/utils/csv'
import { slugify } from '@/utils/slug'
import { useAdminData } from '@/composables/useAdminData'
import { useToast } from '@/composables/useToast'

const DRAFT_KEY = 'terra_news_draft'
const route = useRoute()
const router = useRouter()
const toast = useToast()
const { projects, loadProjects, loadCategories, categoryOptions } = useAdminData()

const isEdit = computed(() => !!route.params.id)
const loading = ref(false)
const saving = ref(false)
const uploadPct = ref(0)
const pickerOpen = ref(false)
const slugTouched = ref(false)
const dirty = ref(false)
const thumbFile = ref(null)
const thumbPreview = ref('')
const restorable = ref(null)
const meta = reactive({ publishedAt: null, updatedAt: null })

const blank = () => ({
  title: '', slug: '', summary: '', content: '', projectCode: route.query.project || 'GLOBAL', categoryId: null,
  thumbnailPath: '', thumbnailAlt: '', focusKeyword: '', seoTitle: '', seoDescription: '', canonicalUrl: '',
  ogTitle: '', ogDescription: '', isIndex: true, isActive: false,
  // Bản dịch tiếng Anh / tiếng Nga
  titleEn: '', summaryEn: '', contentEn: '', seoTitleEn: '', seoDescriptionEn: '',
  titleRu: '', summaryRu: '', contentRu: '', seoTitleRu: '', seoDescriptionRu: ''
})
const TR_FIELDS = ['titleEn', 'summaryEn', 'contentEn', 'seoTitleEn', 'seoDescriptionEn', 'titleRu', 'summaryRu', 'contentRu', 'seoTitleRu', 'seoDescriptionRu']
const form = reactive(blank())

// ---- Bản dịch ----
const TR_LANGS = [
  { code: 'en', label: 'EN', name: 'tiếng Anh', path: '/en/news' },
  { code: 'ru', label: 'RU', name: 'tiếng Nga', path: '/ru/news' }
]
const trTab = ref('en')
const trKey = ref(0) // tăng để nạp lại trình soạn thảo sau khi chép nội dung
const trLang = computed(() => TR_LANGS.find((l) => l.code === trTab.value))
const trSuffix = computed(() => (trTab.value === 'en' ? 'En' : 'Ru'))
const hasText = (html) => !!(html || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim() || (html || '').includes('<img')
const trDone = computed(() => ({
  en: !!form.titleEn.trim() && hasText(form.contentEn),
  ru: !!form.titleRu.trim() && hasText(form.contentRu)
}))
// Chép nội dung tiếng Việt (giữ nguyên ảnh, bố cục) để người dịch sửa chữ trực tiếp
const copyFromVi = () => {
  const s = trSuffix.value
  const has = form['title' + s] || hasText(form['content' + s])
  if (has && !confirm('Ô bản dịch đang có nội dung. Ghi đè bằng bản tiếng Việt?')) return
  form['title' + s] = form.title
  form['summary' + s] = form.summary
  form['content' + s] = form.content
  trKey.value += 1
}

// SỬA LỖI cũ "m.toLowerCase is not a function": slug được tạo từ chuỗi tiêu đề, không phải từ sự kiện input
const onTitle = () => {
  if (!slugTouched.value) form.slug = slugify(form.title)
}

const onThumb = (e) => {
  const f = e.target.files?.[0]
  e.target.value = ''
  if (!f) return
  if (!/^image\//.test(f.type)) return toast.error('Vui lòng chọn tệp ảnh.')
  thumbFile.value = f
  form.thumbnailPath = ''
  thumbPreview.value = URL.createObjectURL(f)
  dirty.value = true
}
const onPicked = (m) => {
  thumbFile.value = null
  form.thumbnailPath = m.filePath
  thumbPreview.value = assetUrl(m.filePath)
  if (!form.thumbnailAlt) form.thumbnailAlt = m.altText || m.caption || ''
  dirty.value = true
}

const validate = (publish) => {
  if (!form.title.trim()) return 'Vui lòng nhập tiêu đề bài viết.'
  const text = form.content.replace(/<[^>]+>/g, '').trim()
  if (!text && !form.content.includes('<img')) return 'Nội dung bài viết đang trống.'
  if (!isEdit.value && !thumbFile.value && !form.thumbnailPath) return 'Vui lòng chọn ảnh đại diện cho bài viết.'
  if (publish && form.seoDescription.length > 300) return 'Meta Description tối đa 300 ký tự.'
  return ''
}

const submit = async (publish) => {
  const err = validate(publish)
  if (err) return toast.error(err)
  saving.value = publish ? 'pub' : 'draft'
  uploadPct.value = 0
  const fd = new FormData()
  const fields = ['title', 'slug', 'summary', 'content', 'projectCode', 'thumbnailAlt', 'focusKeyword', 'seoTitle', 'seoDescription', 'canonicalUrl', 'ogTitle', 'ogDescription', ...TR_FIELDS]
  fields.forEach((k) => fd.append(k, (form[k] || '').toString().trim()))
  if (form.categoryId) fd.append('categoryId', form.categoryId)
  fd.append('isIndex', form.isIndex ? 'true' : 'false')
  fd.append('isActive', publish ? 'true' : 'false')
  if (thumbFile.value) fd.append('file', thumbFile.value)
  else if (form.thumbnailPath) fd.append('thumbnailPath', form.thumbnailPath)

  try {
    const res = await adminApi.post(isEdit.value ? `/admin/news/${route.params.id}` : '/admin/news', fd, {
      onUploadProgress: (e) => { if (thumbFile.value && e.total) uploadPct.value = Math.round((e.loaded / e.total) * 100) }
    })
    const saved = res.data.data
    fill(saved)
    await nextTick()
    dirty.value = false
    clearTimeout(draftTimer)
    localStorage.removeItem(DRAFT_KEY)
    toast.success(res.data.message + (saved.slug !== slugify(form.title) && !slugTouched.value ? ` · Đường dẫn: /tin-tuc/${saved.slug}` : ''))
    if (!isEdit.value) router.replace(`/admin/news/${saved.id}`)
  } catch (e) {
    toast.error(apiMessage(e, 'Không lưu được bài viết'))
  } finally {
    saving.value = false
    uploadPct.value = 0
  }
}

const fill = (p) => {
  Object.keys(blank()).forEach((k) => {
    if (k === 'projectCode') form[k] = p[k] || 'GLOBAL'
    else if (k === 'categoryId') form[k] = p[k] ?? null
    else if (k === 'isIndex') form[k] = p[k] !== false
    else if (k === 'isActive') form[k] = !!p[k]
    else form[k] = p[k] ?? ''
  })
  thumbFile.value = null
  thumbPreview.value = p.thumbnailPath ? assetUrl(p.thumbnailPath) : ''
  form.thumbnailPath = ''
  meta.publishedAt = p.publishedAt
  meta.updatedAt = p.updatedAt
  slugTouched.value = true
}

const load = async () => {
  if (!isEdit.value) {
    Object.assign(form, blank())
    slugTouched.value = false
    thumbPreview.value = ''
    try {
      const d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null')
      if (d?.form?.title || d?.form?.content) restorable.value = d
    } catch { /* bỏ qua */ }
    return
  }
  loading.value = true
  try {
    const res = await adminApi.get(`/admin/news/${route.params.id}`)
    fill(res.data.data)
  } catch (e) {
    toast.error(apiMessage(e, 'Không tải được bài viết'))
  } finally {
    loading.value = false
    setTimeout(() => { dirty.value = false }, 400)
  }
}

const restoreDraft = () => {
  Object.assign(form, restorable.value.form)
  slugTouched.value = false
  restorable.value = null
}
const discardDraft = () => {
  localStorage.removeItem(DRAFT_KEY)
  restorable.value = null
}

// Tự lưu nháp vào trình duyệt khi đang viết bài mới (tránh mất bài khi lỡ đóng tab)
let draftTimer = null
watch(form, () => {
  dirty.value = true
  if (isEdit.value || (!form.title && !form.content)) return
  clearTimeout(draftTimer)
  draftTimer = setTimeout(() => {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify({ savedAt: new Date().toISOString(), form: { ...form, thumbnailPath: '' } })) } catch { /* bỏ qua */ }
  }, 1500)
}, { deep: true })

watch(() => route.params.id, () => { if (route.name === 'admin-news-edit' || route.name === 'admin-news-new') load() })

onBeforeRouteLeave(() => {
  if (dirty.value && !saving.value && (form.title || form.content)) return confirm('Bài viết có thay đổi chưa lưu. Rời trang?')
  return true
})
const beforeUnload = (e) => { if (dirty.value) { e.preventDefault(); e.returnValue = '' } }

onMounted(() => {
  loadProjects()
  loadCategories()
  load()
  window.addEventListener('beforeunload', beforeUnload)
})
onBeforeUnmount(() => {
  clearTimeout(draftTimer)
  window.removeEventListener('beforeunload', beforeUnload)
})
</script>

<style scoped>
.field { @apply w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-terra-gold focus:ring-2 focus:ring-terra-gold/30; }
.lbl { @apply mb-1 block text-xs font-bold text-terra-dark; }
</style>
