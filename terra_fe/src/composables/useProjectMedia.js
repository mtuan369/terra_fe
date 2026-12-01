import axios from 'axios'
import { API_BASE, assetUrl } from '@/utils/assets'
import { hasTx, locale, t, tx } from '@/i18n'

/**
 * Ảnh dự án do trang quản trị tải lên (GALLERY / AMENITIES / FLOOR_PLAN ...).
 * - Tiếng Việt: dùng chú thích admin nhập.
 * - EN/ZH: chú thích admin là tiếng Việt nên thay bằng "<Tên dự án> – hình N".
 * Không có ảnh trên máy chủ -> dùng ảnh mặc định (đã dịch) trong file data.
 */
export async function loadMedia(code, type, fallback, { name = '', defaultCaption = '' } = {}) {
  try {
    const res = await axios.get(`${API_BASE}/public/media/${code}/${type}`)
    const list = (res.data?.data || []).filter((m) => /\.(jpe?g|png|webp|gif|avif)$/i.test(m.filePath || ''))
    if (!list.length) return fallback
    return list.map((item, i) => ({
      src: assetUrl(item.filePath),
      caption: locale.value === 'vi' ? item.caption || defaultCaption || name : t('media.imageN', { name, n: i + 1 })
    }))
  } catch {
    return fallback
  }
}

/**
 * Sản phẩm do trang quản trị nhập (bảng giá / loại căn).
 * - EN/ZH: chỉ dùng khi MỌI sản phẩm đều đã có tên dịch; nếu không thì dùng danh sách mặc định đã dịch
 *   (tránh trang tiếng Anh/Trung lẫn tiếng Việt).
 */
export async function loadProducts(code, fallback) {
  try {
    const res = await axios.get(`${API_BASE}/public/products/${code}`)
    const list = res.data?.data || []
    if (!list.length) return fallback
    if (!list.every((p) => hasTx(p, ['title']))) return fallback
    return list.map((item) => ({
      key: String(item.id),
      title: tx(item, 'title'),
      tier: tx(item, 'areaOrTier'),
      price: tx(item, 'price'),
      note: tx(item, 'note'),
      image: item.imagePath ? assetUrl(item.imagePath) : '',
      raw: item
    }))
  } catch {
    return fallback
  }
}
