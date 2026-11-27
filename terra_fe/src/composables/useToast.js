import { reactive } from 'vue'

// Thông báo nổi góc màn hình dùng chung toàn trang quản trị (thay cho alert())
const toasts = reactive([])
let seq = 0

const remove = (id) => {
  const i = toasts.findIndex((t) => t.id === id)
  if (i >= 0) toasts.splice(i, 1)
}
const push = (message, type = 'success', timeout = 4000) => {
  const t = { id: ++seq, message, type }
  toasts.push(t)
  if (timeout) setTimeout(() => remove(t.id), timeout)
  return t.id
}

export function useToast() {
  return {
    toasts,
    remove,
    success: (m) => push(m, 'success'),
    error: (m) => push(m, 'error', 8000),
    info: (m, timeout = 6000) => push(m, 'info', timeout)
  }
}
