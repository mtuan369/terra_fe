<template>
  <div class="min-h-screen bg-terra-paper pb-24 pt-10 md:pt-16">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <header class="mx-auto mb-8 max-w-3xl text-center md:mb-10">
        <h1 class="font-serif text-3xl font-bold text-terra-red md:text-5xl">{{ activeCategory ? tx(activeCategory, 'name') : t('news.title') }}</h1>
        <div class="mx-auto mt-4 h-[3px] w-14 rounded-full bg-brand-strip"></div>
        <p class="mt-5 text-sm leading-relaxed text-terra-mid md:text-base">{{ tx(activeCategory, 'description') || t('news.sub') }}</p>
      </header>

      <!-- Danh mục mẹ / con -->
      <nav v-if="parents.length" :aria-label="t('news.categories')" class="mb-10 space-y-3">
        <div class="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:justify-center md:px-0 [scrollbar-width:none]">
          <router-link :to="{ path: lp('/tin-tuc') }" class="chip" :class="!catSlug ? 'chip-on' : ''">{{ t('news.all') }}</router-link>
          <router-link v-for="c in parents" :key="c.id" :to="{ path: lp('/tin-tuc'), query: { 'danh-muc': c.slug } }" class="chip" :class="activeParent?.id === c.id ? 'chip-on' : ''">{{ tx(c, 'name') }}</router-link>
        </div>
        <div v-if="subCategories.length" class="-mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:justify-center md:px-0 [scrollbar-width:none]">
          <router-link v-for="c in subCategories" :key="c.id" :to="{ path: lp('/tin-tuc'), query: { 'danh-muc': c.slug } }" class="chip !py-1.5 !text-xs" :class="activeCategory?.id === c.id ? 'chip-on' : ''">{{ tx(c, 'name') }}</router-link>
        </div>
      </nav>
      
      <div v-if="loading" class="text-center py-32 bg-white rounded-lg shadow-sm border border-gray-100">
        <div class="inline-block animate-spin rounded-full h-10 w-10 border-4 border-terra-red border-t-transparent"></div>
        <p class="mt-4 text-terra-mid font-semibold">{{ t('news.loading') }}</p>
      </div>
      
      <div v-else-if="allPosts.length === 0" class="text-center py-24 bg-white rounded-lg shadow-sm border border-gray-100">
        <h2 class="text-2xl font-serif text-terra-ink mb-2">{{ t('news.empty') }}</h2>
        <p class="text-terra-mid">{{ t('news.emptySub') }}</p>
      </div>

      <div v-else>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <article 
            v-for="(post, index) in paginatedPosts" 
            :key="post.id" 
            class="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col transform hover:-translate-y-1"
            data-aos="fade-up" 
            :data-aos-delay="(index % 3) * 100"
          >
            <!-- CỤM ẢNH GHÉP (Giống Hình 1) -->
            <router-link :to="lp(`/tin-tuc/${post.slug}`)" class="block relative aspect-[4/3] overflow-hidden bg-gray-100">
              <ImageCollage :images="getImagesForPost(post)" :badge="getImagesForPost(post).length" :alt="tx(post, 'title')" />
            </router-link>
            
            <!-- Nội dung -->
            <div class="p-5 flex flex-col flex-1 bg-white">
              <router-link :to="lp(`/tin-tuc/${post.slug}`)" class="focus:outline-none block mb-3">
                <h3 class="font-serif text-lg font-bold text-terra-ink group-hover:text-terra-red transition-colors line-clamp-2 leading-snug">
                  {{ tx(post, 'title') }}
                </h3>
              </router-link>
              
              <!-- Các icon meta (fake giống hình 1) -->
              <div class="flex items-center gap-4 text-xs font-semibold text-gray-500 mb-4 pb-4 border-b border-gray-100">
                <span class="flex items-center gap-1"><svg class="w-4 h-4 text-terra-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg> {{ fmtDate(post.publishedAt || post.createdAt) }}</span>
                <span class="flex items-center gap-1"><svg class="w-4 h-4 text-terra-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg> {{ t('common.quyNhon') }}</span>
              </div>
              
              <p class="text-terra-dark text-sm leading-relaxed mb-4 line-clamp-2 flex-1">
                {{ tx(post, 'summary') }}
              </p>
              
              <span class="inline-flex items-center text-xs font-bold uppercase tracking-widest text-terra-red transition-colors mt-auto group/link">
                {{ t('common.viewDetail') }}
                <svg class="ml-1.5 w-4 h-4 transform group-hover/link:translate-x-1.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </span>
            </div>
          </article>
        </div>

        <!-- Thanh Phân Trang -->
        <div v-if="totalPages > 1" class="mt-16 flex justify-center items-center gap-2" ref="paginationRef">
          <button :aria-label="t('news.prevPage')" @click="changePage(currentPage - 1)" :disabled="currentPage === 1" class="w-10 h-10 flex items-center justify-center rounded-sm border border-gray-300 bg-white text-terra-ink hover:bg-terra-gold hover:text-white transition-colors disabled:opacity-30"><svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg></button>
          <button v-for="page in totalPages" :key="page" @click="changePage(page)" class="w-10 h-10 flex items-center justify-center rounded-sm border font-bold text-sm transition-colors" :class="currentPage === page ? 'bg-terra-red border-terra-red text-white shadow-md' : 'bg-white border-gray-300 text-terra-ink hover:border-terra-red hover:text-terra-red'">{{ page }}</button>
          <button :aria-label="t('news.nextPage')" @click="changePage(currentPage + 1)" :disabled="currentPage === totalPages" class="w-10 h-10 flex items-center justify-center rounded-sm border border-gray-300 bg-white text-terra-ink hover:bg-terra-gold hover:text-white transition-colors disabled:opacity-30"><svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg></button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, defineComponent, h, watch } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import { API_BASE, assetUrl } from '@/utils/assets'
import { useSeo } from '@/composables/useSeo'
import { fmtDate, hasTx, lp, t, tx } from '@/i18n'

const route = useRoute()
const allCategories = ref([])
// Trang EN/RU chỉ hiện danh mục đã có tên dịch
const categories = computed(() => allCategories.value.filter((c) => hasTx(c, ['name'])))
const catSlug = computed(() => route.query['danh-muc'] || '')
const activeCategory = computed(() => categories.value.find((c) => c.slug === catSlug.value) || null)
const parents = computed(() => categories.value.filter((c) => !c.parentId))
const activeParent = computed(() => {
  const c = activeCategory.value
  if (!c) return null
  return c.parentId ? categories.value.find((x) => x.id === c.parentId) : c
})
const subCategories = computed(() => (activeParent.value ? categories.value.filter((c) => c.parentId === activeParent.value.id) : []))

useSeo({
  title: computed(() => (activeCategory.value ? `${tx(activeCategory.value, 'seoTitle') || tx(activeCategory.value, 'name')} | Terra Viet Land` : t('news.seoTitle'))),
  description: computed(() => tx(activeCategory.value, 'seoDescription') || tx(activeCategory.value, 'description') || t('news.seoDesc'))
})

// --- COMPONENT CON: HIỂN THỊ CỤM ẢNH GHÉP (COLLAGE) ---
const ImageCollage = defineComponent({
  props: ['images', 'badge', 'alt'],
  setup(props) {
    return () => {
      const imgs = props.images || []
      if (imgs.length === 0) return h('div', { class: 'w-full h-full bg-gray-200 flex items-center justify-center text-gray-400' }, t('news.noImage'))
      
      // Nếu chỉ có 1 ảnh
      if (imgs.length === 1) {
        return h('img', { src: imgs[0], alt: props.alt || '', loading: 'lazy', class: 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-700' })
      }

      // Nếu có >= 2 ảnh: Layout 1 to bên trái, 2 nhỏ bên phải (hoặc 1 nhỏ + badge)
      return h('div', { class: 'w-full h-full flex gap-1' }, [
        h('div', { class: 'w-2/3 h-full overflow-hidden' }, [
          h('img', { src: imgs[0], alt: props.alt || '', loading: 'lazy', class: 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-700' })
        ]),
        h('div', { class: 'w-1/3 h-full flex flex-col gap-1' }, [
          h('div', { class: 'h-1/2 w-full overflow-hidden' }, [
            h('img', { src: imgs[1], class: 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-700' })
          ]),
          h('div', { class: 'h-1/2 w-full relative overflow-hidden bg-gray-100' }, [
            imgs[2] ? h('img', { src: imgs[2], class: 'w-full h-full object-cover' }) : null,
            // Badge đếm số ảnh (như hình 1)
            h('div', { class: 'absolute bottom-2 right-2 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1 backdrop-blur-sm' }, [
              h('svg', { class: 'w-3 h-3', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' }, [
                h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' })
              ]),
              props.badge
            ])
          ])
        ])
      ])
    }
  }
})

const allPosts = ref([])
const loading = ref(true)
const currentPage = ref(1)
const postsPerPage = 9
const paginationRef = ref(null)

const totalPages = computed(() => Math.ceil(allPosts.value.length / postsPerPage))
const paginatedPosts = computed(() => {
  const start = (currentPage.value - 1) * postsPerPage
  return allPosts.value.slice(start, start + postsPerPage)
})

const changePage = (page) => {
  if (page < 1 || page > totalPages.value) return
  currentPage.value = page
  if (paginationRef.value) {
    const y = paginationRef.value.getBoundingClientRect().top + window.pageYOffset - 120
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}

// Hàm trích xuất tất cả ảnh từ nội dung bài viết (Bao gồm cả Thumbnail)
const getImagesForPost = (post) => {
  let imgs = [assetUrl(post.thumbnailPath)]
  if (post.content) {
    const doc = new DOMParser().parseFromString(post.content, 'text/html')
    const contentImgs = Array.from(doc.querySelectorAll('img')).map(img => {
       let src = img.getAttribute('src')
       return assetUrl(src)
    })
    // Gộp mảng và loại bỏ ảnh trùng nhau
    imgs = [...new Set([...imgs, ...contentImgs])]
  }
  return imgs.filter(url => url)
}


const fetchPosts = async () => {
  loading.value = true
  currentPage.value = 1
  try {
    const res = await axios.get(`${API_BASE}/public/news`, { params: catSlug.value ? { category: catSlug.value } : {} })
    // Trang EN/RU chỉ hiện bài đã có bản dịch (tránh khách nước ngoài thấy tiếng Việt)
    allPosts.value = (res.data.data || []).filter((p) => hasTx(p, ['title']))
  } catch (err) {
    allPosts.value = []
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchPosts()
  axios.get(`${API_BASE}/public/categories`).then((r) => { allCategories.value = r.data?.data || [] }).catch(() => {})
})
watch(catSlug, fetchPosts)
</script>
<style scoped>
.chip { @apply shrink-0 whitespace-nowrap border border-terra-gold/50 bg-white px-4 py-2 text-sm font-semibold text-terra-ink transition-colors hover:border-terra-red; }
.chip-on { @apply border-terra-red bg-terra-red text-white hover:text-white; }
.line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
</style>
