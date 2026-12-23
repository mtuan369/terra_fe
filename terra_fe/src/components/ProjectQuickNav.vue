<template>
  <!-- Mục lục nhanh của trang dự án: dính dưới thanh menu, khách bấm để tới ngay phần cần xem -->
  <nav v-if="links.length" class="sticky top-[89px] z-30 border-b border-terra-gold/30 bg-white/95 shadow-sm backdrop-blur md:top-[113px]" :aria-label="L.aria">
    <div class="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8 [scrollbar-width:none]">
      <a v-for="l in links" :key="l.id" :href="`#${l.id}`" class="shrink-0 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors"
        :class="active === l.id ? 'bg-terra-red text-white' : 'text-terra-dark hover:bg-terra-gold-bg hover:text-terra-red'">{{ l.label }}</a>
      <a href="#lead-form" class="ml-auto hidden shrink-0 rounded-full bg-terra-ink px-4 py-1.5 text-sm font-bold text-white hover:bg-terra-red md:inline-block">{{ L.cta }}</a>
    </div>
  </nav>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { pick } from '@/i18n'

const L = pick({
  vi: { aria: 'Mục lục dự án', cta: 'Nhận bảng giá', tong: 'Tổng quan', vitri: 'Vị trí', sp: 'Loại căn hộ', gia: 'Bảng giá', mb: 'Mặt bằng', layout: 'Layout căn', ti: 'Tiện ích', pc: 'Hình ảnh', pl: 'Pháp lý & CSBH', vid: 'Video', td: 'Tiến độ', faq: 'Hỏi đáp' },
  en: { aria: 'Project contents', cta: 'Get price list', tong: 'Overview', vitri: 'Location', sp: 'Unit types', gia: 'Prices', mb: 'Floor plans', layout: 'Layouts', ti: 'Amenities', pc: 'Gallery', pl: 'Legal & policy', vid: 'Videos', td: 'Progress', faq: 'FAQ' },
  zh: { aria: '项目目录', cta: '获取价格表', tong: '概况', vitri: '位置', sp: '户型', gia: '价格', mb: '平面图', layout: '户型图', ti: '配套', pc: '图片', pl: '法律与政策', vid: '视频', td: '进度', faq: '问答' }
})
// Thứ tự hiển thị; mục nào trang không có sẽ tự ẩn
const ALL = [
  ['tong-quan', 'tong'], ['vi-tri', 'vitri'], ['san-pham', 'sp'], ['bang-gia', 'gia'], ['layout', 'layout'], ['mat-bang', 'mb'],
  ['tien-ich', 'ti'], ['phoi-canh', 'pc'], ['thu-vien', 'pc'], ['video', 'vid'], ['phap-ly', 'pl'], ['tien-do', 'td'], ['hoi-dap', 'faq']
]
const links = ref([])
const active = ref('')
let observer = null

onMounted(async () => {
  await nextTick()
  setTimeout(() => {
    const seen = new Set()
    links.value = ALL.filter(([id, k]) => document.getElementById(id) && !seen.has(k) && seen.add(k)).map(([id, k]) => ({ id, label: L[k] }))
    observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) active.value = e.target.id })
    }, { rootMargin: '-40% 0px -55% 0px' })
    links.value.forEach((l) => observer.observe(document.getElementById(l.id)))
  }, 400)
})
onBeforeUnmount(() => observer?.disconnect())
</script>
