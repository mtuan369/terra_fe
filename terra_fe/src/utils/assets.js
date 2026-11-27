// Địa chỉ gốc của API. Dev: '/api/v1' (Vite proxy sang Spring Boot). Production: đặt VITE_API_BASE_URL trong .env
export const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api/v1'

// Ảnh/video admin tải lên được backend lưu ở /uploads/... và phục vụ tại {API_BASE}/uploads/...
// (backend có context-path /api/v1 nên đường dẫn '/uploads/x.png' đứng một mình sẽ bị 404)
export const assetUrl = (path) => {
  if (!path) return ''
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:') || path.startsWith('blob:')) return path
  if (path.startsWith(API_BASE + '/')) return path
  if (path.startsWith('/uploads/')) return API_BASE + path
  return path
}

// Sửa ảnh chèn trong nội dung bài viết (HTML) đã lưu với đường dẫn cũ '/uploads/...'
export const fixHtmlAssets = (html) => (html || '').replace(/(src=["'])\/uploads\//g, `$1${API_BASE}/uploads/`)
