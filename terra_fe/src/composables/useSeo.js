import { watchEffect, unref } from 'vue'
import { company } from '@/data/company'
import { LOCALES, localeInfo } from '@/i18n'

const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!content) {
    if (el && attr === 'property' && key.startsWith('article:')) el.remove()
    return
  }
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

const setLink = (rel, href) => {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

const setJsonLd = (data) => {
  let el = document.getElementById('seo-jsonld')
  if (!data) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = 'seo-jsonld'
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

/** Đổi đường dẫn tương đối thành tuyệt đối (Facebook/Zalo/Google cần URL đầy đủ) */
export const absUrl = (u) => {
  if (!u) return ''
  if (/^https?:\/\//.test(u)) return u
  return window.location.origin + (u.startsWith('/') ? u : '/' + u)
}

/**
 * Đặt title / description / canonical / Open Graph / robots / JSON-LD cho từng trang.
 * Nhận giá trị thường hoặc ref/computed.
 */
export function useSeo({ title, description, image, noindex = false, canonical, type = 'website', publishedTime, modifiedTime, jsonLd, ogTitle, ogDescription }) {
  watchEffect(() => {
    const t = unref(title)
    const d = unref(description)
    const i = unref(image) || company.defaultOgImage
    const n = unref(noindex)
    const c = unref(canonical)
    const url = window.location.origin + window.location.pathname

    if (t) document.title = t
    if (d) setMeta('name', 'description', d)
    setMeta('name', 'robots', n ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')
    setLink('canonical', c ? absUrl(c) : url)

    setMeta('property', 'og:title', unref(ogTitle) || t)
    setMeta('property', 'og:description', unref(ogDescription) || d)
    setMeta('property', 'og:type', unref(type) || 'website')
    setMeta('property', 'og:locale', localeInfo.value.og)
    // Các ngôn ngữ còn lại của trang (Facebook/Zalo hiển thị đúng bản dịch)
    document.head.querySelectorAll('meta[property="og:locale:alternate"]').forEach((el) => el.remove())
    LOCALES.filter((l) => l.code !== localeInfo.value.code).forEach((l) => {
      const el = document.createElement('meta')
      el.setAttribute('property', 'og:locale:alternate')
      el.setAttribute('content', l.og)
      document.head.appendChild(el)
    })
    setMeta('property', 'og:site_name', company.shortName)
    setMeta('property', 'og:url', c ? absUrl(c) : url)
    if (i) setMeta('property', 'og:image', absUrl(i))
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('property', 'article:published_time', unref(publishedTime))
    setMeta('property', 'article:modified_time', unref(modifiedTime))

    const ld = unref(jsonLd)
    if (ld !== undefined) setJsonLd(ld)
  })
}
