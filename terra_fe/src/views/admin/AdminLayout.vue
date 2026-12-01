<template>
  <div class="admin-shell flex h-[100dvh] overflow-hidden bg-gray-50 font-sans text-terra-ink">
    <!-- Lớp phủ khi mở menu trên điện thoại -->
    <div v-if="sidebarOpen" class="fixed inset-0 z-40 bg-black/50 lg:hidden" @click="sidebarOpen = false"></div>

    <!-- SIDEBAR -->
    <aside class="admin-aside fixed inset-y-0 left-0 z-50 flex w-72 shrink-0 flex-col bg-terra-ink text-white shadow-2xl transition-transform duration-300 lg:relative lg:translate-x-0" :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full'">
      <div class="flex h-20 items-center justify-between border-b border-white/10 bg-black/20 px-6">
        <router-link to="/admin/dashboard" class="text-left">
          <p class="font-serif text-2xl font-black uppercase tracking-widest text-terra-gold-light">Terra Admin</p>
          <p class="mt-0.5 text-xs tracking-wider text-terra-gray">Hệ thống quản trị website</p>
        </router-link>
        <button type="button" class="p-2 lg:hidden" aria-label="Đóng menu" @click="sidebarOpen = false"><BrandIcon name="close" :size="22" /></button>
      </div>

      <nav class="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        <template v-for="item in menu" :key="item.to">
          <router-link :to="item.to" class="group flex items-center gap-3 rounded-md px-4 py-3 text-sm font-bold tracking-wide transition-colors"
            :class="isActive(item) ? 'bg-terra-red text-white' : 'text-terra-light hover:bg-white/5 hover:text-white'">
            <BrandIcon :name="item.icon" :size="19" class="shrink-0 opacity-80" />
            <span class="flex-1">{{ item.label }}</span>
            <span v-if="item.badge && newLeads" class="rounded-full bg-terra-gold-light px-2 py-0.5 text-[11px] font-black text-terra-ink">{{ newLeads }}</span>
          </router-link>
          <div v-if="item.children && isActive(item)" class="mb-1 ml-11 space-y-0.5 border-l border-white/10 pl-3">
            <router-link v-for="c in item.children" :key="c.to" :to="c.to" class="block rounded px-2 py-1.5 text-xs font-semibold" :class="route.path === c.to ? 'text-terra-gold-light' : 'text-terra-gray hover:text-white'">{{ c.label }}</router-link>
          </div>
        </template>
      </nav>

      <div class="space-y-2 border-t border-white/10 bg-black/20 p-4">
        <a href="/" target="_blank" rel="noopener" class="flex items-center justify-center gap-2 rounded border border-white/20 py-2 text-xs font-bold uppercase tracking-widest text-terra-light hover:bg-white/10"><BrandIcon name="eye" :size="15" /> Xem website</a>
        <button type="button" class="flex w-full items-center justify-center gap-2 rounded border border-terra-red py-2 text-xs font-bold uppercase tracking-widest text-terra-red-blush transition-colors hover:bg-terra-red hover:text-white" @click="logout"><BrandIcon name="logout" :size="15" /> Đăng xuất</button>
      </div>
    </aside>

    <!-- NỘI DUNG -->
    <div class="flex min-w-0 flex-1 flex-col">
      <header class="admin-header z-10 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 shadow-sm md:h-20 md:px-8">
        <div class="flex min-w-0 items-center gap-3">
          <button type="button" class="rounded-md bg-gray-100 p-2 lg:hidden" aria-label="Mở menu" @click="sidebarOpen = true"><BrandIcon name="menu" :size="22" /></button>
          <div class="min-w-0">
            <h1 class="truncate font-serif text-lg font-black md:text-2xl">{{ route.meta.title || 'Quản trị' }}</h1>
            <p v-if="route.meta.subtitle" class="hidden truncate text-sm text-terra-mid md:block">{{ route.meta.subtitle }}</p>
          </div>
        </div>
        <div class="flex shrink-0 items-center gap-2">
          <span class="hidden text-xs font-bold text-terra-dark sm:inline">Thông báo:</span>
          <span class="flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold" :class="sseConnected ? 'border-green-200 bg-green-50 text-green-700' : 'border-gray-200 bg-gray-100 text-gray-500'" :title="sseConnected ? 'Đang nhận thông báo khách mới theo thời gian thực' : 'Đang kết nối lại...'">
            <span class="h-2 w-2 rounded-full" :class="sseConnected ? 'animate-pulse bg-green-500' : 'bg-gray-400'"></span>
            {{ sseConnected ? 'Trực tuyến' : 'Đang kết nối' }}
          </span>
        </div>
      </header>

      <main class="flex-1 overflow-y-auto p-4 md:p-8">
        <router-view v-slot="{ Component }">
          <component :is="Component" @leads-changed="refreshLeadCount" />
        </router-view>
      </main>
    </div>

    <!-- Thông báo nổi -->
    <div class="pointer-events-none fixed right-4 top-4 z-[130] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2">
      <TransitionGroup name="toast">
        <div v-for="t in toasts" :key="t.id" class="pointer-events-auto flex items-start gap-3 rounded-lg border-l-4 px-4 py-3 text-sm font-semibold shadow-xl"
          :class="t.type === 'error' ? 'border-red-600 bg-red-50 text-red-800' : t.type === 'info' ? 'border-terra-gold bg-white text-terra-ink' : 'border-green-600 bg-green-50 text-green-800'">
          <span class="flex-1 leading-relaxed">{{ t.message }}</span>
          <button type="button" class="opacity-60 hover:opacity-100" aria-label="Đóng" @click="removeToast(t.id)"><BrandIcon name="close" :size="16" /></button>
        </div>
      </TransitionGroup>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BrandIcon from '@/components/BrandIcon.vue'
import adminApi, { clearAdminToken, getAdminToken } from '@/utils/adminApi'
import { API_BASE } from '@/utils/assets'
import { useToast } from '@/composables/useToast'

const route = useRoute()
const router = useRouter()
const toast = useToast()
const { toasts, remove: removeToast } = toast
const sidebarOpen = ref(false)
const sseConnected = ref(false)
const newLeads = ref(0)

// Sidebar theo file "Bố cục và hệ thống WEB Terra"
const menu = [
  { to: '/admin/dashboard', label: 'Tổng quan', icon: 'dashboard' },
  { to: '/admin/leads', label: 'Khách hàng', icon: 'users', badge: true },
  { to: '/admin/projects', label: 'Dự án', icon: 'building' },
  { to: '/admin/media', label: 'Kho ảnh', icon: 'image' },
  { to: '/admin/products', label: 'Bảng giá sản phẩm', icon: 'tag' },
  {
    to: '/admin/news', label: 'Tin tức & Blog', icon: 'news', match: ['/admin/news', '/admin/categories'],
    children: [
      { to: '/admin/news', label: 'Tất cả bài viết' },
      { to: '/admin/news/new', label: 'Viết bài mới' },
      { to: '/admin/categories', label: 'Danh mục mẹ / con' }
    ]
  },
  { to: '/admin/seo', label: 'Quản lý SEO', icon: 'search' },
  { to: '/admin/reports', label: 'Thống kê & Báo cáo', icon: 'chart' },
  { to: '/admin/trash', label: 'Thùng rác', icon: 'trash' },
  { to: '/admin/settings', label: 'Cài đặt hệ thống', icon: 'settings' }
]

const isActive = (item) => (item.match || [item.to]).some((p) => route.path === p || route.path.startsWith(p + '/'))

watch(() => route.fullPath, () => { sidebarOpen.value = false })

const refreshLeadCount = async () => {
  try {
    const res = await adminApi.get('/admin/leads')
    newLeads.value = (res.data?.data || []).filter((l) => !l.status || l.status === 'NEW').length
  } catch { /* bỏ qua */ }
}

// ---------- THÔNG BÁO KHÁCH MỚI (SSE) ----------
let abort = null
let retry = null
let retryDelay = 3000

const handleBlock = (block) => {
  let name = 'message'
  const data = []
  block.split('\n').forEach((line) => {
    if (line.startsWith('event:')) name = line.slice(6).trim()
    else if (line.startsWith('data:')) data.push(line.slice(5).trim())
  })
  if (name === 'new-lead') {
    toast.info('🔔 ' + data.join(' '), 15000)
    refreshLeadCount()
    window.dispatchEvent(new CustomEvent('terra:new-lead'))
  }
}

const connect = async () => {
  const token = getAdminToken()
  if (!token) return
  abort = new AbortController()
  try {
    const res = await fetch(`${API_BASE}/admin/notifications/subscribe`, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'text/event-stream' },
      signal: abort.signal
    })
    if (res.status === 401 || res.status === 403) {
      clearAdminToken()
      window.location.assign('/admin?expired=1')
      return
    }
    if (!res.ok || !res.body) throw new Error('SSE ' + res.status)
    sseConnected.value = true
    retryDelay = 3000
    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''
    for (;;) {
      const { value, done } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      const parts = buffer.split('\n\n')
      buffer = parts.pop()
      parts.forEach(handleBlock)
    }
  } catch (e) {
    if (e.name === 'AbortError') return
  }
  sseConnected.value = false
  clearTimeout(retry)
  retry = setTimeout(connect, retryDelay)
  retryDelay = Math.min(retryDelay * 2, 60000) // thử lại giãn dần, tránh spam lỗi
}

const logout = () => {
  clearTimeout(retry)
  abort?.abort()
  clearAdminToken()
  router.push('/admin')
}

onMounted(() => {
  connect()
  refreshLeadCount()
})
onBeforeUnmount(() => {
  clearTimeout(retry)
  abort?.abort()
})
</script>

<style scoped>
.toast-enter-active, .toast-leave-active { transition: all 0.3s ease; }
.toast-enter-from { opacity: 0; transform: translateX(40px); }
.toast-leave-to { opacity: 0; transform: translateY(-10px); }
</style>

<style>
@media print {
  .admin-aside, .admin-header { display: none !important; }
  .admin-shell, .admin-shell main { height: auto !important; overflow: visible !important; display: block !important; }
}
</style>
