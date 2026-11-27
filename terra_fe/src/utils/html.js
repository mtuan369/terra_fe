import { t } from '@/i18n'
import { cleanTableHtml } from './table'

// Làm sạch HTML bài viết trước khi hiển thị (chặn script và thuộc tính nguy hiểm nếu tài khoản admin bị lộ)
const BLOCKED_TAGS = ['script', 'object', 'embed', 'link', 'meta', 'style', 'form', 'base', 'input', 'button', 'textarea', 'select']
// Chỉ cho phép nhúng video từ các nguồn tin cậy (nút "video" trong trình soạn thảo)
const SAFE_IFRAME = /^https:\/\/(www\.)?(youtube\.com\/embed\/|youtube-nocookie\.com\/embed\/|player\.vimeo\.com\/video\/|www\.facebook\.com\/plugins\/video|www\.tiktok\.com\/embed)/

export const sanitizeHtml = (html) => {
  if (!html) return ''
  const doc = new DOMParser().parseFromString(html, 'text/html')
  BLOCKED_TAGS.forEach((t) => doc.querySelectorAll(t).forEach((el) => el.remove()))
  doc.querySelectorAll('iframe').forEach((el) => {
    if (!SAFE_IFRAME.test(el.getAttribute('src') || '')) el.remove()
    else {
      el.setAttribute('loading', 'lazy')
      el.setAttribute('allowfullscreen', '')
    }
  })
  doc.querySelectorAll('*').forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase()
      const value = attr.value.trim().toLowerCase()
      if (name.startsWith('on') || name === 'srcdoc') el.removeAttribute(attr.name)
      else if ((name === 'href' || name === 'src' || name === 'xlink:href' || name === 'action') && (value.startsWith('javascript:') || value.startsWith('data:text/html') || value.startsWith('vbscript:'))) {
        el.removeAttribute(attr.name)
      }
    }
  })
  // Ảnh trong bài: tải chậm, có alt
  doc.querySelectorAll('img').forEach((img) => {
    img.setAttribute('loading', 'lazy')
    if (!img.hasAttribute('alt')) img.setAttribute('alt', '')
  })
  // Bảng: bọc khung cuộn ngang (điện thoại không bị bóp cột), bỏ style/width dán từ Word/web
  // (bài cũ đăng trước bản này cũng được làm gọn + tự có hàng tiêu đề)
  Array.from(doc.querySelectorAll('table')).forEach((orig) => {
    if (!orig.isConnected || orig.parentElement?.closest('table')) return // bảng lồng trong bảng: bỏ qua
    const holder = doc.createElement('div')
    holder.innerHTML = cleanTableHtml(orig) || orig.outerHTML
    const table = holder.firstElementChild
    orig.replaceWith(table)
    const embed = table.parentElement?.classList.contains('ql-table-embed') ? table.parentElement : null
    let wrap = embed
    if (embed) {
      embed.removeAttribute('contenteditable')
      embed.className = 'table-wrap'
    } else {
      wrap = doc.createElement('div')
      wrap.className = 'table-wrap'
      table.replaceWith(wrap)
      wrap.appendChild(table)
    }
    wrap.setAttribute('role', 'region')
    wrap.setAttribute('tabindex', '0')
    wrap.setAttribute('aria-label', t('news.table'))
    // Bảng nhiều cột: nhắc khách trên điện thoại vuốt ngang
    const cols = Math.max(0, ...Array.from(table.rows).map((r) => r.cells.length))
    if (cols >= 3) {
      const hint = doc.createElement('p')
      hint.className = 'table-hint'
      hint.textContent = t('news.swipeTable')
      wrap.before(hint)
    }
  })

  // Liên kết ra ngoài mở tab mới, an toàn
  doc.querySelectorAll('a[href^="http"]').forEach((a) => {
    if (!a.getAttribute('href').includes(window.location.host)) {
      a.setAttribute('target', '_blank')
      a.setAttribute('rel', 'noopener')
    }
  })
  return doc.body.innerHTML
}
