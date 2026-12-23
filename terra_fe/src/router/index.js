import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { captureAttribution, trackEvent } from '@/utils/tracking'
import { LOCALES, localizePath, setLocale, switchPath } from '@/i18n'
import { clearAdminToken, isTokenValid } from '@/utils/adminApi'

const AdminLogin = () => import('../views/AdminLogin.vue')
const AdminLayout = () => import('../views/admin/AdminLayout.vue')

const admin = (path, name, component, title, subtitle = '') => ({ path, name, component, meta: { title, subtitle } })

// Trang công khai (đường dẫn tiếng Việt). Mỗi trang được tạo thêm bản /en/... và /zh/... tự động.
const publicRoutes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/du-an', name: 'project-list', component: () => import('../views/ProjectListView.vue') },
  { path: '/lien-he', name: 'contact', component: () => import('../views/ContactView.vue') },
  { path: '/simona-heights', name: 'simona', component: () => import('../views/SimonaHeights.vue') },
  { path: '/qterra', name: 'qterra', component: () => import('../views/QTerra.vue') },
  { path: '/the-sailing', name: 'the-sailing', component: () => import('../views/TheSailing.vue') },
  { path: '/the-ocean-resort', name: 'ocean-resort', component: () => import('../views/OceanResort.vue') },
  { path: '/altara-residences', name: 'altara', component: () => import('../views/AltaraResidences.vue') },
  { path: '/cyra-estero', name: 'cyra-estero', component: () => import('../views/CyraEstero.vue') },
  { path: '/tin-tuc', name: 'news-list', component: () => import('../views/NewsView.vue') },
  { path: '/tin-tuc/:slug', name: 'news-detail', component: () => import('../views/NewsDetail.vue') },
  // Trang pháp lý ở chân trang
  { path: '/chinh-sach-bao-mat', name: 'privacy', component: () => import('../views/LegalView.vue') },
  { path: '/dieu-khoan-su-dung', name: 'terms', component: () => import('../views/LegalView.vue') },
  { path: '/chinh-sach-cookie', name: 'cookies', component: () => import('../views/LegalView.vue') }
]

const localizedRoutes = LOCALES.flatMap(({ code }) =>
  publicRoutes.map((r) => ({
    ...r,
    path: localizePath(r.path, code),
    name: code === 'vi' ? r.name : `${r.name}-${code}`,
    meta: { ...(r.meta || {}), lang: code }
  }))
)

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...localizedRoutes,

    // --- QUẢN TRỊ ---
    { path: '/admin', name: 'admin-login', component: AdminLogin },
    {
      path: '/admin',
      component: AdminLayout,
      meta: { requiresAuth: true },
      children: [
        admin('dashboard', 'admin-dashboard', () => import('../views/admin/DashboardHome.vue'), 'Tổng quan', 'Khách hàng, nội dung và hiệu quả website'),
        admin('leads', 'admin-leads', () => import('../views/admin/LeadsView.vue'), 'Quản lý khách hàng', 'Khách đăng ký từ form, nguồn quảng cáo và trạng thái chăm sóc'),
        admin('projects', 'admin-projects', () => import('../views/admin/ProjectsView.vue'), 'Quản lý dự án', 'Thông tin, bài tổng quan, bảng giá, hình ảnh và SEO từng dự án'),
        admin('projects/:code', 'admin-project-edit', () => import('../views/admin/ProjectEdit.vue'), 'Chi tiết dự án'),
        admin('media', 'admin-media', () => import('../views/admin/MediaView.vue'), 'Kho ảnh', 'Ảnh, video, tài liệu theo từng dự án'),
        admin('products', 'admin-products', () => import('../views/admin/ProductsView.vue'), 'Bảng giá sản phẩm', 'Cập nhật giá, diện tích, hình ảnh từng loại sản phẩm'),
        admin('news', 'admin-news', () => import('../views/admin/NewsList.vue'), 'Tin tức & Blog', 'Quản lý bài viết, trạng thái và điểm SEO'),
        admin('news/new', 'admin-news-new', () => import('../views/admin/NewsEditor.vue'), 'Viết bài mới'),
        admin('news/:id(\\d+)', 'admin-news-edit', () => import('../views/admin/NewsEditor.vue'), 'Sửa bài viết'),
        admin('categories', 'admin-categories', () => import('../views/admin/CategoriesView.vue'), 'Danh mục tin tức', 'Mục mẹ và mục con'),
        admin('seo', 'admin-seo', () => import('../views/admin/SeoView.vue'), 'Quản lý SEO', 'Chấm điểm từng trang và đề xuất cải thiện'),
        admin('reports', 'admin-reports', () => import('../views/admin/ReportsView.vue'), 'Thống kê & Báo cáo', 'Chuyển đổi khách hàng và chỉ số Google'),
        admin('trash', 'admin-trash', () => import('../views/admin/TrashView.vue'), 'Thùng rác', 'Khôi phục bài viết, sản phẩm, khách hàng, ảnh đã xóa (lưu 30 ngày)'),
        admin('settings', 'admin-settings', () => import('../views/admin/SettingsView.vue'), 'Cài đặt hệ thống', 'Liên hệ, mã đo lường, email nhận thông báo')
      ]
    },

    { path: '/en/:pathMatch(.*)*', name: 'not-found-en', component: () => import('../views/NotFound.vue'), meta: { lang: 'en' } },
    // Trang "Về chúng tôi" đã gỡ (12/2026): link cũ đưa về trang chủ đúng ngôn ngữ
    { path: '/ve-chung-toi', redirect: '/' },
    { path: '/en/about', redirect: '/en' },
    { path: '/zh/about', redirect: '/zh' },
    // Trang tiếng Nga đã bỏ (11/2026): đưa link cũ /ru/... sang bản tiếng Trung
    { path: '/ru/:pathMatch(.*)*', redirect: (to) => '/zh/' + [].concat(to.params.pathMatch || []).join('/') },
    { path: '/zh/:pathMatch(.*)*', name: 'not-found-zh', component: () => import('../views/NotFound.vue'), meta: { lang: 'zh' } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFound.vue'), meta: { lang: 'vi' } }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: window.innerWidth >= 768 ? 175 : 150, behavior: 'smooth' }
    return { top: 0 }
  }
})

// Link dự án dài/sai đã từng gửi Google & chia sẻ (VD "/Cyra-estero-Quy-Nhon", "/The-Ocean-Resort- Quy- Nhon")
// -> chuyển về đúng trang. Máy chủ nginx cũng chuyển 301 (xem deploy/nginx-terravietland.conf).
const PROJECT_ALIASES = {
  '/q-terra-quy-nhon': '/qterra', '/qterra-quy-nhon': '/qterra', '/q-terra': '/qterra',
  '/the-sailing-quy-nhon': '/the-sailing',
  '/the-ocean-resort-quy-nhon': '/the-ocean-resort', '/the-ocean-villas-quy-nhon': '/the-ocean-resort',
  '/altara-residences-quy-nhon': '/altara-residences', '/altara-quy-nhon': '/altara-residences',
  '/cyra-estero-quy-nhon': '/cyra-estero',
  '/simona-heights-quy-nhon': '/simona-heights'
}
const aliasRedirect = (to) => {
  let p = ''
  try { p = decodeURIComponent(to.path) } catch { p = to.path }
  p = p.toLowerCase().replace(/\s+/g, '').replace(/\/+$/, '')
  const m = p.match(/^\/(en|zh)(\/.*)$/)
  const prefix = m ? `/${m[1]}` : ''
  const target = PROJECT_ALIASES[m ? m[2] : p]
  return target ? { path: prefix + target, query: to.query, hash: to.hash, replace: true } : null
}

router.beforeEach((to) => {
  const alias = aliasRedirect(to)
  if (alias) return alias
  // Ngôn ngữ theo đường dẫn: /en/... = English, /zh/... = 中文, còn lại = Tiếng Việt (trang quản trị luôn tiếng Việt)
  setLocale(to.meta.lang || 'vi')
  const isAuthenticated = isTokenValid()
  if (!isAuthenticated && localStorage.getItem('admin_token')) clearAdminToken()
  if (to.matched.some((r) => r.meta.requiresAuth) && !isAuthenticated) return '/admin'
  if (to.name === 'admin-login' && isAuthenticated) return '/admin/dashboard'
  return true
})

// Thẻ hreflang: báo Google trang này có 3 phiên bản ngôn ngữ
const setAlternates = (to) => {
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove())
  if (to.path.startsWith('/admin') || String(to.name || '').startsWith('not-found')) return
  const origin = window.location.origin
  const add = (lang, href) => {
    const el = document.createElement('link')
    el.rel = 'alternate'
    el.hreflang = lang
    el.href = origin + href
    document.head.appendChild(el)
  }
  LOCALES.forEach(({ code }) => add(code, switchPath(to.path, code)))
  add('x-default', switchPath(to.path, 'vi'))
}

router.afterEach((to) => {
  document.getElementById('seo-jsonld')?.remove() // dữ liệu cấu trúc của trang trước
  setAlternates(to)
  if (!to.path.startsWith('/admin')) {
    captureAttribution()
    trackEvent('page_view_spa', { page_path: to.fullPath, page_name: String(to.name) })
  }
})

// Sau khi deploy bản mới, file JS cũ có thể không còn -> tải lại trang 1 lần
router.onError((err, to) => {
  if (/Failed to fetch dynamically imported module|Importing a module script failed|Loading chunk/i.test(err?.message || '')) {
    if (!sessionStorage.getItem('terra_reload_once')) {
      sessionStorage.setItem('terra_reload_once', '1')
      window.location.assign(to.fullPath)
    }
  }
})

export default router
