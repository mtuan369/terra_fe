import { ref } from 'vue'
import adminApi from '@/utils/adminApi'

// Danh sách mặc định (dùng khi API chưa trả dữ liệu)
export const DEFAULT_PROJECTS = [
  { projectCode: 'SimonaHeights', projectName: 'Simona Heights', pagePath: '/simona-heights' },
  { projectCode: 'QTerra', projectName: "Q'Terra Quy Nhơn", pagePath: '/qterra' },
  { projectCode: 'TheSailing', projectName: 'The Sailing Quy Nhơn', pagePath: '/the-sailing' },
  { projectCode: 'OceanResort', projectName: 'The Ocean Resort Quy Nhơn', pagePath: '/the-ocean-resort' },
  { projectCode: 'Altara', projectName: 'Altara Residences Quy Nhơn', pagePath: '/altara-residences' },
  { projectCode: 'CyraEstero', projectName: 'Cyra Estero Quy Nhơn', pagePath: '/cyra-estero' }
]

export const MEDIA_CATEGORIES = [
  { value: 'GALLERY', label: 'Thư viện / phối cảnh' },
  { value: 'AMENITIES', label: 'Tiện ích' },
  { value: 'FLOOR_PLAN', label: 'Mặt bằng' },
  { value: 'PROGRESS', label: 'Tiến độ thi công' },
  { value: 'DOCUMENT', label: 'Tài liệu (PDF)' },
  { value: 'LEGAL', label: 'Pháp lý dự án (PDF)' },
  { value: 'SALES_POLICY', label: 'Chính sách bán hàng (PDF)' },
  { value: 'PRODUCT_IMAGE', label: 'Ảnh sản phẩm' },
  { value: 'COVER', label: 'Ảnh đại diện dự án' },
  { value: 'THUMBNAIL', label: 'Ảnh bìa bài viết' },
  { value: 'INLINE_IMAGE', label: 'Ảnh trong bài viết' }
]

export const LEAD_STATUSES = [
  { value: 'NEW', label: 'Mới', cls: 'bg-blue-50 text-blue-700 border-blue-200' },
  { value: 'CONTACTED', label: 'Đã liên hệ', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
  { value: 'POTENTIAL', label: 'Tiềm năng', cls: 'bg-violet-50 text-violet-700 border-violet-200' },
  { value: 'CLOSED', label: 'Đã chốt', cls: 'bg-green-50 text-green-700 border-green-200' },
  { value: 'FAILED', label: 'Không tiềm năng', cls: 'bg-gray-100 text-gray-600 border-gray-200' }
]

const projects = ref([...DEFAULT_PROJECTS])
const categories = ref([])
let loadedProjects = false
let loadedCategories = false

export function useAdminData() {
  const loadProjects = async (force = false) => {
    if (loadedProjects && !force) return projects.value
    try {
      const res = await adminApi.get('/admin/projects')
      const list = res.data?.data || []
      if (list.length) projects.value = list
      loadedProjects = true
    } catch {
      /* giữ danh sách mặc định */
    }
    return projects.value
  }

  const loadCategories = async (force = false) => {
    if (loadedCategories && !force) return categories.value
    try {
      const res = await adminApi.get('/admin/categories')
      categories.value = res.data?.data || []
      loadedCategories = true
    } catch {
      categories.value = []
    }
    return categories.value
  }

  const projectName = (code) => {
    if (!code || code === 'GLOBAL') return 'Tin chung'
    return projects.value.find((p) => p.projectCode === code)?.projectName || code
  }

  // Danh mục dạng cây cho ô chọn: mục mẹ, rồi các mục con thụt vào
  const categoryOptions = () => {
    const parents = categories.value.filter((c) => !c.parentId)
    const out = []
    parents.forEach((p) => {
      out.push({ id: p.id, label: p.name })
      categories.value.filter((c) => c.parentId === p.id).forEach((c) => out.push({ id: c.id, label: '— ' + c.name }))
    })
    return out
  }

  const categoryName = (id) => categories.value.find((c) => c.id === id)?.name || ''

  return { projects, categories, loadProjects, loadCategories, projectName, categoryOptions, categoryName }
}
