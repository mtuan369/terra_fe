/**
 * ĐỒNG Ý COOKIE (Google Consent Mode v2)
 * - Chưa chọn / Từ chối: Google Analytics chỉ gửi tín hiệu ẩn danh không cookie, Meta Pixel KHÔNG tải.
 * - Đồng ý: bật cookie phân tích + quảng cáo.
 * Lưu lựa chọn 12 tháng trong localStorage.
 */
import { ref } from 'vue'

const KEY = 'terra_cookie_consent'
const MAX_AGE = 365 * 86400000

const read = () => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null')
    return v && Date.now() - v.at < MAX_AGE ? v.value : null
  } catch {
    return null
  }
}

/** 'granted' | 'denied' | null (chưa chọn) */
export const consent = ref(read())
export const bannerOpen = ref(consent.value === null)
const listeners = []
export const onConsentGranted = (fn) => listeners.push(fn)

const gtag = (...args) => {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(args)
}

/** Gọi TRƯỚC khi nạp GTM / GA4 */
export function applyDefaultConsent() {
  const g = consent.value === 'granted' ? 'granted' : 'denied'
  gtag('consent', 'default', {
    analytics_storage: g,
    ad_storage: g,
    ad_user_data: g,
    ad_personalization: g,
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  })
}

export function setConsent(value) {
  consent.value = value
  bannerOpen.value = false
  try { localStorage.setItem(KEY, JSON.stringify({ value, at: Date.now() })) } catch { /* bỏ qua */ }
  const g = value === 'granted' ? 'granted' : 'denied'
  gtag('consent', 'update', { analytics_storage: g, ad_storage: g, ad_user_data: g, ad_personalization: g })
  if (value === 'granted') listeners.forEach((fn) => fn())
}

export const openCookieSettings = () => { bannerOpen.value = true }
