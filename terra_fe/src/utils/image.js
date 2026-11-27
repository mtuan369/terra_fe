// Helper dùng chung để build URL ảnh từ filePath trả về bởi backend.
// Backend có context-path "/api/v1" (xem application.properties), nên mọi ảnh
// phục vụ qua "/uploads/**" trên thực tế nằm ở "/api/v1/uploads/...".
// Dùng chung baseURL với axios (utils/api.js) để luôn khớp giữa dev & production.
const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api/v1'

export const getImageUrl = (path) => {
  if (!path) return ''
  if (/^https?:\/\//i.test(path)) return path // URL tuyệt đối thì giữ nguyên
  return `${API_BASE}${path.startsWith('/') ? '' : '/'}${path}`
}
