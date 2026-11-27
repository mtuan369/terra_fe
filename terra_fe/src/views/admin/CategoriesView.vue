<template>
  <div class="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_380px]">
    <!-- Cây danh mục -->
    <section class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div class="mb-4 flex items-center justify-between">
        <h2 class="font-bold">Danh mục tin tức</h2>
        <button type="button" class="text-sm font-bold text-terra-red hover:underline" @click="edit()">+ Thêm mục mẹ</button>
      </div>
      <p v-if="!categories.length" class="py-8 text-center text-sm text-gray-500">Chưa có danh mục.</p>
      <ul class="space-y-3">
        <li v-for="p in parents" :key="p.id" class="rounded-lg border border-gray-200">
          <div class="flex items-center gap-3 bg-gray-50 px-4 py-3">
            <BrandIcon name="folder" :size="18" class="text-terra-gold-dark" />
            <div class="min-w-0 flex-1">
              <p class="font-bold" :class="p.isActive ? '' : 'text-gray-400 line-through'">{{ p.name }} <TrBadges :item="p" /></p>
              <p class="text-xs text-gray-500">/tin-tuc?danh-muc={{ p.slug }} · {{ counts[p.id] || 0 }} bài</p>
            </div>
            <button type="button" class="text-xs font-bold text-terra-red" @click="edit(null, p.id)">+ Mục con</button>
            <button type="button" class="text-xs font-bold" @click="edit(p)">Sửa</button>
            <button type="button" class="text-xs font-bold text-gray-400 hover:text-red-600" @click="remove(p)">Xóa</button>
          </div>
          <ul v-if="children(p.id).length" class="divide-y divide-gray-100">
            <li v-for="c in children(p.id)" :key="c.id" class="flex items-center gap-3 py-2.5 pl-11 pr-4">
              <div class="min-w-0 flex-1">
                <p class="text-sm font-semibold" :class="c.isActive ? '' : 'text-gray-400 line-through'">{{ c.name }} <TrBadges :item="c" /></p>
                <p class="text-xs text-gray-500">{{ c.slug }} · {{ counts[c.id] || 0 }} bài</p>
              </div>
              <button type="button" class="text-xs font-bold" @click="edit(c)">Sửa</button>
              <button type="button" class="text-xs font-bold text-gray-400 hover:text-red-600" @click="remove(c)">Xóa</button>
            </li>
          </ul>
        </li>
      </ul>
    </section>

    <!-- Form -->
    <section class="space-y-3 self-start rounded-xl border border-gray-200 bg-white p-5 shadow-sm lg:sticky lg:top-0">
      <h2 class="font-bold">{{ form.id ? 'Sửa danh mục' : form.parentId ? 'Thêm mục con' : 'Thêm mục mẹ' }}</h2>
      <label class="block"><span class="lbl">Tên danh mục *</span><input v-model="form.name" type="text" maxlength="150" class="field" @input="!form.id && (form.slug = slugify(form.name))" /></label>
      <label class="block"><span class="lbl">Đường dẫn (slug)</span><input v-model="form.slug" type="text" class="field" /></label>
      <label class="block">
        <span class="lbl">Thuộc mục mẹ</span>
        <select v-model="form.parentId" class="field">
          <option :value="null">— Là mục mẹ —</option>
          <option v-for="p in parents.filter((x) => x.id !== form.id)" :key="p.id" :value="p.id">{{ p.name }}</option>
        </select>
      </label>
      <label class="block"><span class="lbl">Mô tả</span><textarea v-model="form.description" rows="2" class="field"></textarea></label>
      <div class="space-y-2 rounded-lg border border-terra-gold/40 bg-terra-paper p-3">
        <p class="text-xs font-bold text-terra-ink">Tên cho trang tiếng Anh / tiếng Nga <span class="font-normal text-gray-500">– để trống thì danh mục không hiện ở ngôn ngữ đó</span></p>
        <input v-model="form.nameEn" type="text" maxlength="150" placeholder="EN – VD: Market news" class="field" />
        <input v-model="form.descriptionEn" type="text" maxlength="500" placeholder="EN – mô tả (không bắt buộc)" class="field" />
        <input v-model="form.nameRu" type="text" maxlength="150" placeholder="RU – VD: Новости рынка" class="field" />
        <input v-model="form.descriptionRu" type="text" maxlength="500" placeholder="RU – mô tả (không bắt buộc)" class="field" />
      </div>
      <label class="block"><span class="lbl">SEO Title</span><input v-model="form.seoTitle" type="text" maxlength="255" class="field" /></label>
      <label class="block"><span class="lbl">Meta Description</span><textarea v-model="form.seoDescription" rows="2" maxlength="300" class="field"></textarea></label>
      <div class="flex items-center gap-4">
        <label class="block"><span class="lbl">Thứ tự</span><input v-model.number="form.sortOrder" type="number" class="field w-24" /></label>
        <label class="mt-5 flex items-center gap-2 text-sm font-semibold"><input v-model="form.isActive" type="checkbox" class="h-4 w-4 accent-terra-red" /> Hiển thị</label>
      </div>
      <div class="flex gap-2 pt-2">
        <button type="button" class="flex-1 rounded bg-terra-red py-2.5 text-sm font-bold text-white" @click="save">Lưu danh mục</button>
        <button v-if="form.id || form.parentId" type="button" class="rounded border px-4 text-sm" @click="edit()">Hủy</button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, h, onMounted, reactive, ref } from 'vue'
import BrandIcon from '@/components/BrandIcon.vue'
import adminApi, { apiMessage } from '@/utils/adminApi'
import { slugify } from '@/utils/slug'
import { useAdminData } from '@/composables/useAdminData'
import { useToast } from '@/composables/useToast'

const toast = useToast()
const { categories, loadCategories } = useAdminData()
const counts = ref({})
const empty = () => ({ id: null, name: '', slug: '', parentId: null, description: '', seoTitle: '', seoDescription: '', sortOrder: 0, isActive: true, nameEn: '', nameRu: '', descriptionEn: '', descriptionRu: '' })

// Nhãn nhỏ cho biết danh mục đã có tên tiếng Anh / tiếng Nga chưa
const TrBadges = (props) =>
  h('span', { class: 'ml-1 inline-flex gap-1 align-middle text-[10px] font-bold' },
    ['En', 'Ru'].map((s) => h('span', { class: ['rounded px-1.5 no-underline', props.item['name' + s] ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-400'], title: props.item['name' + s] || 'Chưa dịch' }, s.toUpperCase())))
TrBadges.props = ['item']
const form = reactive(empty())

const parents = computed(() => categories.value.filter((c) => !c.parentId))
const children = (pid) => categories.value.filter((c) => c.parentId === pid)

const edit = (c = null, parentId = null) => {
  // null từ máy chủ -> chuỗi rỗng để ô nhập hoạt động bình thường
  Object.assign(form, c
    ? { ...empty(), ...c, nameEn: c.nameEn || '', nameRu: c.nameRu || '', descriptionEn: c.descriptionEn || '', descriptionRu: c.descriptionRu || '' }
    : { ...empty(), parentId })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const save = async () => {
  if (!form.name.trim()) return toast.error('Vui lòng nhập tên danh mục.')
  try {
    const { id, ...body } = form
    if (id) await adminApi.put(`/admin/categories/${id}`, body)
    else await adminApi.post('/admin/categories', body)
    toast.success('Đã lưu danh mục')
    await loadCategories(true)
    edit()
  } catch (e) {
    toast.error(apiMessage(e, 'Không lưu được danh mục'))
  }
}

const remove = async (c) => {
  if (!confirm(`Xóa danh mục "${c.name}"? Bài viết trong mục sẽ chuyển về "Chưa phân loại".`)) return
  try {
    await adminApi.delete(`/admin/categories/${c.id}`)
    toast.success('Đã xóa danh mục')
    await loadCategories(true)
  } catch (e) {
    toast.error(apiMessage(e, 'Không xóa được'))
  }
}

onMounted(async () => {
  await loadCategories(true)
  try {
    const res = await adminApi.get('/admin/news')
    const m = {}
    ;(res.data?.data || []).forEach((p) => { if (p.categoryId) m[p.categoryId] = (m[p.categoryId] || 0) + 1 })
    counts.value = m
  } catch { /* bỏ qua */ }
})
</script>

<style scoped>
.field { @apply w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-terra-gold focus:ring-2 focus:ring-terra-gold/30; }
.lbl { @apply mb-1 block text-xs font-bold text-terra-dark; }
</style>
