<template>
  <div class="flex min-h-screen flex-col bg-terra-paper font-sans text-terra-ink antialiased">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-terra-red focus:px-4 focus:py-2 focus:text-white">{{ t('common.skipToContent') }}</a>
    <Navbar v-if="!isAdmin" />
    
    <main id="main" :class="isAdmin ? 'flex-grow' : 'flex-grow pt-[89px] md:pt-[113px]'">
      <!-- Xóa bỏ hoàn toàn thẻ <transition> để triệt tiêu xung đột với AOS -->
      <router-view :key="route.path" />
    </main>
    
    <Footer v-if="!isAdmin" class="pb-16 md:pb-0" />
    <FloatingContact v-if="!isAdmin" />
    <LeadModal v-if="!isAdmin" />
    <CookieConsent v-if="!isAdmin" />
    <HalfwayCta v-if="!isAdmin" />
  </div>
</template>

<script setup>
import { computed, onMounted, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import AOS from 'aos'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import FloatingContact from './components/FloatingContact.vue'
import LeadModal from './components/LeadModal.vue'
import CookieConsent from './components/CookieConsent.vue'
import HalfwayCta from './components/HalfwayCta.vue'
import { t } from './i18n'

const route = useRoute()
// Trang quản trị không hiển thị menu, chân trang, nút gọi nhanh của website
const isAdmin = computed(() => route.path.startsWith('/admin'))

// Khởi tạo AOS 1 lần duy nhất
onMounted(() => {
  AOS.init({
    duration: 1200,         
    once: true,             
    easing: 'ease-out-cubic',
    offset: 50,             
  })
})

// Bắt buộc AOS quét lại toàn bộ tọa độ khi URL thay đổi
watch(
  () => route.path,
  async () => {
    await nextTick()
    setTimeout(() => {
      AOS.refresh()
    }, 300) // Trễ 300ms đảm bảo ảnh và API đã đẩy dữ liệu ra DOM
  }
)
</script>

<style>
/* Đã dọn dẹp các class CSS dư thừa của hiệu ứng Fade cũ */
</style>
