import { reactive } from 'vue'

// Trạng thái dùng chung để mở form đăng ký từ bất kỳ nút nào (navbar, thanh cố định, nút "Nhận bảng giá"...)
const state = reactive({ open: false, project: '', interest: '', source: '', title: '', sub: '', kicker: '' })

export function useLeadModal() {
  const openLead = ({ project = '', interest = '', source = '', title = '', sub = '', kicker = '' } = {}) => {
    state.title = title
    state.sub = sub
    state.kicker = kicker
    state.project = project
    state.interest = interest
    state.source = source
    state.open = true
  }
  const closeLead = () => {
    state.open = false
  }
  return { state, openLead, closeLead }
}
