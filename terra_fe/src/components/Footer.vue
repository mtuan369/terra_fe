<template>
  <footer class="relative overflow-hidden bg-terra-paper text-terra-dark" data-aos="fade-up">
    <!-- Đường viền dải màu thương hiệu trên cùng -->
    <div class="h-1 w-full bg-brand-strip"></div>

    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-12 lg:grid-cols-12">
        
        <!-- Cột 1: Thương hiệu & Mạng xã hội -->
        <div class="lg:col-span-4">
          <router-link :to="lp('/')" :aria-label="t('nav.homeAria')" class="inline-block rounded-sm bg-white px-4 py-3 shadow-sm transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-gold border border-terra-gold/20">
            <img :src="logo" alt="Terra Viet Land" class="h-12 w-auto md:h-14" />
          </router-link>
          <p class="mt-6 font-serif text-lg font-bold tracking-wide text-terra-red">{{ companyText('slogan') }}</p>
          <p class="mt-4 text-sm leading-relaxed text-terra-mid">{{ t('footer.about') }}</p>
          
          <!-- Nút Mạng xã hội (Đã thay bằng Icon) -->
          <div class="mt-6 flex gap-3">
            <!-- Facebook -->
            <a :href="company.social.facebook" target="_blank" rel="noopener" class="flex h-10 w-10 items-center justify-center rounded-full bg-terra-gold/10 text-terra-ink transition-all hover:bg-[#1877F2] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-gold" aria-label="Facebook">
              <svg class="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            
            <!-- YouTube -->
            <a :href="company.social.youtube" target="_blank" rel="noopener" class="flex h-10 w-10 items-center justify-center rounded-full bg-terra-gold/10 text-terra-ink transition-all hover:bg-[#FF0000] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-gold" aria-label="YouTube">
              <svg class="w-[20px] h-[20px] fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
            
            <!-- TikTok -->
            <a :href="company.social.tiktok" target="_blank" rel="noopener" class="flex h-10 w-10 items-center justify-center rounded-full bg-terra-gold/10 text-terra-ink transition-all hover:bg-black hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-gold" aria-label="TikTok">
              <svg class="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.17-3.4-3.32-3.6-5.65-.02-.34-.03-.67-.02-1.01.18-2.35 1.49-4.58 3.5-5.82 1.48-.92 3.28-1.31 5.03-1.12v4.12c-.72-.09-1.47.01-2.12.32-.89.42-1.49 1.37-1.55 2.36-.07.85.24 1.73.84 2.32.7.69 1.76.94 2.7.68.77-.2 1.39-.78 1.64-1.53.19-.54.21-1.12.21-1.69V.02z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Cột 2: Thông tin liên hệ & Link nhanh -->
        <div class="lg:col-span-4">
          <h3 class="mb-6 font-serif text-xl font-bold uppercase tracking-wider text-terra-gold-dark">{{ t('footer.contact') }}</h3>
          <ul class="space-y-4 text-sm text-terra-mid">
            <li class="flex items-start gap-3">
              <span class="mt-0.5 text-terra-red">📍</span>
              <span class="leading-relaxed">{{ companyText('address') }}</span>
            </li>
            <li class="flex items-center gap-3">
              <span class="text-terra-red">📞</span>
              <a :href="`tel:${company.hotline}`" class="font-bold tracking-wider text-terra-ink transition-colors hover:text-terra-red focus:outline-none focus-visible:underline">{{ company.hotlineText }}</a>
            </li>
            <li class="flex items-center gap-3">
              <span class="text-terra-red">✉️</span>
              <a :href="`mailto:${company.email}`" class="transition-colors hover:text-terra-red focus:outline-none focus-visible:underline">{{ company.email }}</a>
            </li>
          </ul>

          <h3 class="mb-4 mt-8 font-serif text-xl font-bold uppercase tracking-wider text-terra-gold-dark">{{ t('footer.projects') }}</h3>
          <ul class="space-y-3 text-sm text-terra-mid">
            <li v-for="p in footerProjects" :key="p.to">
              <router-link :to="lp(p.to)" class="flex items-center gap-2 font-medium transition-colors hover:text-terra-red focus:outline-none focus-visible:underline">
                <span class="text-[10px] text-terra-gold">♦</span> {{ p.label }} {{ t('common.quyNhon') }}
              </router-link>
            </li>
          </ul>
          <p class="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
            <router-link :to="lp('/tin-tuc')" class="hover:text-terra-red">{{ t('nav.news') }}</router-link>
            <router-link :to="lp('/ve-chung-toi')" class="hover:text-terra-red">{{ t('nav.about') }}</router-link>
            <router-link :to="lp('/lien-he')" class="hover:text-terra-red">{{ t('nav.contact') }}</router-link>
          </p>
        </div>

        <!-- Cột 3: Google Maps -->
        <div class="lg:col-span-4 relative h-64 min-h-[250px] w-full overflow-hidden rounded-sm border border-terra-gold/30 shadow-md group lg:h-auto">
          <div class="pointer-events-none absolute inset-0 z-10 bg-white/10 transition-colors duration-500 group-hover:bg-transparent"></div>
          <iframe 
            :src="mapSrc" :title="t('footer.mapTitle')" 
            width="100%" 
            height="100%" 
            style="border:0;" 
            allowfullscreen="" 
            loading="lazy" 
            referrerpolicy="no-referrer-when-downgrade"
            class="absolute inset-0 h-full w-full grayscale-[10%] transition-all duration-500 group-hover:grayscale-0"
          ></iframe>
        </div>

      </div>
    </div>

    <!-- Thanh Bản Quyền (Disclaimer) -->
    <div class="border-t border-terra-gold/20 bg-white">
      <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs leading-relaxed text-terra-mid sm:px-6 md:flex-row lg:px-8">
        <div class="flex flex-col items-center gap-2 md:items-start">
          <p class="max-w-3xl text-center md:text-left">
            {{ companyText('name') }} · {{ t('footer.taxCode') }} {{ company.taxCode }}
          </p>
          <nav :aria-label="t('footer.legalNav')" class="flex flex-wrap justify-center gap-x-5 gap-y-1 text-[13px] md:justify-start">
            <router-link :to="lp('/chinh-sach-bao-mat')" class="transition-colors hover:text-terra-red">{{ t('footer.privacy') }}</router-link>
            <router-link :to="lp('/dieu-khoan-su-dung')" class="transition-colors hover:text-terra-red">{{ t('footer.terms') }}</router-link>
            <router-link :to="lp('/chinh-sach-cookie')" class="transition-colors hover:text-terra-red">{{ t('footer.cookie') }}</router-link>
            <button type="button" class="transition-colors hover:text-terra-red" @click="openCookieSettings">{{ t('footer.cookieSettings') }}</button>
          </nav>
        </div>
        <p class="shrink-0 font-bold tracking-wide text-terra-ink">
          &copy; {{ year }} Terra Viet Land. {{ t('footer.rights') }}
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import logo from '../assets/LOGO.png'
import { company, companyText } from '@/data/company'
import { localeInfo, lp, t } from '@/i18n'
import { openCookieSettings } from '@/utils/consent'

const year = new Date().getFullYear()
// Bản đồ Google hiển thị theo ngôn ngữ đang chọn (hl=en / zh-CN / vi)
const mapSrc = computed(() => `https://maps.google.com/maps?q=Terra%20Viet%20Land,%20225%20L%C3%AA%20%C4%90%E1%BB%A9c%20Th%E1%BB%8D,%20Quy%20Nh%C6%A1n,%20Gia%20Lai&t=&z=16&ie=UTF8&iwloc=&output=embed&hl=${localeInfo.value.code === 'zh' ? 'zh-CN' : localeInfo.value.code}`)
// Tên dự án là tên riêng; chữ "Quy Nhơn" được dịch theo ngôn ngữ
const footerProjects = [
  { to: '/cyra-estero', label: 'Cyra Estero ★' },
  { to: '/simona-heights', label: 'Simona Heights' },
  { to: '/qterra', label: "Q'Terra" },
  { to: '/the-sailing', label: 'The Sailing' },
  { to: '/the-ocean-resort', label: 'The Ocean Resort' },
  { to: '/altara-residences', label: 'Altara Residences' }
]
</script>
