import { applyDefaultConsent, consent, onConsentGranted } from './consent'
// Thu thập nguồn quảng cáo (UTM, gclid, fbclid...) và bắn sự kiện cho GTM / Meta Pixel / GA4

const KEY = 'terra_attribution'
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid', 'ttclid']

const safeGet = () => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || '{}')
  } catch {
    return {}
  }
}

/** Gọi 1 lần khi mở site và mỗi lần đổi route. Chỉ ghi đè khi URL có tham số quảng cáo mới. */
export function captureAttribution() {
  const search = new URLSearchParams(window.location.search)
  const found = {}
  PARAMS.forEach((p) => {
    const v = search.get(p)
    if (v) found[p] = v.slice(0, 120)
  })
  const current = safeGet()
  if (Object.keys(found).length) {
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ ...found, landing: window.location.pathname }))
    } catch {
      /* trình duyệt chặn storage: bỏ qua */
    }
  } else if (!current.referrer && document.referrer && !document.referrer.includes(window.location.host)) {
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ ...current, referrer: document.referrer.slice(0, 160) }))
    } catch {
      /* bỏ qua */
    }
  }
}

export const getAttribution = () => safeGet()

/** Chuỗi ngắn gọn để lưu vào cột notes của CampaignLeads, giúp sale biết khách đến từ chiến dịch nào */
export function attributionNote() {
  const a = safeGet()
  const parts = Object.entries(a)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${v}`)
  return parts.length ? parts.join('; ') : ''
}

export function trackEvent(name, params = {}) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: name, ...params })
  
  // Bắn sự kiện cho Meta Pixel
  if (typeof window.fbq === 'function') {
    // Sự kiện chuẩn của Meta: Lead
    if (name === 'generate_lead') window.fbq('track', 'Lead', params)
    else window.fbq('trackCustom', name, params)
  }
  
  // Bắn sự kiện cho GA4
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params)
  }
}

let trackersLoaded = false

/**
 * Nạp GTM / GA4 / Meta Pixel. Ưu tiên mã nhập trong "Cài đặt hệ thống" của trang quản trị,
 * nếu trống thì dùng mã trong .env. Không nạp ở trang quản trị.
 */
export function loadTrackers(ids = {}) {
  if (trackersLoaded || window.location.pathname.startsWith('/admin')) return
  trackersLoaded = true
  const gtm = ids.gtmId || import.meta.env.VITE_GTM_ID
  const pixel = ids.metaPixelId || import.meta.env.VITE_META_PIXEL_ID
  const ga4 = ids.ga4Id || import.meta.env.VITE_GA4_ID

  // 0. Trạng thái đồng ý cookie (Consent Mode v2) phải đặt TRƯỚC khi nạp GTM / GA4
  applyDefaultConsent()

  // 1. Nạp Google Tag Manager
  if (gtm) {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtm)}`
    document.head.appendChild(s)
  }

  // 2. Nạp Google Analytics 4 (GA4) TRỰC TIẾP
  if (ga4) {
    const s1 = document.createElement('script')
    s1.async = true
    s1.src = `https://www.googletagmanager.com/gtag/js?id=${ga4}`
    document.head.appendChild(s1)

    window.dataLayer = window.dataLayer || []
    window.gtag = function() { window.dataLayer.push(arguments) }
    window.gtag('js', new Date())
    window.gtag('config', ga4)
  }

  // 3. Nạp Meta Pixel — CHỈ khi khách đã đồng ý cookie quảng cáo
  if (pixel) {
    if (consent.value === 'granted') loadPixel(pixel)
    else onConsentGranted(() => loadPixel(pixel))
  }
}

let pixelLoaded = false
function loadPixel(pixel) {
  if (pixelLoaded) return
  pixelLoaded = true
  {
    /* eslint-disable */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments)
      }
      if (!f._fbq) f._fbq = n
      n.push = n
      n.loaded = !0
      n.version = '2.0'
      n.queue = []
      t = b.createElement(e)
      t.async = !0
      t.src = v
      s = b.getElementsByTagName(e)[0]
      s.parentNode.insertBefore(t, s)
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js')
    /* eslint-enable */
    window.fbq('init', pixel)
    window.fbq('track', 'PageView')
  }
}
