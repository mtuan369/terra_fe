<template>
  <div class="space-y-5">
    <div class="flex flex-wrap items-end gap-3">
      <label v-if="!fixedProject" class="block min-w-[220px]">
        <span class="mb-1 block text-xs font-bold text-terra-dark">Dự án</span>
        <select v-model="project" class="field" @change="load">
          <option v-for="p in projects" :key="p.projectCode" :value="p.projectCode">{{ p.projectName }}</option>
        </select>
      </label>
      <div class="ml-auto flex gap-2">
        <a v-if="pagePath" :href="pagePath + '#bang-gia'" target="_blank" rel="noopener" class="rounded border border-gray-300 bg-white px-4 py-2 text-sm font-bold text-terra-ink hover:bg-gray-50">Xem trên web ↗</a>
        <button type="button" class="rounded bg-terra-red px-4 py-2 text-sm font-bold text-white hover:bg-terra-red-deep" @click="openForm()">+ Thêm sản phẩm</button>
      </div>
    </div>

    <p class="rounded-lg border border-terra-gold/40 bg-terra-gold-bg px-4 py-3 text-xs leading-relaxed text-terra-dark">
      Khi dự án có ít nhất 1 sản phẩm đang hiển thị, bảng giá trên website sẽ dùng dữ liệu ở đây thay cho bảng giá mặc định.
      Sửa giá hoặc đổi ảnh xong, website cập nhật ngay.
      <br />Trang <b>tiếng Anh / tiếng Nga</b> chỉ dùng bảng giá này khi <b>mọi</b> sản phẩm đang hiển thị đã nhập tên EN/RU; nếu chưa, trang đó hiện bảng giá mặc định đã dịch sẵn.
    </p>

    <p v-if="loading" class="py-10 text-center text-sm text-gray-500">Đang tải...</p>
    <p v-else-if="!items.length" class="rounded-lg border border-dashed bg-white py-12 text-center text-sm text-gray-500">Chưa có sản phẩm. Website đang hiện bảng giá mặc định.</p>

    <!-- Bảng (desktop) -->
    <div v-else class="hidden overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm md:block">
      <table class="min-w-full divide-y divide-gray-200 text-sm">
        <thead class="bg-gray-50 text-left text-xs font-bold uppercase text-gray-500">
          <tr><th class="px-4 py-3">Ảnh</th><th class="px-4 py-3">Loại sản phẩm</th><th class="px-4 py-3">Diện tích / phân khúc</th><th class="px-4 py-3">Giá</th><th class="px-4 py-3">Thứ tự</th><th class="px-4 py-3">Hiển thị</th><th class="px-4 py-3"></th></tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
          <tr v-for="p in items" :key="p.id" :class="p.isActive ? '' : 'opacity-60'">
            <td class="px-4 py-2"><img :src="assetUrl(p.imagePath)" :alt="p.imageAlt || p.title" class="h-14 w-20 rounded object-cover" /></td>
            <td class="px-4 py-2 font-bold text-terra-ink">{{ p.title }}<span v-if="p.note" class="block text-xs font-normal text-gray-500">{{ p.note }}</span>
              <span class="mt-1 flex gap-1 text-[10px] font-bold"><span :class="p.titleEn ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-400'" class="rounded px-1.5">EN</span><span :class="p.titleRu ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-400'" class="rounded px-1.5">RU</span></span></td>
            <td class="px-4 py-2">{{ p.areaOrTier }}</td>
            <td class="px-4 py-2 font-bold text-terra-red">{{ p.price }}</td>
            <td class="px-4 py-2">{{ p.sortOrder || 0 }}</td>
            <td class="px-4 py-2"><Toggle :value="p.isActive" @toggle="toggle(p)" /></td>
            <td class="whitespace-nowrap px-4 py-2 text-right">
              <button type="button" class="mr-3 font-bold text-terra-ink hover:underline" @click="openForm(p)">Sửa</button>
              <button type="button" class="font-bold text-terra-red hover:underline" @click="remove(p)">Xóa</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Thẻ (mobile) -->
    <div v-if="items.length" class="space-y-3 md:hidden">
      <div v-for="p in items" :key="p.id" class="flex gap-3 rounded-xl border bg-white p-3" :class="p.isActive ? '' : 'opacity-60'">
        <img :src="assetUrl(p.imagePath)" :alt="p.imageAlt || p.title" class="h-20 w-24 shrink-0 rounded object-cover" />
        <div class="min-w-0 flex-1">
          <p class="truncate font-bold text-terra-ink">{{ p.title }}</p>
          <p class="text-xs text-gray-500">{{ p.areaOrTier }}</p>
          <p class="text-sm font-bold text-terra-red">{{ p.price }}</p>
          <div class="mt-1 flex items-center gap-3 text-xs font-bold">
            <Toggle :value="p.isActive" @toggle="toggle(p)" />
            <button type="button" class="text-terra-ink" @click="openForm(p)">Sửa</button>
            <button type="button" class="text-terra-red" @click="remove(p)">Xóa</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Form thêm / sửa -->
    <AdminModal v-model="formOpen" :title="form.id ? 'Sửa sản phẩm' : 'Thêm sản phẩm'" size="lg">
      <div class="grid gap-4 md:grid-cols-[1fr_220px]">
        <div class="space-y-3">
          <label class="block"><span class="lbl">Tên loại sản phẩm *</span><input v-model="form.title" type="text" maxlength="150" placeholder="VD: Căn hộ 2 phòng ngủ" class="field" /></label>
          <div class="grid gap-3 sm:grid-cols-2">
            <label class="block"><span class="lbl">Diện tích / phân khúc</span><input v-model="form.area" type="text" maxlength="150" placeholder="VD: 60.6 m²" class="field" /></label>
            <label class="block"><span class="lbl">Giá</span><input v-model="form.price" type="text" maxlength="100" placeholder="VD: 3 tỷ/căn hoặc Liên hệ" class="field" /></label>
          </div>
          <label class="block"><span class="lbl">Ghi chú ngắn</span><input v-model="form.note" type="text" maxlength="500" placeholder="VD: View biển, tầng cao" class="field" /></label>

          <!-- Bản dịch cho trang tiếng Anh / tiếng Nga -->
          <details class="rounded-lg border border-terra-gold/40 bg-terra-paper p-3" :open="!!(form.titleEn || form.titleRu)">
            <summary class="cursor-pointer text-sm font-bold text-terra-ink">Bản dịch tiếng Anh / tiếng Nga <span class="font-normal text-gray-500">(không bắt buộc)</span></summary>
            <div v-for="l in [{ s: 'En', n: 'Tiếng Anh', ph: ['2-bedroom apartment', '60.6 m²', 'VND 3bn/unit or On request', 'Sea view, high floor'] }, { s: 'Ru', n: 'Tiếng Nga', ph: ['Апартаменты с 2 спальнями', '60,6 м²', '3 млрд донгов или По запросу', 'Вид на море, высокий этаж'] }]" :key="l.s" class="mt-3 grid gap-2 sm:grid-cols-2">
              <p class="text-xs font-bold uppercase tracking-wider text-terra-gold-dark sm:col-span-2">{{ l.n }}</p>
              <input v-model="form['title' + l.s]" type="text" maxlength="150" :placeholder="'Tên: ' + l.ph[0]" class="field sm:col-span-2" />
              <input v-model="form['area' + l.s]" type="text" maxlength="150" :placeholder="'Diện tích: ' + l.ph[1]" class="field" />
              <input v-model="form['price' + l.s]" type="text" maxlength="100" :placeholder="'Giá: ' + l.ph[2]" class="field" />
              <input v-model="form['note' + l.s]" type="text" maxlength="500" :placeholder="'Ghi chú: ' + l.ph[3]" class="field sm:col-span-2" />
            </div>
          </details>
          <div class="grid gap-3 sm:grid-cols-2">
            <label class="block"><span class="lbl">ALT ảnh</span><input v-model="form.imageAlt" type="text" maxlength="255" :placeholder="form.title || 'Mô tả ảnh'" class="field" /></label>
            <label class="block"><span class="lbl">Thứ tự hiển thị</span><input v-model.number="form.sortOrder" type="number" class="field" /></label>
          </div>
        </div>
        <div>
          <span class="lbl">Ảnh sản phẩm {{ form.id ? '' : '*' }}</span>
          <div class="relative aspect-[4/3] overflow-hidden rounded-lg border-2 border-dashed bg-gray-50">
            <img v-if="preview" :src="preview" alt="" class="h-full w-full object-cover" />
            <span v-else class="absolute inset-0 flex items-center justify-center text-xs text-gray-400">Chưa có ảnh</span>
          </div>
          <div class="mt-2 flex flex-col gap-2">
            <label class="cursor-pointer rounded border border-gray-300 bg-white px-3 py-2 text-center text-xs font-bold hover:border-terra-gold">
              Tải ảnh từ máy
              <input type="file" accept="image/*" class="hidden" @change="onFile" />
            </label>
            <button type="button" class="rounded border border-gray-300 bg-white px-3 py-2 text-xs font-bold hover:border-terra-gold" @click="pickerOpen = true">Chọn từ kho ảnh</button>
          </div>
        </div>
      </div>
      <template #footer>
        <button type="button" class="rounded border px-4 py-2 text-sm" @click="formOpen = false">Hủy</button>
        <button type="button" :disabled="saving" class="rounded bg-terra-red px-6 py-2 text-sm font-bold text-white disabled:opacity-50" @click="submit">{{ saving ? 'Đang lưu...' : 'Lưu sản phẩm' }}</button>
      </template>
    </AdminModal>

    <MediaPicker v-model="pickerOpen" :project-code="project" upload-category="PRODUCT_IMAGE" @select="onPicked" />
  </div>
</template>

<script setup>
import { computed, defineComponent, h, onMounted, reactive, ref, watch } from 'vue'
import AdminModal from './AdminModal.vue'
import MediaPicker from './MediaPicker.vue'
import adminApi, { apiMessage } from '@/utils/adminApi'
import { assetUrl } from '@/utils/assets'
import { useAdminData } from '@/composables/useAdminData'
import { useToast } from '@/composables/useToast'

const Toggle = defineComponent({
  props: { value: Boolean },
  emits: ['toggle'],
  setup(p, { emit }) {
    return () => h('button', {
      type: 'button',
      class: ['relative inline-flex h-5 w-9 items-center rounded-full transition-colors', p.value ? 'bg-green-500' : 'bg-gray-300'],
      'aria-label': p.value ? 'Đang hiển thị, bấm để ẩn' : 'Đang ẩn, bấm để hiển thị',
      onClick: () => emit('toggle')
    }, [h('span', { class: ['inline-block h-4 w-4 rounded-full bg-white shadow transition-transform', p.value ? 'translate-x-4' : 'translate-x-0.5'] })])
  }
})

const props = defineProps({ fixedProject: { type: String, default: '' } })
const toast = useToast()
const { projects, loadProjects } = useAdminData()

const project = ref(props.fixedProject || 'SimonaHeights')
const items = ref([])
const loading = ref(false)
const formOpen = ref(false)
const pickerOpen = ref(false)
const saving = ref(false)
const file = ref(null)
const preview = ref('')
const form = reactive({ id: null, title: '', area: '', price: '', note: '', imageAlt: '', sortOrder: 0, imagePath: '', titleEn: '', areaEn: '', priceEn: '', noteEn: '', titleRu: '', areaRu: '', priceRu: '', noteRu: '' })
const TR_KEYS = ['titleEn', 'areaEn', 'priceEn', 'noteEn', 'titleRu', 'areaRu', 'priceRu', 'noteRu']

const pagePath = computed(() => projects.value.find((p) => p.projectCode === project.value)?.pagePath)

const load = async () => {
  loading.value = true
  try {
    const res = await adminApi.get('/admin/products', { params: { projectCode: project.value } })
    items.value = res.data?.data || []
  } catch (e) {
    toast.error(apiMessage(e, 'Không tải được bảng giá'))
  } finally {
    loading.value = false
  }
}

const openForm = (p = null) => {
  file.value = null
  Object.assign(form, p
    ? { id: p.id, title: p.title, area: p.areaOrTier || '', price: p.price || '', note: p.note || '', imageAlt: p.imageAlt || '', sortOrder: p.sortOrder || 0, imagePath: '',
        titleEn: p.titleEn || '', areaEn: p.areaOrTierEn || '', priceEn: p.priceEn || '', noteEn: p.noteEn || '',
        titleRu: p.titleRu || '', areaRu: p.areaOrTierRu || '', priceRu: p.priceRu || '', noteRu: p.noteRu || '' }
    : { id: null, title: '', area: '', price: '', note: '', imageAlt: '', sortOrder: (items.value.length + 1), imagePath: '', titleEn: '', areaEn: '', priceEn: '', noteEn: '', titleRu: '', areaRu: '', priceRu: '', noteRu: '' })
  preview.value = p ? assetUrl(p.imagePath) : ''
  formOpen.value = true
}

const onFile = (e) => {
  const f = e.target.files?.[0]
  e.target.value = ''
  if (!f) return
  file.value = f
  form.imagePath = ''
  preview.value = URL.createObjectURL(f)
}
const onPicked = (m) => {
  file.value = null
  form.imagePath = m.filePath
  preview.value = assetUrl(m.filePath)
}

const submit = async () => {
  if (!form.title.trim()) return toast.error('Vui lòng nhập tên loại sản phẩm.')
  if (!form.id && !file.value && !form.imagePath) return toast.error('Vui lòng chọn ảnh sản phẩm.')
  saving.value = true
  const fd = new FormData()
  if (file.value) fd.append('file', file.value)
  if (form.imagePath) fd.append('imagePath', form.imagePath)
  fd.append('projectCode', project.value)
  fd.append('title', form.title.trim())
  fd.append('area', form.area)
  fd.append('price', form.price)
  fd.append('note', form.note)
  fd.append('imageAlt', form.imageAlt)
  fd.append('sortOrder', String(form.sortOrder || 0))
  TR_KEYS.forEach((k) => fd.append(k, (form[k] || '').trim()))
  try {
    const res = await adminApi.post(form.id ? `/admin/products/${form.id}` : '/admin/products', fd)
    toast.success(res.data?.message || 'Đã lưu')
    formOpen.value = false
    await load()
  } catch (e) {
    toast.error(apiMessage(e, 'Không lưu được sản phẩm'))
  } finally {
    saving.value = false
  }
}

const toggle = async (p) => {
  try {
    const res = await adminApi.patch(`/admin/products/${p.id}/status`, { isActive: !p.isActive })
    p.isActive = res.data.data.isActive
  } catch (e) {
    toast.error(apiMessage(e, 'Không đổi được trạng thái'))
  }
}

const remove = async (p) => {
  if (!confirm(`Xóa "${p.title}" khỏi bảng giá?`)) return
  try {
    await adminApi.delete(`/admin/products/${p.id}`)
    items.value = items.value.filter((x) => x.id !== p.id)
    toast.success('Đã xóa sản phẩm')
  } catch (e) {
    toast.error(apiMessage(e, 'Không xóa được'))
  }
}

watch(() => props.fixedProject, (v) => { if (v) { project.value = v; load() } })
onMounted(() => {
  loadProjects()
  load()
})
</script>

<style scoped>
.field {
  @apply w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-terra-gold focus:ring-2 focus:ring-terra-gold/30;
}
.lbl {
  @apply mb-1 block text-xs font-bold text-terra-dark;
}
</style>
