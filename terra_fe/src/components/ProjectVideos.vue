<template>
  <section v-if="videos.length" id="video" class="border-t border-terra-gold/30 bg-terra-paper py-14 md:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading :sub="L.sub">{{ L.title }}</SectionHeading>

      <!-- Video dài: khung ngang 16:9 -->
      <div v-if="longs.length" class="mt-10 grid gap-6" :class="longs.length > 2 ? 'md:grid-cols-2 lg:grid-cols-3' : longs.length > 1 ? 'md:grid-cols-2' : 'mx-auto max-w-4xl'">
        <VideoCard v-for="v in longs" :key="v.id" :v="v" :playing="playing === v.id" @play="play(v)" />
      </div>

      <!-- Shorts: khung dọc 9:16 -->
      <div v-if="shorts.length" class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <VideoCard v-for="v in shownShorts" :key="v.id" :v="v" vertical :playing="playing === v.id" @play="play(v)" />
      </div>

      <div class="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm">
        <button v-if="shorts.length > shownShorts.length" type="button" class="rounded-full border border-terra-gold px-5 py-2 font-semibold text-terra-ink hover:border-terra-red hover:text-terra-red" @click="showAll = true">{{ L.more }} ({{ shorts.length - shownShorts.length }})</button>
        <a :href="CHANNEL_URL" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-full bg-[#FF0000] px-5 py-2 font-semibold text-white hover:opacity-90">▶ {{ L.channel }}</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, h, ref } from 'vue'
import SectionHeading from './SectionHeading.vue'
import { CHANNEL_URL, projectVideos } from '@/data/videos'
import { trackEvent } from '@/utils/tracking'
import { pick } from '@/i18n'

const props = defineProps({ projectCode: { type: String, required: true } })
const L = pick({
  vi: { title: 'Video dự án', sub: 'Video thực tế từ kênh Terra Viet Land TV', more: 'Xem thêm video', channel: 'Kênh YouTube Terra Viet Land' },
  en: { title: 'Project videos', sub: 'Videos from the Terra Viet Land TV channel (in Vietnamese)', more: 'More videos', channel: 'Terra Viet Land on YouTube' },
  zh: { title: '项目视频', sub: 'Terra Viet Land TV 频道视频（越南语）', more: '更多视频', channel: 'Terra Viet Land YouTube 频道' }
})
const videos = projectVideos[props.projectCode] || []
const longs = videos.filter((v) => !v.short)
const shorts = videos.filter((v) => v.short)
const showAll = ref(false)
const shownShorts = computed(() => (showAll.value ? shorts : shorts.slice(0, 5)))
const playing = ref('')
const play = (v) => {
  playing.value = v.id
  trackEvent('Play_Video', { project: props.projectCode, video: v.id })
}

// Thẻ video: chỉ tải trình phát YouTube khi khách bấm (trang nhẹ, nhanh)
const VideoCard = (p, { emit }) =>
  h('div', { class: ['relative overflow-hidden rounded-sm bg-black shadow-lg', p.vertical ? 'aspect-[9/16]' : 'aspect-video'] }, [
    p.playing
      ? h('iframe', {
          src: `https://www.youtube-nocookie.com/embed/${p.v.id}?autoplay=1&rel=0&playsinline=1`,
          title: p.v.title, class: 'absolute inset-0 h-full w-full', allow: 'autoplay; encrypted-media; picture-in-picture', allowfullscreen: true
        })
      : h('button', { type: 'button', class: 'group absolute inset-0 text-left', 'aria-label': p.v.title, onClick: () => emit('play') }, [
          h('img', { src: `https://i.ytimg.com/vi/${p.v.id}/hqdefault.jpg`, alt: p.v.title, loading: 'lazy', class: 'absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105' }),
          h('span', { class: 'absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent' }),
          h('span', { class: 'absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-terra-red text-white shadow-xl transition-transform group-hover:scale-110' }, '▶'),
          h('span', { class: ['absolute inset-x-0 bottom-0 p-3 font-semibold leading-snug text-white', p.vertical ? 'text-xs' : 'text-sm md:text-base'] }, p.v.title)
        ])
  ])
VideoCard.props = ['v', 'vertical', 'playing']
VideoCard.emits = ['play']
</script>
