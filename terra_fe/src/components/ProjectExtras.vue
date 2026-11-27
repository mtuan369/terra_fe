<template>
  <!-- Nội dung do trang quản trị nhập cho dự án: bài tổng quan + tài liệu tải về -->
  <section v-if="overview || documents.length" class="border-t-2 border-terra-gold bg-white py-16 md:py-20">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <SectionHeading v-if="overview">{{ t('extras.overview', { name: projectName }) }}</SectionHeading>
      <article v-if="overview" class="article-body mt-10" v-html="html" @click="onClick"></article>

      <div v-if="documents.length" class="mt-12 rounded-sm border border-terra-gold/40 bg-terra-gold-bg p-6">
        <h3 class="font-serif text-xl font-bold text-terra-ink">{{ t('extras.documents') }}</h3>
        <ul class="mt-4 grid gap-3 sm:grid-cols-2">
          <li v-for="(d, i) in documents" :key="d.id">
            <a :href="assetUrl(d.filePath)" target="_blank" rel="noopener" class="flex items-center gap-3 border border-terra-gold/40 bg-white px-4 py-3 font-semibold text-terra-ink transition-colors hover:border-terra-red hover:text-terra-red" @click="trackEvent('Download_Document', { project: projectCode, document: d.caption || d.filePath })">
              <BrandIcon name="download" :size="20" class="shrink-0 text-terra-red" />
              {{ docLabel(d, i) }}
            </a>
          </li>
        </ul>
      </div>
    </div>
    <Lightbox v-model="viewer" :items="viewerItems" />
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import axios from 'axios'
import BrandIcon from './BrandIcon.vue'
import Lightbox from './Lightbox.vue'
import SectionHeading from './SectionHeading.vue'
import { API_BASE, assetUrl, fixHtmlAssets } from '@/utils/assets'
import { sanitizeHtml } from '@/utils/html'
import { trackEvent } from '@/utils/tracking'
import { useSeo } from '@/composables/useSeo'
import { locale, t, tx } from '@/i18n'

const props = defineProps({ projectCode: { type: String, required: true } })

const project = ref(null)
const documents = ref([])
const viewer = ref(null)
const viewerItems = ref([])

// Bài tổng quan theo ngôn ngữ (overviewHtml / overviewHtmlEn / overviewHtmlRu); chưa dịch thì ẩn
const overview = computed(() => tx(project.value, 'overviewHtml'))
const html = computed(() => fixHtmlAssets(sanitizeHtml(overview.value || '')))
// Tên dự án nhập trong admin có dấu tiếng Việt -> trang EN/RU bỏ dấu (VD "Quy Nhơn" -> "Quy Nhon")
const projectName = computed(() => {
  const n = project.value?.projectName || ''
  return locale.value === 'vi' ? n : n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
})
// Tên tài liệu do admin nhập bằng tiếng Việt -> trang EN/RU dùng tên chung "Tải tài liệu 1, 2..."
const docLabel = (d, i) => (locale.value === 'vi' && d.caption ? d.caption : documents.value.length > 1 ? t('extras.downloadN', { n: i + 1 }) : t('extras.download'))

// SEO nhập trong trang quản trị sẽ ghi đè SEO mặc định của trang dự án
useSeo({
  title: computed(() => tx(project.value, 'seoTitle')),
  description: computed(() => tx(project.value, 'seoDescription')),
  image: computed(() => (project.value?.imagePath ? assetUrl(project.value.imagePath) : '')),
  canonical: computed(() => project.value?.canonicalUrl || ''),
  noindex: computed(() => project.value?.isIndex === false)
})

const onClick = (e) => {
  if (e.target?.tagName !== 'IMG') return
  const imgs = Array.from(e.currentTarget.querySelectorAll('img'))
  viewerItems.value = imgs.map((i) => ({ src: i.src, caption: i.alt }))
  viewer.value = imgs.indexOf(e.target)
}

onMounted(async () => {
  const [p, d] = await Promise.allSettled([
    axios.get(`${API_BASE}/public/projects/${props.projectCode}`),
    axios.get(`${API_BASE}/public/media/${props.projectCode}/DOCUMENT`)
  ])
  if (p.status === 'fulfilled') project.value = p.value.data?.data || null
  if (d.status === 'fulfilled') documents.value = d.value.data?.data || []
})
</script>
