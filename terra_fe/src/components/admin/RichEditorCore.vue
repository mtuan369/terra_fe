<template>
  <div class="rich-editor rounded-md border border-gray-300 bg-white">
    <!-- Thanh công cụ bổ sung -->
    <div class="flex flex-wrap items-center gap-1.5 border-b border-gray-200 bg-gray-50 px-2 py-2 text-xs font-bold">
      <label class="tool-btn cursor-pointer" :class="{ 'opacity-50': uploading }">
        <BrandIcon name="image" :size="15" /> {{ uploading ? 'Đang tải ảnh...' : 'Tải ảnh lên' }}
        <input ref="fileInput" type="file" accept="image/*" class="hidden" :disabled="uploading" @change="onFile" />
      </label>
      <button type="button" class="tool-btn" @click="pickerOpen = true"><BrandIcon name="image" :size="15" /> Ảnh từ kho</button>
      <button type="button" class="tool-btn" @click="openLinkPicker"><BrandIcon name="link" :size="15" /> Liên kết nội bộ</button>
      <button v-if="tableOk" type="button" class="tool-btn" @click="openTable()">▦ Chèn bảng</button>
      <button v-if="activeImg" type="button" class="tool-btn border-terra-red text-terra-red" @click="editAlt"><BrandIcon name="edit" :size="15" /> Sửa ALT ảnh đang chọn</button>
      <template v-if="activeTable">
        <button type="button" class="tool-btn border-terra-red text-terra-red" @click="openTable(activeTable)">✎ Sửa bảng đang chọn</button>
        <button type="button" class="tool-btn" @click="removeTable">✕ Xóa bảng</button>
      </template>
      <span class="ml-auto font-normal text-gray-500">{{ wordCount }} chữ</span>
    </div>

    <QuillEditor
      theme="snow"
      content-type="html"
      :content="editorContent"
      :options="options"
      @update:content="(v) => $emit('update:modelValue', v)"
      @ready="onReady"
    />

    <!-- Nhập ALT khi chèn ảnh -->
    <AdminModal v-model="altDialog.open" title="Mô tả ảnh (ALT)" size="sm">
      <p class="mb-3 text-sm text-gray-600">Mô tả ngắn nội dung ảnh giúp Google hiểu ảnh (có thể chứa từ khóa). VD: "Phối cảnh hồ bơi Simona Heights Quy Nhơn".</p>
      <img v-if="altDialog.src" :src="altDialog.src" alt="" class="mb-3 max-h-40 w-full rounded object-contain bg-gray-50" />
      <input v-model="altDialog.alt" type="text" maxlength="200" class="w-full rounded border px-3 py-2" placeholder="Mô tả ảnh..." @keydown.enter.prevent="confirmAlt" />
      <template #footer>
        <button type="button" class="rounded border px-4 py-2 text-sm" @click="altDialog.open = false">Hủy</button>
        <button type="button" class="rounded bg-terra-red px-5 py-2 text-sm font-bold text-white" @click="confirmAlt">Lưu</button>
      </template>
    </AdminModal>

    <!-- Chèn / sửa bảng -->
    <AdminModal v-model="tableDialog.open" :title="tableDialog.node ? 'Sửa bảng' : 'Chèn bảng'" size="lg">
      <div class="mb-3 rounded border border-terra-gold/40 bg-terra-gold-bg px-3 py-2 text-xs leading-relaxed text-terra-dark">
        <b>Cách nhanh nhất:</b> copy bảng từ Excel, Word, Google Sheets hoặc trang web rồi bấm vào ô bên dưới và dán (Ctrl+V).
        Hoặc tạo bảng trống rồi gõ chữ vào từng ô. Hàng đầu tiên là hàng tiêu đề cột.
      </div>
      <div class="mb-3 flex flex-wrap items-end gap-2 text-sm">
        <label class="block"><span class="text-xs font-bold text-gray-500">Số hàng</span><input v-model.number="tableDialog.rows" type="number" min="2" max="40" class="block w-20 rounded border px-2 py-1.5" /></label>
        <label class="block"><span class="text-xs font-bold text-gray-500">Số cột</span><input v-model.number="tableDialog.cols" type="number" min="1" max="10" class="block w-20 rounded border px-2 py-1.5" /></label>
        <button type="button" class="rounded border border-gray-300 px-3 py-1.5 font-bold hover:bg-gray-50" @click="newBlankTable">Tạo bảng trống</button>
        <span class="mx-1 h-6 w-px bg-gray-200"></span>
        <button type="button" class="rounded border border-gray-300 px-3 py-1.5 font-bold hover:bg-gray-50" @click="addRow">+ Hàng</button>
        <button type="button" class="rounded border border-gray-300 px-3 py-1.5 font-bold hover:bg-gray-50" @click="addCol">+ Cột</button>
        <button type="button" class="rounded border border-gray-300 px-3 py-1.5 font-bold text-gray-600 hover:bg-gray-50" @click="delRow">− Hàng cuối</button>
        <button type="button" class="rounded border border-gray-300 px-3 py-1.5 font-bold text-gray-600 hover:bg-gray-50" @click="delCol">− Cột cuối</button>
      </div>
      <div
        ref="tableBox"
        contenteditable="true"
        class="table-box max-h-[55vh] min-h-[160px] overflow-auto rounded border-2 border-dashed border-gray-300 p-2 focus:border-terra-gold focus:outline-none"
        data-ph="Dán bảng vào đây (Ctrl+V)..."
        @paste="onTablePaste"
      ></div>
      <template #footer>
        <button type="button" class="rounded border px-4 py-2 text-sm" @click="tableDialog.open = false">Hủy</button>
        <button type="button" class="rounded bg-terra-red px-5 py-2 text-sm font-bold text-white" @click="confirmTable">{{ tableDialog.node ? 'Cập nhật bảng' : 'Chèn vào bài' }}</button>
      </template>
    </AdminModal>

    <!-- Liên kết nội bộ -->
    <AdminModal v-model="linkDialog.open" title="Chèn liên kết nội bộ" size="lg">
      <p class="mb-3 text-sm text-gray-600">
        Bôi đen chữ trong bài trước khi chọn để biến chữ đó thành liên kết. Nếu không bôi đen, tên trang sẽ được chèn vào vị trí con trỏ.
      </p>
      <input v-model="linkDialog.q" type="search" placeholder="Tìm trang, dự án, bài viết..." class="mb-3 w-full rounded border px-3 py-2 text-sm" />
      <div class="max-h-[50vh] space-y-4 overflow-y-auto">
        <div v-for="group in linkGroups" :key="group.label">
          <p class="mb-1 text-xs font-bold uppercase tracking-wider text-terra-gold-dark">{{ group.label }}</p>
          <button v-for="l in group.items" :key="l.url" type="button" class="flex w-full items-center justify-between gap-3 rounded px-3 py-2 text-left text-sm hover:bg-terra-gold-bg" @click="insertLink(l)">
            <span class="font-semibold text-terra-ink">{{ l.label }}</span>
            <span class="truncate text-xs text-gray-500">{{ l.url }}</span>
          </button>
        </div>
      </div>
      <div class="mt-4 border-t pt-4">
        <p class="mb-1 text-xs font-bold uppercase tracking-wider text-gray-500">Hoặc nhập đường dẫn khác</p>
        <div class="flex gap-2">
          <input v-model="linkDialog.custom" type="text" placeholder="/tin-tuc/... hoặc https://..." class="flex-1 rounded border px-3 py-2 text-sm" />
          <button type="button" class="rounded bg-terra-ink px-4 text-sm font-bold text-white" @click="insertLink({ url: linkDialog.custom, label: linkDialog.custom })">Chèn</button>
        </div>
      </div>
    </AdminModal>

    <MediaPicker v-model="pickerOpen" :project-code="projectCode" title="Chèn ảnh từ kho" @select="(m) => askAlt(assetUrl(m.filePath), m.altText || m.caption || '')" />
  </div>
</template>

<script>
// ===== Hỗ trợ bảng cho trình soạn thảo =====
// Chạy 1 lần khi tải trang, bọc try/catch: nếu có lỗi thì chỉ tắt tính năng bảng,
// trình soạn thảo (gõ chữ, in đậm, chèn ảnh... như Word) vẫn hoạt động bình thường.
import { Quill as QuillCore } from '@vueup/vue-quill'
import { cleanTableHtml as cleanTable } from '@/utils/table'

let TABLE_OK = false
let TableBlotRef = null
let DeltaRef = null
try {
  const BlockEmbed = QuillCore.import('blots/block/embed')
  if (BlockEmbed) {
    class TableBlot extends BlockEmbed {
      static create(value) {
        const node = super.create()
        node.setAttribute('contenteditable', 'false')
        node.innerHTML = value
        return node
      }
      static value(node) {
        const t = node.querySelector('table')
        return t ? t.outerHTML : node.innerHTML
      }
    }
    TableBlot.blotName = 'htmlTable'
    TableBlot.tagName = 'DIV'
    TableBlot.className = 'ql-table-embed'
    QuillCore.register(TableBlot, true)
    TableBlotRef = TableBlot
    DeltaRef = QuillCore.import('delta')
    TABLE_OK = !!DeltaRef
  }
} catch (e) {
  console.warn('[RichEditor] Tắt tính năng bảng:', e)
}

// Bài cũ có bảng "trần" -> bọc thành khối bảng để trình soạn thảo không làm vỡ bảng
const wrapRawTables = (html) => {
  if (!TABLE_OK || !html || !html.includes('<table')) return html
  const raw = (html.match(/<table/g) || []).length
  const wrapped = (html.match(/ql-table-embed/g) || []).length
  if (raw <= wrapped) return html // đã bọc hết: giữ nguyên chuỗi (tránh nhảy con trỏ khi gõ)
  try {
    const box = document.createElement('div')
    box.innerHTML = html
    box.querySelectorAll('table').forEach((t) => {
      if (t.parentElement?.closest('table') || t.parentElement?.classList.contains('ql-table-embed')) return
      const div = document.createElement('div')
      div.className = 'ql-table-embed'
      div.setAttribute('contenteditable', 'false')
      div.innerHTML = cleanTable(t) || t.outerHTML
      t.replaceWith(div)
    })
    return box.innerHTML
  } catch {
    return html
  }
}
</script>

<script setup>
import { computed, nextTick, reactive, ref } from 'vue'
import { QuillEditor, Quill } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
import BrandIcon from '@/components/BrandIcon.vue'
import AdminModal from './AdminModal.vue'
import MediaPicker from './MediaPicker.vue'
import adminApi, { apiMessage } from '@/utils/adminApi'
import { assetUrl } from '@/utils/assets'
import { useAdminData } from '@/composables/useAdminData'
import { blankTableHtml, cleanTableHtml } from '@/utils/table'

import { useToast } from '@/composables/useToast'

const props = defineProps({
  modelValue: { type: String, default: '' },
  projectCode: { type: String, default: '' }
})
defineEmits(['update:modelValue'])

const toast = useToast()
const { projects, loadProjects } = useAdminData()
let quill = null
const fileInput = ref(null)
const uploading = ref(false)
const pickerOpen = ref(false)
const activeImg = ref(null)
let savedRange = null

const options = {
  placeholder: 'Viết nội dung bài viết... Dùng "Tiêu đề 2/3" để chia mục.',
  modules: {
    toolbar: {
      container: [
        [{ header: [2, 3, 4, false] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ color: [] }, { background: [] }],
        [{ list: 'ordered' }, { list: 'bullet' }, 'blockquote'],
        [{ align: [] }],
        ['link', 'image', 'video'],
        ['clean']
      ],
      handlers: {
        image: () => fileInput.value?.click()
      }
    }
  }
}

// Nội dung đưa vào trình soạn thảo (bài cũ có bảng được bọc để không bị vỡ)
const editorContent = computed(() => wrapRawTables(props.modelValue))
const tableOk = TABLE_OK

const wordCount = computed(() => {
  const t = (props.modelValue || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').trim()
  return t ? t.split(/\s+/).length : 0
})

const onReady = (q) => {
  quill = q
  // Dán bảng từ Excel/Word/web vào thẳng bài -> giữ nguyên thành khối bảng
  if (TABLE_OK) {
    try {
      quill.clipboard.addMatcher('TABLE', (node) => {
        const html = cleanTableHtml(node)
        return html ? new DeltaRef().insert({ htmlTable: html }) : new DeltaRef()
      })
    } catch (e) {
      console.warn('[RichEditor] Không gắn được xử lý dán bảng:', e)
    }
  }
  quill.root.addEventListener('click', (e) => {
    activeImg.value = e.target?.tagName === 'IMG' ? e.target : null
    activeTable.value = TABLE_OK ? e.target?.closest?.('.ql-table-embed') || null : null
  })
}

const rememberRange = () => {
  savedRange = quill?.getSelection(true) || { index: quill ? quill.getLength() : 0, length: 0 }
}

// ---------- ẢNH ----------
const altDialog = reactive({ open: false, src: '', alt: '', mode: 'insert', node: null })

const askAlt = (src, alt = '') => {
  rememberRange()
  Object.assign(altDialog, { open: true, src, alt, mode: 'insert', node: null })
}

const editAlt = () => {
  if (!activeImg.value) return
  Object.assign(altDialog, { open: true, src: activeImg.value.getAttribute('src'), alt: activeImg.value.getAttribute('alt') || '', mode: 'edit', node: activeImg.value })
}

const confirmAlt = () => {
  const alt = altDialog.alt.trim()
  if (!quill) return
  if (altDialog.mode === 'insert') {
    const index = savedRange ? savedRange.index : quill.getLength()
    quill.insertEmbed(index, 'image', altDialog.src, 'user')
    if (alt) quill.formatText(index, 1, { alt }, 'user')
    quill.insertText(index + 1, '\n', 'user')
    quill.setSelection(index + 2, 0, 'silent')
  } else if (altDialog.node) {
    const blot = Quill.find(altDialog.node)
    if (blot) {
      const index = quill.getIndex(blot)
      quill.formatText(index, 1, { alt: alt || false }, 'user')
    } else {
      altDialog.node.setAttribute('alt', alt)
    }
  }
  altDialog.open = false
}

const onFile = async (e) => {
  const file = e.target.files?.[0]
  e.target.value = ''
  if (!file) return
  rememberRange()
  uploading.value = true
  const fd = new FormData()
  fd.append('file', file)
  fd.append('projectCode', 'GLOBAL_NEWS')
  fd.append('category', 'INLINE_IMAGE')
  fd.append('caption', file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '))
  try {
    const res = await adminApi.post('/admin/media/upload', fd)
    const keep = savedRange
    askAlt(assetUrl(res.data.data.filePath), '')
    savedRange = keep
  } catch (err) {
    toast.error(apiMessage(err, 'Tải ảnh thất bại'))
  } finally {
    uploading.value = false
  }
}

// ---------- BẢNG: chèn / sửa ----------
const activeTable = ref(null)
const tableBox = ref(null)
const tableDialog = reactive({ open: false, node: null, rows: 4, cols: 3 })

const openTable = async (node = null) => {
  if (!node) rememberRange()
  Object.assign(tableDialog, { open: true, node })
  await nextTick()
  if (tableBox.value) tableBox.value.innerHTML = node ? TableBlotRef.value(node) : ''
}
const newBlankTable = () => {
  const r = Math.min(Math.max(tableDialog.rows || 2, 2), 40)
  const c = Math.min(Math.max(tableDialog.cols || 1, 1), 10)
  tableBox.value.innerHTML = blankTableHtml(r, c)
}
const boxTable = () => tableBox.value?.querySelector('table')
const addRow = () => {
  const t = boxTable()
  if (!t) return newBlankTable()
  const tr = document.createElement('tr')
  const n = Math.max(...Array.from(t.rows).map((r) => r.cells.length))
  for (let i = 0; i < n; i++) tr.appendChild(Object.assign(document.createElement('td'), { innerHTML: '<br>' }))
  ;(t.tBodies[0] || t).appendChild(tr)
}
const addCol = () => {
  const t = boxTable()
  if (!t) return newBlankTable()
  Array.from(t.rows).forEach((r) => {
    const head = r.parentElement.tagName === 'THEAD'
    r.appendChild(Object.assign(document.createElement(head ? 'th' : 'td'), { innerHTML: head ? `Cột ${r.cells.length + 1}` : '<br>' }))
  })
}
const delRow = () => {
  const t = boxTable()
  if (t && t.rows.length > 1) t.rows[t.rows.length - 1].remove()
}
const delCol = () => {
  const t = boxTable()
  if (!t) return
  Array.from(t.rows).forEach((r) => { if (r.cells.length > 1) r.cells[r.cells.length - 1].remove() })
}
// Dán bảng từ Excel/Word/web vào khung: thay nội dung khung bằng bảng đã làm gọn
const onTablePaste = (e) => {
  const html = e.clipboardData?.getData('text/html') || ''
  const text = e.clipboardData?.getData('text/plain') || ''
  let table = html ? cleanTableHtml(html) : ''
  // Dán dạng chữ có Tab (VD từ Excel một số trình duyệt) -> tự tạo bảng
  if (!table && text.includes('\t')) {
    const rows = text.replace(/\r/g, '').split('\n').filter((l) => l.trim())
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
    table = cleanTableHtml(`<table>${rows.map((l) => `<tr>${l.split('\t').map((c) => `<td>${esc(c.trim())}</td>`).join('')}</tr>`).join('')}</table>`)
  }
  if (!table) return // dán chữ thường vào 1 ô: để trình duyệt xử lý
  if (boxTable() && !confirm('Thay bảng hiện tại bằng bảng vừa dán?')) { e.preventDefault(); return }
  e.preventDefault()
  tableBox.value.innerHTML = table
}
const confirmTable = () => {
  const html = cleanTableHtml(tableBox.value?.innerHTML || '')
  if (!html) return toast.error('Chưa có bảng. Hãy dán bảng hoặc bấm "Tạo bảng trống".')
  if (!quill) return
  if (tableDialog.node) {
    const blot = Quill.find(tableDialog.node)
    if (blot) {
      const index = quill.getIndex(blot)
      quill.deleteText(index, 1, 'user')
      quill.insertEmbed(index, 'htmlTable', html, 'user')
    }
  } else {
    const index = savedRange ? savedRange.index : quill.getLength()
    quill.insertEmbed(index, 'htmlTable', html, 'user')
    quill.setSelection(index + 1, 0, 'silent')
  }
  activeTable.value = null
  tableDialog.open = false
}
const removeTable = () => {
  const blot = activeTable.value && Quill.find(activeTable.value)
  if (!blot || !confirm('Xóa bảng này khỏi bài?')) return
  quill.deleteText(quill.getIndex(blot), 1, 'user')
  activeTable.value = null
}

// ---------- LIÊN KẾT NỘI BỘ ----------
const linkDialog = reactive({ open: false, q: '', custom: '', posts: [] })

const openLinkPicker = async () => {
  rememberRange()
  linkDialog.open = true
  loadProjects()
  if (!linkDialog.posts.length) {
    try {
      const res = await adminApi.get('/admin/news', { params: { status: 'published' } })
      linkDialog.posts = res.data?.data || []
    } catch {
      linkDialog.posts = []
    }
  }
}

const linkGroups = computed(() => {
  const k = linkDialog.q.trim().toLowerCase()
  const match = (l) => !k || l.label.toLowerCase().includes(k) || l.url.includes(k)
  const pages = [
    { label: 'Trang chủ', url: '/' },
    { label: 'Danh sách dự án', url: '/du-an' },
    { label: 'Tin tức', url: '/tin-tuc' },
    { label: 'Về chúng tôi', url: '/ve-chung-toi' },
    { label: 'Liên hệ', url: '/lien-he' }
  ]
  const proj = projects.value.filter((p) => p.pagePath).map((p) => ({ label: p.projectName, url: p.pagePath }))
  const posts = linkDialog.posts.map((p) => ({ label: p.title, url: `/tin-tuc/${p.slug}` }))
  return [
    { label: 'Dự án', items: proj.filter(match) },
    { label: 'Bài viết', items: posts.filter(match).slice(0, 30) },
    { label: 'Trang', items: pages.filter(match) }
  ].filter((g) => g.items.length)
})

const insertLink = (l) => {
  const url = (l.url || '').trim()
  if (!url || !quill) return
  const r = savedRange || { index: quill.getLength(), length: 0 }
  if (r.length > 0) {
    quill.formatText(r.index, r.length, 'link', url, 'user')
  } else {
    quill.insertText(r.index, l.label, { link: url }, 'user')
    quill.insertText(r.index + l.label.length, ' ', { link: false }, 'user')
  }
  linkDialog.open = false
  linkDialog.custom = ''
}
</script>

<style scoped>
.tool-btn {
  @apply inline-flex items-center gap-1.5 rounded border border-gray-300 bg-white px-2.5 py-1.5 text-terra-dark transition-colors hover:border-terra-gold hover:text-terra-ink;
}
.rich-editor :deep(.ql-toolbar.ql-snow) {
  border: none;
  border-bottom: 1px solid #e5e7eb;
  position: sticky;
  top: 0;
  z-index: 5;
  background: #fff;
}
.rich-editor :deep(.ql-container.ql-snow) {
  border: none;
  font-family: inherit;
  font-size: 1rem;
}
.rich-editor :deep(.ql-editor) {
  min-height: 420px;
  line-height: 1.8;
  color: #111;
}
.rich-editor :deep(.ql-editor h2) { font-size: 1.6em; font-weight: 700; margin: 1.2em 0 0.5em; }
.rich-editor :deep(.ql-editor h3) { font-size: 1.3em; font-weight: 700; margin: 1em 0 0.4em; }
.rich-editor :deep(.ql-editor h4) { font-size: 1.1em; font-weight: 700; }
.rich-editor :deep(.ql-editor img) { max-width: 100%; border-radius: 6px; margin: 8px auto; display: block; cursor: pointer; }
.rich-editor :deep(.ql-editor a) { color: #9a1b1f; text-decoration: underline; }
/* Bảng trong trình soạn thảo: hiện giống ngoài website, bấm vào để chọn rồi Sửa / Xóa */
.rich-editor :deep(.ql-table-embed) { margin: 12px 0; overflow-x: auto; cursor: pointer; border-radius: 6px; outline: 2px dashed transparent; outline-offset: 2px; }
.rich-editor :deep(.ql-table-embed:hover) { outline-color: #c0912d; }
.rich-editor :deep(.ql-table-embed table),
.table-box :deep(table) { width: 100%; border-collapse: collapse; font-size: 0.9rem; line-height: 1.5; }
.rich-editor :deep(.ql-table-embed th), .rich-editor :deep(.ql-table-embed td),
.table-box :deep(th), .table-box :deep(td) { border: 1px solid #d9c9a3; padding: 6px 10px; vertical-align: top; text-align: left; min-width: 80px; }
.rich-editor :deep(.ql-table-embed th), .table-box :deep(th) { background: #2b2b2b; color: #fff; font-weight: 700; }
.table-box:empty::before { content: attr(data-ph); color: #9ca3af; }
.rich-editor :deep(.ql-snow .ql-picker.ql-header .ql-picker-label[data-value='2']::before),
.rich-editor :deep(.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='2']::before) { content: 'Tiêu đề 2'; }
.rich-editor :deep(.ql-snow .ql-picker.ql-header .ql-picker-label[data-value='3']::before),
.rich-editor :deep(.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='3']::before) { content: 'Tiêu đề 3'; }
.rich-editor :deep(.ql-snow .ql-picker.ql-header .ql-picker-label[data-value='4']::before),
.rich-editor :deep(.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='4']::before) { content: 'Tiêu đề 4'; }
.rich-editor :deep(.ql-snow .ql-picker.ql-header .ql-picker-label:not([data-value])::before),
.rich-editor :deep(.ql-snow .ql-picker.ql-header .ql-picker-item:not([data-value])::before) { content: 'Đoạn văn'; }
</style>
