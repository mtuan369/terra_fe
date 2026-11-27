/**
 * ĐA NGÔN NGỮ (Tiếng Việt / English / Русский) – tự viết, không cần cài thêm thư viện.
 *
 * - Đường dẫn: tiếng Việt ở gốc (/du-an), tiếng Anh /en/projects, tiếng Nga /ru/projects
 *   -> Google lập chỉ mục riêng từng ngôn ngữ (có thẻ hreflang).
 * - t('nav.home')           : lấy chữ theo ngôn ngữ đang chọn
 * - lp('/du-an')            : đổi đường dẫn tiếng Việt sang đường dẫn của ngôn ngữ hiện tại
 * - tx(obj, 'title')        : lấy trường đã dịch do admin nhập (titleEn / titleRu), không có thì ''
 * - pick({ vi, en, ru })    : chọn bản dữ liệu theo ngôn ngữ
 */
import { computed, ref } from 'vue'
import vi from './messages/vi'
import en from './messages/en'
import ru from './messages/ru'

export const LOCALES = [
  { code: 'vi', label: 'VI', name: 'Tiếng Việt', htmlLang: 'vi', og: 'vi_VN', dateLocale: 'vi-VN' },
  { code: 'en', label: 'EN', name: 'English', htmlLang: 'en', og: 'en_US', dateLocale: 'en-GB' },
  { code: 'ru', label: 'RU', name: 'Русский', htmlLang: 'ru', og: 'ru_RU', dateLocale: 'ru-RU' }
]
export const DEFAULT_LOCALE = 'vi'
const messages = { vi, en, ru }

export const locale = ref(DEFAULT_LOCALE)
export const localeInfo = computed(() => LOCALES.find((l) => l.code === locale.value) || LOCALES[0])

export function setLocale(code) {
  const c = messages[code] ? code : DEFAULT_LOCALE
  locale.value = c
  if (typeof document !== 'undefined') document.documentElement.setAttribute('lang', localeInfo.value.htmlLang)
  try { localStorage.setItem('terra_lang', c) } catch { /* bỏ qua */ }
}

const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj)

/** Lấy chữ theo khóa; {name} trong chuỗi được thay bằng params.name. Thiếu bản dịch -> dùng tiếng Việt */
export function t(key, params) {
  let s = get(messages[locale.value], key)
  if (s === undefined) s = get(messages.vi, key)
  if (s === undefined) return key
  if (typeof s !== 'string' || !params) return s
  return s.replace(/\{(\w+)\}/g, (_, k) => (params[k] ?? ''))
}

/** Trường do admin nhập theo ngôn ngữ: tx(post,'title') -> post.title (vi) | post.titleEn | post.titleRu */
export function tx(obj, field) {
  if (!obj) return ''
  if (locale.value === 'vi') return obj[field] ?? ''
  const suffix = locale.value === 'en' ? 'En' : 'Ru'
  return obj[field + suffix] ?? ''
}

/** Bài / mục đã có bản dịch cho ngôn ngữ hiện tại chưa (luôn đúng với tiếng Việt) */
export function hasTx(obj, fields = ['title']) {
  if (locale.value === 'vi') return true
  return fields.every((f) => String(tx(obj, f) || '').replace(/<[^>]+>/g, '').trim().length > 0)
}

/** Chọn dữ liệu theo ngôn ngữ từ object { vi, en, ru } */
export const pick = (o) => (o ? o[locale.value] ?? o.vi : o)

// ---------------- ĐƯỜNG DẪN ----------------
// Đoạn đầu đường dẫn tiếng Việt -> tiếng Anh/Nga (dự án giữ nguyên tên riêng)
const SEGMENTS = {
  'du-an': { en: 'projects', ru: 'projects' },
  'tin-tuc': { en: 'news', ru: 'news' },
  'lien-he': { en: 'contact', ru: 'contact' },
  've-chung-toi': { en: 'about', ru: 'about' }
}
const REVERSE = Object.fromEntries(
  Object.entries(SEGMENTS).flatMap(([vi, m]) => [[`en:${m.en}`, vi], [`ru:${m.ru}`, vi]])
)

/** /en/projects?x=1 -> { lang: 'en', base: '/du-an?x=1' } (base = đường dẫn tiếng Việt) */
export function splitPath(fullPath) {
  const [pathPart, rest = ''] = fullPath.split(/(?=[?#])/)
  const m = pathPart.match(/^\/(en|ru)(?=\/|$)(.*)$/)
  if (!m) return { lang: 'vi', base: pathPart + rest }
  const lang = m[1]
  const tail = m[2] || '/'
  const segs = tail.split('/')
  if (segs[1] && REVERSE[`${lang}:${segs[1]}`]) segs[1] = REVERSE[`${lang}:${segs[1]}`]
  return { lang, base: (segs.join('/') || '/') + rest }
}

/** Đổi đường dẫn tiếng Việt sang ngôn ngữ lang (mặc định: ngôn ngữ hiện tại) */
export function localizePath(viPath, lang = locale.value) {
  if (!viPath || typeof viPath !== 'string' || !viPath.startsWith('/') || viPath.startsWith('/admin') || viPath.startsWith('/api')) return viPath
  if (lang === 'vi') return viPath
  const [pathPart, rest = ''] = viPath.split(/(?=[?#])/)
  const segs = pathPart.split('/')
  if (segs[1] && SEGMENTS[segs[1]]) segs[1] = SEGMENTS[segs[1]][lang]
  const p = segs.join('/')
  return `/${lang}${p === '/' ? '' : p}` + rest || `/${lang}`
}
export const lp = (viPath) => localizePath(viPath)

/** Đường dẫn của trang hiện tại ở ngôn ngữ khác (dùng cho nút đổi ngôn ngữ + hreflang) */
export const switchPath = (currentFullPath, lang) => localizePath(splitPath(currentFullPath).base, lang)

// ---------------- DỮ LIỆU TĨNH (trang dự án, giới thiệu...) ----------------
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v)
/** Ghép bản dịch lên bản gốc: object ghép theo khóa, mảng ghép theo vị trí (giữ ảnh/đường dẫn của bản gốc) */
export function deepMerge(base, over) {
  if (over === undefined) return base
  if (Array.isArray(base) && Array.isArray(over)) {
    const out = base.map((b, i) => (i < over.length ? deepMerge(b, over[i]) : b))
    for (let i = base.length; i < over.length; i++) out.push(over[i])
    return out
  }
  if (isObj(base) && isObj(over)) {
    const out = { ...base }
    for (const k of Object.keys(over)) out[k] = deepMerge(base[k], over[k])
    return out
  }
  return over
}
/**
 * localize(simona, simonaI18n) -> dữ liệu dự án theo ngôn ngữ hiện tại.
 * Bản dịch chỉ cần chứa phần chữ; ảnh, mã dự án... lấy từ bản tiếng Việt.
 */
export const localize = (base, i18nMap, lang = locale.value) => (lang === 'vi' || !i18nMap?.[lang] ? base : deepMerge(base, i18nMap[lang]))

/** Định dạng ngày theo ngôn ngữ */
export const fmtDate = (s) =>
  s ? new Date(s).toLocaleDateString(localeInfo.value.dateLocale, { day: '2-digit', month: '2-digit', year: 'numeric' }) : ''

export function useI18n() {
  return { t, tx, hasTx, lp, pick, localize, locale, localeInfo, setLocale, fmtDate, LOCALES }
}

/** Plugin: dùng được $t, $lp, $tx trong mọi template */
export default {
  install(app) {
    app.config.globalProperties.$t = t
    app.config.globalProperties.$lp = lp
    app.config.globalProperties.$tx = tx
  }
}
