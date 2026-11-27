<template>
  <section v-if="posts.length > 0" class="py-16 bg-terra-paper border-t border-terra-gold/30">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading :sub="t('projectNews.sub')">{{ t('projectNews.title') }}</SectionHeading>
      
      <div class="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <router-link 
          v-for="post in posts" 
          :key="post.id" 
          :to="lp(`/tin-tuc/${post.slug}`)"
          class="bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 border border-terra-gold/20 overflow-hidden group flex flex-col"
        >
          <div class="aspect-[16/10] overflow-hidden bg-gray-100">
            <img :src="assetUrl(post.thumbnailPath)" :alt="tx(post, 'title')" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          </div>
          <div class="p-5 flex flex-col flex-1">
            <p class="text-xs font-bold text-terra-gold-dark mb-2">{{ fmtDate(post.publishedAt || post.createdAt) }}</p>
            <h3 class="font-serif text-lg font-bold text-terra-ink group-hover:text-terra-red transition-colors line-clamp-2 leading-snug">
              {{ tx(post, 'title') }}
            </h3>
            <p class="mt-2 text-sm text-terra-mid line-clamp-2 flex-1">{{ tx(post, 'summary') }}</p>
            <span class="mt-4 text-xs font-bold text-terra-red flex items-center gap-1">{{ t('common.readMore') }} <span class="text-lg leading-none">→</span></span>
          </div>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { API_BASE, assetUrl } from '@/utils/assets'
import SectionHeading from './SectionHeading.vue'
import { fmtDate, hasTx, lp, t, tx } from '@/i18n'

const props = defineProps({
  projectCode: { type: String, required: true }
})

const posts = ref([])


onMounted(async () => {
  try {
    const res = await axios.get(`${API_BASE}/public/news/project/${props.projectCode}`)
    // Trang EN/RU chỉ hiện bài đã có bản dịch; lấy 3 bài mới nhất cho gọn
    posts.value = (res.data?.data || []).filter((p) => hasTx(p, ['title'])).slice(0, 3)
  } catch (err) {
    posts.value = []
  }
})
</script>
