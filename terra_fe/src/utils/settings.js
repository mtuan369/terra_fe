import { API_BASE } from './assets'
import { applySettings } from '@/data/company'

const CACHE_KEY = 'terra_public_settings'

/** Tải cài đặt công khai (hotline, Zalo, mã GA4/GTM...) từ trang quản trị */
export async function loadPublicSettings() {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null')
    if (cached) {
      applySettings(cached)
      return cached
    }
  } catch { /* bỏ qua */ }

  try {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 4000)
    const res = await fetch(`${API_BASE}/public/settings`, { signal: ctrl.signal })
    clearTimeout(timer)
    if (!res.ok) return {}
    const data = (await res.json())?.data || {}
    applySettings(data)
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(data)) } catch { /* bỏ qua */ }
    return data
  } catch {
    return {}
  }
}
