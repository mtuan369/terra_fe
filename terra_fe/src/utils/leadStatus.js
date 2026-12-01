/**
 * Khách đã để lại thông tin chưa? Kết hợp 2 cách:
 *  1. Trình duyệt này đã gửi form (localStorage, 180 ngày)
 *  2. Máy chủ nhận diện theo IP (đã băm) — đổi trình duyệt/xóa lịch sử vẫn nhận ra
 * Đã gửi rồi thì KHÔNG hiện bảng đăng ký tự bật lên nữa.
 */
import api from './api'

const KEY = 'terra_lead_submitted'
const TTL = 180 * 86400000
let serverCheck = null

export function markSubmitted() {
  try { localStorage.setItem(KEY, String(Date.now())) } catch { /* bỏ qua */ }
}

const localSubmitted = () => {
  try {
    const at = Number(localStorage.getItem(KEY) || 0)
    return at > 0 && Date.now() - at < TTL
  } catch {
    return false
  }
}

export async function hasSubmitted() {
  if (localSubmitted()) return true
  if (!serverCheck) {
    serverCheck = api.get('/public/leads/status')
      .then((r) => !!r.data?.data?.submitted)
      .catch(() => false)
  }
  const yes = await serverCheck
  if (yes) markSubmitted()
  return yes
}
