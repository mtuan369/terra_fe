import axios from 'axios'
import { API_BASE } from './assets'

const TOKEN_KEY = 'admin_token'

export const getAdminToken = () => localStorage.getItem(TOKEN_KEY)

/** Token còn hạn không (đọc trường exp trong JWT; không kiểm chữ ký — việc đó do máy chủ làm) */
export const isTokenValid = (t = getAdminToken()) => {
  if (!t) return false
  try {
    const payload = JSON.parse(atob(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))
    return !payload.exp || payload.exp * 1000 > Date.now()
  } catch {
    return false
  }
}
export const setAdminToken = (t) => localStorage.setItem(TOKEN_KEY, t)
export const clearAdminToken = () => localStorage.removeItem(TOKEN_KEY)

// Dùng cho mọi lệnh gọi API quản trị: tự gắn token, tự đưa về trang đăng nhập khi hết phiên
const adminApi = axios.create({ baseURL: API_BASE, timeout: 180000 })

adminApi.interceptors.request.use((config) => {
  const token = getAdminToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

adminApi.interceptors.response.use(
  (res) => res,
  (err) => {
    const url = err?.config?.url || ''
    const status = err?.response?.status
    // CHỈ đăng xuất khi máy chủ báo hết phiên (401). Trước đây cả lỗi 403 cũng bị coi là hết
    // phiên -> bấm "Ẩn" bài viết (bị 403 do CORS thiếu PATCH) là bị đá ra trang đăng nhập.
    if (status === 401 && url !== '/auth/login') {
      clearAdminToken()
      if (window.location.pathname !== '/admin') window.location.assign('/admin?expired=1')
    }
    return Promise.reject(err)
  }
)

// Câu báo lỗi dễ hiểu từ phản hồi của backend / proxy
export const apiMessage = (err, fallback = 'Có lỗi xảy ra, vui lòng thử lại.') => {
  const body = err?.response?.data
  if (body?.data && typeof body.data === 'object' && !Array.isArray(body.data)) {
    const first = Object.values(body.data)[0]
    if (typeof first === 'string' && first) return first
  }
  if (typeof body?.message === 'string' && body.message) return body.message
  if (!err?.response) return 'Không kết nối được máy chủ. Kiểm tra mạng hoặc dịch vụ backend.'
  const s = err.response.status
  if (s === 429) return 'Thao tác quá nhanh, vui lòng thử lại sau ít phút.'
  if (s === 403) return 'Bạn không có quyền thực hiện thao tác này.'
  if (s === 413) return 'Tệp quá lớn so với giới hạn máy chủ (kiểm tra client_max_body_size của nginx).'
  if (s === 502 || s === 503 || s === 504) return 'Máy chủ đang khởi động lại hoặc quá tải, thử lại sau ít phút.'
  return fallback
}

export default adminApi
