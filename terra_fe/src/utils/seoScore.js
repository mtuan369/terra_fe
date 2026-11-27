import { slugify, unaccent } from './slug'

/**
 * Chấm điểm SEO cho bài viết / trang dự án (thang 100) và đưa ra đề xuất cải thiện.
 * So khớp từ khóa KHÔNG phân biệt dấu: "can ho quy nhon" khớp "căn hộ Quy Nhơn".
 *
 * @param {object} p
 *  title, seoTitle, seoDescription, slug, content (HTML), focusKeyword, thumbnailAlt, hasThumbnail
 * @returns {{ score:number, checks:Array, stats:object }}
 */
export function analyzeSeo(p = {}) {
  const html = p.content || ''
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html')
  const root = doc.body
  const text = (root.textContent || '').replace(/\s+/g, ' ').trim()
  const words = text ? text.split(' ').filter(Boolean) : []
  const wordCount = words.length

  const kw = (p.focusKeyword || '').trim()
  const kwN = unaccent(kw).replace(/\s+/g, ' ')
  const textN = unaccent(text)
  const seoTitle = (p.seoTitle || p.title || '').trim()
  const desc = (p.seoDescription || '').trim()

  const countOcc = (hay, needle) => {
    if (!needle) return 0
    let n = 0
    let i = hay.indexOf(needle)
    while (i !== -1) {
      n++
      i = hay.indexOf(needle, i + needle.length)
    }
    return n
  }
  const kwCount = countOcc(textN, kwN)
  const kwWords = kwN ? kwN.split(' ').length : 1
  const density = wordCount ? ((kwCount * kwWords) / wordCount) * 100 : 0

  const headings = Array.from(root.querySelectorAll('h2, h3, h4'))
  const h2 = root.querySelectorAll('h2').length
  const h1InBody = root.querySelectorAll('h1').length
  const imgs = Array.from(root.querySelectorAll('img'))
  const imgsNoAlt = imgs.filter((i) => !(i.getAttribute('alt') || '').trim() || /^ảnh minh họa$/i.test(i.getAttribute('alt').trim()))
  const links = Array.from(root.querySelectorAll('a[href]')).map((a) => a.getAttribute('href'))
  const host = typeof window !== 'undefined' ? window.location.host : ''
  const internal = links.filter((h) => h.startsWith('/') || (host && h.includes(host)) || h.includes('terravietland'))
  const external = links.filter((h) => /^https?:\/\//.test(h) && !internal.includes(h))
  const firstPara = unaccent(Array.from(root.querySelectorAll('p')).map((x) => x.textContent).join(' ').split(' ').slice(0, 120).join(' '))

  const checks = []
  const add = (id, ok, weight, label, tip, level = ok ? 'good' : 'bad') => checks.push({ id, ok, weight, label, tip, level })

  add('kw', !!kw, 10, 'Đã đặt từ khóa chính', 'Nhập 1 cụm từ khóa chính khách hay tìm, VD: "căn hộ biển Quy Nhơn".')
  if (kw) {
    add('kw-title', unaccent(seoTitle).includes(kwN), 10, 'Từ khóa có trong SEO Title', 'Đưa từ khóa chính vào tiêu đề SEO, càng gần đầu càng tốt.')
    add('kw-desc', unaccent(desc).includes(kwN), 6, 'Từ khóa có trong Meta Description', 'Viết mô tả có chứa từ khóa chính để Google in đậm khi hiển thị.')
    add('kw-slug', (p.slug || '').includes(slugify(kw)), 5, 'Từ khóa có trong URL (slug)', `Đổi slug để chứa "${slugify(kw)}".`)
    add('kw-intro', firstPara.includes(kwN), 6, 'Từ khóa xuất hiện ở đoạn mở đầu', 'Nhắc từ khóa trong 100 chữ đầu tiên của bài.')
    add('kw-heading', headings.some((h) => unaccent(h.textContent).includes(kwN)), 5, 'Từ khóa có trong tiêu đề phụ (H2/H3)', 'Đặt từ khóa (hoặc biến thể) vào ít nhất 1 tiêu đề H2/H3.')
    const dOk = density >= 0.5 && density <= 2.5
    add('kw-density', dOk, 6, `Mật độ từ khóa ${density.toFixed(1)}% (nên 0,5–2,5%)`,
      density > 2.5 ? 'Từ khóa lặp lại quá nhiều, Google có thể coi là nhồi nhét. Thay bằng từ đồng nghĩa.' : 'Từ khóa xuất hiện quá ít, nhắc thêm một cách tự nhiên.',
      dOk ? 'good' : density > 0 ? 'warn' : 'bad')
  }

  const tLen = seoTitle.length
  add('title-len', tLen >= 30 && tLen <= 65, 8, `Độ dài SEO Title: ${tLen} ký tự (nên 30–65)`,
    tLen > 65 ? 'Tiêu đề dài sẽ bị Google cắt "...". Rút gọn còn dưới 65 ký tự.' : 'Tiêu đề hơi ngắn, thêm địa danh/lợi ích để hấp dẫn hơn.', tLen ? (tLen >= 30 && tLen <= 65 ? 'good' : 'warn') : 'bad')
  const dLen = desc.length
  add('desc-len', dLen >= 120 && dLen <= 160, 8, `Độ dài Meta Description: ${dLen} ký tự (nên 120–160)`,
    dLen === 0 ? 'Chưa có mô tả. Viết 1–2 câu tóm tắt lợi ích, có lời kêu gọi (VD: "Xem bảng giá...").' : dLen > 160 ? 'Mô tả dài sẽ bị cắt, rút gọn dưới 160 ký tự.' : 'Mô tả hơi ngắn, bổ sung thêm thông tin.',
    dLen === 0 ? 'bad' : dLen >= 120 && dLen <= 160 ? 'good' : 'warn')

  add('length', wordCount >= 600, 8, `Độ dài nội dung: ${wordCount} chữ (nên ≥ 600)`,
    wordCount < 300 ? 'Bài quá ngắn, Google khó xếp hạng. Bổ sung phân tích, số liệu, câu hỏi thường gặp.' : 'Bổ sung thêm nội dung để bài đầy đủ hơn (≥ 600 chữ).',
    wordCount >= 600 ? 'good' : wordCount >= 300 ? 'warn' : 'bad')
  add('h2', h2 >= 2, 6, `Có ${h2} tiêu đề H2 (nên ≥ 2)`, 'Chia bài thành các phần với tiêu đề H2 (nút "Tiêu đề 2" trên thanh công cụ).', h2 >= 2 ? 'good' : h2 === 1 ? 'warn' : 'bad')
  if (h1InBody) add('h1', false, 3, 'Trong nội dung có thẻ H1', 'Tiêu đề bài đã là H1, trong nội dung chỉ dùng H2/H3.', 'warn')
  add('img', imgs.length > 0, 4, `Có ${imgs.length} ảnh trong bài`, 'Chèn ít nhất 1 ảnh minh họa trong nội dung.', imgs.length ? 'good' : 'warn')
  if (imgs.length) add('img-alt', imgsNoAlt.length === 0, 5, imgsNoAlt.length ? `${imgsNoAlt.length} ảnh chưa có ALT mô tả` : 'Mọi ảnh đều có ALT', 'Bấm vào ảnh trong trình soạn thảo > "Sửa ALT" và mô tả nội dung ảnh (có thể chứa từ khóa).')
  add('thumb-alt', !!(p.thumbnailAlt || '').trim(), 3, 'Ảnh đại diện có ALT', 'Nhập mô tả (ALT) cho ảnh đại diện.', p.thumbnailAlt ? 'good' : 'warn')
  add('internal', internal.length >= 2, 6, `${internal.length} liên kết nội bộ (nên ≥ 2)`, 'Dùng nút "Liên kết nội bộ" để trỏ về trang dự án và bài viết liên quan, giúp Google hiểu cấu trúc web.', internal.length >= 2 ? 'good' : internal.length === 1 ? 'warn' : 'bad')
  add('external', external.length >= 1, 2, `${external.length} liên kết ra ngoài`, 'Có thể dẫn 1 nguồn uy tín (báo chí, cơ quan nhà nước) để tăng độ tin cậy.', external.length ? 'good' : 'warn')

  const total = checks.reduce((s, c) => s + c.weight, 0)
  const got = checks.reduce((s, c) => s + (c.ok ? c.weight : c.level === 'warn' ? c.weight * 0.4 : 0), 0)
  const score = total ? Math.round((got / total) * 100) : 0

  return {
    score,
    checks: checks.sort((a, b) => Number(a.ok) - Number(b.ok)),
    stats: { wordCount, density, h2, images: imgs.length, imagesNoAlt: imgsNoAlt.length, internal: internal.length, external: external.length, kwCount }
  }
}

// Giữ tương thích hàm cũ
export const calculateSeoScore = (title, content, focusKeyword, seoDesc = '') => {
  const r = analyzeSeo({ title, content, focusKeyword, seoDescription: seoDesc })
  return { score: r.score, issues: r.checks.filter((c) => !c.ok).map((c) => c.label) }
}

export const scoreColor = (s) => (s >= 75 ? 'text-green-600' : s >= 50 ? 'text-amber-500' : 'text-red-500')
export const scoreBg = (s) => (s >= 75 ? 'bg-green-500' : s >= 50 ? 'bg-amber-400' : 'bg-red-500')
