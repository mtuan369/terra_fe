<template>
  <!-- <main> trong App.vue đã chừa chỗ cho Navbar, nên ở đây chỉ cần khoảng cách nhỏ -->
  <div class="bg-terra-paper pb-24 min-h-screen pt-10 md:pt-16">
    <header class="mx-auto mb-10 max-w-3xl px-4 text-center md:mb-14" data-aos="fade-up">
      <h1 class="font-serif text-3xl font-bold text-terra-red md:text-5xl">{{ t('projects.title') }}</h1>
      <div class="mx-auto mt-4 h-[3px] w-14 rounded-full bg-brand-strip"></div>
      <p class="mt-5 text-sm leading-relaxed text-terra-mid md:text-base">{{ t('projects.sub') }}</p>
    </header>
    <!-- Danh sách dự án -->
    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <article 
          v-for="(project, index) in projects" 
          :key="project.id || index" 
          class="bg-white rounded-sm shadow-xl border border-terra-gold/20 overflow-hidden group hover:-translate-y-2 transition-transform duration-500 flex flex-col"
          data-aos="fade-up"
          :data-aos-delay="(index % 3) * 100"
        >
          <!-- Ảnh dự án -->
          <router-link :to="lp(project.link || '/')" class="block relative aspect-[4/3] overflow-hidden bg-gray-100">
            <img 
              :src="project.image" 
              :alt="project.name" 
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
              loading="lazy"
            />
            <div class="absolute top-4 left-4 bg-terra-red text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 shadow-md">
              {{ project.tagline || t('projects.featured') }}
            </div>
          </router-link>

          <!-- Thông tin dự án -->
          <div class="p-6 md:p-8 flex flex-col flex-1 bg-white">
            <h2 class="font-serif text-2xl font-bold text-terra-ink group-hover:text-terra-red transition-colors">
              {{ project.name }}
            </h2>
            <p class="mt-4 text-sm md:text-base text-terra-dark leading-relaxed line-clamp-3 flex-1">
              {{ project.description }}
            </p>
            <div class="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
              <span class="text-xs font-bold text-terra-mid uppercase tracking-wider flex items-center gap-1.5">
                <BrandIcon name="pin" :size="14" class="text-terra-gold" /> {{ t('common.quyNhon') }}
              </span>
              <router-link :to="lp(project.link || '/')" class="text-sm font-bold uppercase tracking-widest text-terra-gold-dark hover:text-terra-red transition-colors flex items-center gap-2 group/btn">
                {{ t('common.viewDetail') }}
                <svg class="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </router-link>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import BrandIcon from '@/components/BrandIcon.vue'
import { useSeo } from '@/composables/useSeo'
import { API_BASE, assetUrl } from '@/utils/assets'
import { cyraestero } from '@/data/cyraestero'
import { locale, lp, pick, t, tx } from '@/i18n'

// Import ảnh thật từ thư mục assets của bạn
import imgSimona from '../assets/SIMONA_trangchu.jpg'
import imgQterra from '../assets/QTERRA_trangchu.png'
import imgSailing from '../assets/img_thesailing/the-sailing-quy-nhon-2.jpg'
import imgOcean from '../assets/img_oceanresort/banner_ocean.jpg'
import imgAltara from '../assets/img_altara/altara-residences-quy-nhon.jpg'

useSeo({
  title: t('projects.seoTitle'),
  description: t('projects.seoDesc')
})

// Mô tả mặc định của 6 dự án theo 3 ngôn ngữ (admin có thể ghi đè trong trang quản trị)
const TEXT = {
  vi: [
    ['Simona Heights', 'Tọa lạc trên hai mặt tiền đắt giá bậc nhất trung tâm Phố Cổ Quy Nhơn, cách biển chỉ 300m, ôm trọn tầm nhìn hướng biển và đầm Thị Nại.', 'Căn hộ hạng sang'],
    ["Q'Terra", 'Tên thương mại mới của dự án Q1 Tower Quy Nhơn, tọa lạc tại số 1 Ngô Mây, ngay quảng trường Nguyễn Tất Thành và bãi biển Quy Nhơn.', 'Căn hộ biển'],
    ['The Sailing Quy Nhơn', 'Căn hộ biển sở hữu vĩnh viễn, 3 mặt tiền đường lớn, 41 tầng, 19 căn/tầng, ngay trung tâm phố biển Quy Nhơn.', 'Sở hữu vĩnh viễn'],
    ['The Ocean Resort Quy Nhơn', 'Tổ hợp nghỉ dưỡng biển sang trọng bậc nhất Nhơn Hội với 290 biệt thự biển, quản lý vận hành bởi Fusion.', 'Biệt thự biển 5 sao'],
    ['Altara Residences Quy Nhơn', 'Căn hộ biển sổ hồng lâu dài ngay trung tâm, 479 căn hộ thiết kế thông minh, bàn giao về ở ngay.', 'Sổ hồng lâu dài'],
    ['Cyra Estero Quy Nhơn', 'Căn hộ ven sông Hà Thanh của CNT Group: 18 tầng, 210 căn Studio – 3PN, 100% có lô gia, hơn 25 tiện ích nội khu.', 'Sống chất bên sông']
  ],
  en: [
    ['Simona Heights', 'Set on two of the most prized frontages in the heart of Quy Nhon Old Quarter, just 300 m from the sea, with sweeping views of the ocean and Thi Nai Lagoon.', 'Luxury apartments'],
    ["Q'Terra", 'The new name of the Q1 Tower Quy Nhon project, at No. 1 Ngo May Street, right on Nguyen Tat Thanh Square and Quy Nhon beach.', 'Seafront apartments'],
    ['The Sailing Quy Nhon', 'Freehold sea-view apartments with 3 main-road frontages, 41 floors and 19 units per floor in the centre of Quy Nhon.', 'Freehold ownership'],
    ['The Ocean Resort Quy Nhon', 'The most luxurious beach resort complex in Nhon Hoi, with 290 beachfront villas operated by Fusion.', '5-star beach villas'],
    ['Altara Residences Quy Nhon', 'Sea-view apartments with long-term pink book (title) in the city centre: 479 smart-design units, ready to move in.', 'Long-term ownership title'],
    ['Cyra Estero Quy Nhon', 'Riverside apartments on the Ha Thanh River by CNT Group: 18 floors, 210 units from studio to 3 bedrooms, every unit with a loggia, 25+ on-site amenities.', 'Quality riverside living']
  ],
  ru: [
    ['Simona Heights', 'Комплекс с двумя самыми престижными фасадами в центре Старого квартала Куинёна, всего в 300 м от моря, с панорамным видом на море и лагуну Тхинай.', 'Апартаменты класса люкс'],
    ["Q'Terra", 'Новое название проекта Q1 Tower Quy Nhon: улица Нго Май, 1, прямо у площади Нгуен Тат Тхань и городского пляжа Куинёна.', 'Апартаменты у моря'],
    ['The Sailing Quy Nhon', 'Апартаменты у моря в бессрочной собственности: 3 фасада на главные улицы, 41 этаж, 19 квартир на этаже, в самом центре Куинёна.', 'Бессрочная собственность'],
    ['The Ocean Resort Quy Nhon', 'Самый роскошный курортный комплекс на полуострове Нёнхой: 290 вилл на берегу моря под управлением Fusion.', 'Пляжные виллы 5*'],
    ['Altara Residences Quy Nhon', 'Апартаменты у моря в центре города с долгосрочным свидетельством о собственности: 479 квартир с продуманной планировкой, готовы к заселению.', 'Долгосрочная собственность'],
    ['Cyra Estero Quy Nhon', 'Апартаменты на берегу реки Хатхань от CNT Group: 18 этажей, 210 квартир от студий до 3 спален, у каждой лоджия, более 25 объектов инфраструктуры.', 'Жизнь у реки']
  ]
}
const META = [
  { id: 1, image: imgSimona, link: '/simona-heights' },
  { id: 2, image: imgQterra, link: '/qterra' },
  { id: 3, image: imgSailing, link: '/the-sailing' },
  { id: 4, image: imgOcean, link: '/the-ocean-resort' },
  { id: 5, image: imgAltara, link: '/altara-residences' },
  { id: 6, image: cyraestero.hero.desktop, link: '/cyra-estero' }
]
const defaultProjects = META.map((m, i) => {
  const [name, description, tagline] = pick(TEXT)[i]
  return { ...m, name, description, tagline }
})

const projects = ref([])

const pathToId = { '/simona-heights': 1, '/qterra': 2, '/the-sailing': 3, '/the-ocean-resort': 4, '/altara-residences': 5, '/cyra-estero': 6 }

onMounted(async () => {
  projects.value = defaultProjects
  try {
    const res = await axios.get(`${API_BASE}/public/projects`)
    const apiData = res.data?.data || []
    if (!apiData.length) return
    const byPath = Object.fromEntries(apiData.filter((p) => p.pagePath).map((p) => [p.pagePath, p]))
    projects.value = defaultProjects
      .filter((d) => !apiData.length || byPath[d.link]) // dự án bị ẩn trong admin thì ẩn khỏi danh sách
      .map((d) => {
        const p = byPath[d.link]
        if (!p) return d
        // Mô tả/khẩu hiệu admin nhập: tiếng Việt dùng trường gốc, EN/RU dùng trường đã dịch (trống thì giữ bản mặc định)
        const name = locale.value === 'vi' ? p.projectName || d.name : d.name
        return { ...d, name, description: tx(p, 'description') || d.description, tagline: tx(p, 'slogan') || d.tagline, image: p.imagePath ? assetUrl(p.imagePath) : d.image, order: p.sortOrder ?? pathToId[d.link] }
      })
      .sort((a, b) => (a.order ?? a.id) - (b.order ?? b.id))
  } catch {
    projects.value = defaultProjects
  }
})
</script>
