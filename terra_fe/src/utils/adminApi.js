import axios from 'axios'
import { API_BASE } from './assets'

const TOKEN_KEY = 'admin_token'

export const getAdminToken = () => localStorage.getItem(TOKEN_KEY)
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
    if ((status === 401 || (status === 403 && url.startsWith('/admin'))) && url !== '/auth/login') {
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
  if (s === 413) return 'Tệp quá lớn so với giới hạn máy chủ (kiểm tra client_max_body_size của nginx).'
  if (s === 502 || s === 503 || s === 504) return 'Máy chủ đang khởi động lại hoặc quá tải, thử lại sau ít phút.'
  return fallback
}

export default adminApi
