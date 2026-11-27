<template>
  <div class="min-h-screen bg-white pb-24">
    <div v-if="loading" class="mx-auto max-w-3xl animate-pulse px-4 py-16">
      <div class="h-4 w-40 rounded bg-gray-200"></div>
      <div class="mt-6 h-10 w-full rounded bg-gray-200"></div>
      <div class="mt-3 h-10 w-2/3 rounded bg-gray-200"></div>
      <div class="mt-8 aspect-[16/9] w-full rounded bg-gray-100"></div>
    </div>

    <div v-else-if="!post" class="py-32 text-center">
      <h1 class="mb-4 font-serif text-3xl font-bold text-terra-red">{{ t('news.notFound') }}</h1>
      <router-link :to="lp('/tin-tuc')" class="font-bold uppercase text-terra-gold-dark underline">{{ t('news.back') }}</router-link>
    </div>

    <!-- Trang EN/RU nhưng bài chưa được dịch: không hiển thị tiếng Việt, mời đọc bản gốc -->
    <div v-else-if="!translated" class="mx-auto max-w-2xl px-4 py-28 text-center">
      <h1 class="font-serif text-3xl font-bold text-terra-red">{{ t('news.notTranslated') }}</h1>
      <p class="mt-4 text-terra-mid">{{ t('news.notTranslatedSub') }}</p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <router-link :to="`/tin-tuc/${post.slug}`" hreflang="vi" class="btn-red">{{ t('news.readVi') }}</router-link>
        <router-link :to="lp('/tin-tuc')" class="inline-flex items-center border border-terra-gold px-6 py-3 font-bold text-terra-ink hover:bg-terra-gold-bg">{{ t('news.back') }}</router-link>
      </div>
    </div>

    <template v-else>
      <article class="mx-auto mt-10 max-w-3xl px-4 sm:px-6 md:mt-14 lg:px-0">
        <!-- Đường dẫn -->
        <nav :aria-label="t('news.breadcrumb')" class="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-terra-mid">
          <router-link :to="lp('/')" class="hover:text-terra-red">{{ t('common.home') }}</router-link><span>/</span>
          <router-link :to="lp('/tin-tuc')" class="hover:text-terra-red">{{ t('common.news') }}</router-link>
          <template v-if="category"><span>/</span><router-link :to="{ path: lp('/tin-tuc'), query: { 'danh-muc': category.slug } }" class="hover:text-terra-red">{{ tx(category, 'name') }}</router-link></template>
        </nav>

        <header>
          <h1 class="font-serif text-3xl font-black leading-tight text-terra-ink md:text-5xl">{{ title }}</h1>
          <div class="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-terra-mid">
            <time :datetime="post.publishedAt || post.createdAt">{{ fmtDate(post.publishedAt || post.createdAt) }}</time>
            <span v-if="isUpdated">{{ t('news.updated', { date: fmtDate(post.updatedAt) }) }}</span>
            <router-link v-if="projectLink" :to="lp(projectLink.path)" class="rounded-full bg-terra-gold-bg px-3 py-1 text-xs font-bold text-terra-gold-dark hover:bg-terra-gold hover:text-white">{{ projectLink.name }}</router-link>
          </div>
          <p v-if="summary" class="mt-6 border-l-4 border-terra-gold pl-4 text-lg italic leading-relaxed text-terra-dark">{{ summary }}</p>
        </header>

        <figure class="mt-8">
          <img :src="assetUrl(post.thumbnailPath)" :alt="thumbAlt" class="w-full cursor-zoom-in rounded-sm object-cover shadow-md" fetchpriority="high" @click="openThumb" />
        </figure>

        <!-- Nội dung: giữ ảnh đúng vị trí trong bài (tốt cho người đọc và SEO hình ảnh) -->
        <div class="article-body mt-10" v-html="html" @click="onContentClick"></div>

        <!-- Kêu gọi -->
        <aside class="mt-14 border-t-4 border-terra-red bg-terra-paper p-6 md:p-8">
          <h2 class="font-serif text-2xl font-bold text-terra-ink">{{ projectLink ? t('news.ctaProject', { name: projectLink.name }) : t('news.ctaGeneral') }}</h2>
          <p class="mt-2 text-sm text-terra-mid">{{ t('news.ctaText') }}</p>
          <div class="mt-6 grid gap-6 md:grid-cols-[1fr_auto] md:items-start">
            <LeadForm :project="leadProject" source="news-detail" tone="light" :cta-label="t('form.ctaInfo')" />
            <div class="space-y-3 md:w-56">
              <a :href="`tel:${company.hotline}`" class="btn-red w-full !px-4 !py-3 text-center" @click="trackEvent('Click_Hotline', { location: 'news_detail' })">{{ t('common.call') }} {{ company.hotlineText }}</a>
              <router-link v-if="projectLink" :to="lp(projectLink.path)" class="btn-outline-gold w-full !border-terra-gold !px-4 !py-3 !text-terra-gold-dark hover:!text-terra-ink">{{ t('news.viewProject') }}</router-link>
            </div>
          </div>
        </aside>
      </article>

      <!-- Bài liên quan -->
      <section v-if="related.length" class="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 class="mb-6 font-serif text-2xl font-bold text-terra-red">{{ t('news.related') }}</h2>
        <div class="grid gap-6 md:grid-cols-3">
          <router-link v-for="r in related" :key="r.id" :to="lp(`/tin-tuc/${r.slug}`)" class="group overflow-hidden border border-terra-gold/20 bg-white shadow-sm transition hover:shadow-lg">
            <div class="aspect-[16/10] overflow-hidden bg-gray-100"><img :src="assetUrl(r.thumbnailPath)" :alt="tx(r, 'title')" loading="lazy" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
            <div class="p-4">
              <p class="text-xs font-bold text-terra-gold-dark">{{ fmtDate(r.publishedAt || r.createdAt) }}</p>
              <h3 class="mt-1 line-clamp-2 font-serif font-bold text-terra-ink group-hover:text-terra-red">{{ tx(r, 'title') }}</h3>
            </div>
          </router-link>
        </div>
      </section>

      <Lightbox v-model="viewer" :items="viewerItems" />
    </template>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import LeadForm from '@/components/LeadForm.vue'
import Lightbox from '@/components/Lightbox.vue'
import { API_BASE, assetUrl, fixHtmlAssets } from '@/utils/assets'
import { sanitizeHtml } from '@/utils/html'
import { trackEvent } from '@/utils/tracking'
import { absUrl, useSeo } from '@/composables/useSeo'
import { company } from '@/data/company'
import { fmtDate, hasTx, locale, localeInfo, lp, t, tx } from '@/i18n'

const PROJECT_PAGES = {
  SimonaHeights: { name: 'Simona Heights', path: '/simona-heights' },
  QTerra: { name: "Q'Terra", path: '/qterra' },
  TheSailing: { name: 'The Sailing', path: '/the-sailing' },
  OceanResort: { name: 'The Ocean Resort', path: '/the-ocean-resort' },
  Altara: { name: 'Altara Residences', path: '/altara-residences' },
  CyraEstero: { name: 'Cyra Estero', path: '/cyra-estero' }
}
const LEAD_PROJECTS = Object.keys(PROJECT_PAGES)

const route = useRoute()
const post = ref(null)
const loading = ref(true)
const related = ref([])
const categories = ref([])
const viewer = ref(null)
const viewerItems = ref([])

// Nội dung theo ngôn ngữ (title / titleEn / titleRu ...). Bản EN/RU cần có ít nhất tiêu đề + nội dung
const translated = computed(() => hasTx(post.value, ['title', 'content']))
const title = computed(() => tx(post.value, 'title'))
const summary = computed(() => tx(post.value, 'summary'))
const thumbAlt = computed(() => (locale.value === 'vi' ? post.value?.thumbnailAlt || post.value?.title : title.value))
const html = computed(() => fixHtmlAssets(sanitizeHtml(tx(post.value, 'content') || '')))
const category = computed(() => categories.value.find((c) => c.id === post.value?.categoryId) || null)
const projectLink = computed(() => PROJECT_PAGES[post.value?.projectCode] || null)
const leadProject = computed(() => (LEAD_PROJECTS.includes(post.value?.projectCode) ? post.value.projectCode : ''))
const isUpdated = computed(() => {
  const p = post.value
  if (!p?.updatedAt) return false
  return new Date(p.updatedAt) - new Date(p.publishedAt || p.createdAt) > 86400000
})

const isVi = computed(() => locale.value === 'vi')
useSeo({
  title: computed(() => (post.value ? `${tx(post.value, 'seoTitle') || title.value || post.value.title} | Terra Viet Land` : '')),
  description: computed(() => tx(post.value, 'seoDescription') || summary.value || ''),
  // OG / canonical do admin nhập là cho bản tiếng Việt
  ogTitle: computed(() => (isVi.value ? post.value?.ogTitle || '' : '')),
  ogDescription: computed(() => (isVi.value ? post.value?.ogDescription || '' : '')),
  image: computed(() => (post.value ? assetUrl(post.value.thumbnailPath) : '')),
  canonical: computed(() => (isVi.value ? post.value?.canonicalUrl || '' : '')),
  // Bài chưa dịch ở trang EN/RU: không cho Google lập chỉ mục
  noindex: computed(() => post.value?.isIndex === false || (post.value && !translated.value)),
  type: 'article',
  publishedTime: computed(() => post.value?.publishedAt || post.value?.createdAt || ''),
  modifiedTime: computed(() => post.value?.updatedAt || ''),
  jsonLd: computed(() => {
    const p = post.value
    if (!p || !translated.value) return null
    const url = window.location.origin + lp('/tin-tuc/' + p.slug)
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'NewsArticle',
          headline: (title.value || p.title).slice(0, 110),
          description: tx(p, 'seoDescription') || summary.value || '',
          inLanguage: localeInfo.value.htmlLang,
          image: [absUrl(assetUrl(p.thumbnailPath))],
          datePublished: p.publishedAt || p.createdAt,
          dateModified: p.updatedAt || p.publishedAt || p.createdAt,
          mainEntityOfPage: url,
          author: { '@type': 'Organization', name: company.shortName, url: window.location.origin },
          publisher: { '@type': 'Organization', name: company.shortName, logo: { '@type': 'ImageObject', url: window.location.origin + '/LOGO.png' } }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t('common.home'), item: window.location.origin + lp('/') },
            { '@type': 'ListItem', position: 2, name: t('common.news'), item: window.location.origin + lp('/tin-tuc') },
            { '@type': 'ListItem', position: 3, name: title.value || p.title, item: url }
          ]
        }
      ]
    }
  })
})

const openThumb = () => {
  viewerItems.value = [{ src: assetUrl(post.value.thumbnailPath), caption: thumbAlt.value }]
  viewer.value = 0
}
const onContentClick = (e) => {
  if (e.target?.tagName !== 'IMG') return
  const imgs = Array.from(e.currentTarget.querySelectorAll('img'))
  viewerItems.value = imgs.map((i) => ({ src: i.src, caption: i.alt }))
  viewer.value = imgs.indexOf(e.target)
}

const fetchPost = async (slug) => {
  loading.value = true
  related.value = []
  try {
    const res = await axios.get(`${API_BASE}/public/news/${slug}`)
    post.value = res.data.data
    trackEvent('View_Article', { slug, project: post.value.projectCode || 'GLOBAL' })
    axios.get(`${API_BASE}/public/news/${slug}/related`).then((r) => { related.value = (r.data?.data || []).filter((x) => hasTx(x, ['title'])) }).catch(() => {})
  } catch {
    post.value = null
    document.title = t('news.notFoundTitle')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchPost(route.params.slug)
  axios.get(`${API_BASE}/public/categories`).then((r) => { categories.value = r.data?.data || [] }).catch(() => {})
})
watch(() => route.params.slug, (s) => { if (s) fetchPost(s) })
</script>
