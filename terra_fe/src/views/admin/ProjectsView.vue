<template>
  <div class="mx-auto max-w-7xl space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <p class="text-sm text-terra-mid">Mỗi dự án có bài tổng quan, bảng giá, kho ảnh, tài liệu, SEO và tin tức riêng.</p>
      <button type="button" class="rounded bg-terra-red px-4 py-2 text-sm font-bold text-white" @click="createOpen = true">+ Thêm dự án</button>
    </div>

    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <router-link v-for="p in projects" :key="p.projectCode" :to="`/admin/projects/${p.projectCode}`"
        class="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:border-terra-gold hover:shadow-md" :class="p.isActive === false ? 'opacity-60' : ''">
        <div class="relative aspect-[16/9] bg-gray-100">
          <img v-if="p.imagePath" :src="assetUrl(p.imagePath)" :alt="p.imageAlt || p.projectName" class="h-full w-full object-cover" />
          <div v-else class="flex h-full items-center justify-center bg-gradient-to-br from-terra-ink to-terra-red-night text-terra-gold-light"><BrandIcon name="building" :size="44" /></div>
          <span v-if="p.isActive === false" class="absolute left-3 top-3 rounded bg-gray-800 px-2 py-0.5 text-xs font-bold text-white">Đang ẩn</span>
        </div>
        <div class="p-4">
          <p class="font-serif text-lg font-bold group-hover:text-terra-red">{{ p.projectName }}</p>
          <p class="text-xs text-gray-500">{{ p.pagePath || 'Chưa có trang' }} · Mã: {{ p.projectCode }}</p>
          <div class="mt-3 flex flex-wrap gap-1.5 text-[11px] font-bold">
            <span class="rounded-full px-2 py-0.5" :class="p.overviewHtml ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'">{{ p.overviewHtml ? '✓ Bài tổng quan' : 'Chưa có bài tổng quan' }}</span>
            <span class="rounded-full px-2 py-0.5" :class="p.seoTitle && p.seoDescription ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'">{{ p.seoTitle && p.seoDescription ? '✓ SEO' : 'Thiếu SEO' }}</span>
          </div>
        </div>
      </router-link>
    </div>

    <AdminModal v-model="createOpen" title="Thêm dự án mới" size="md">
      <div class="space-y-3">
        <label class="block"><span class="lbl">Tên dự án *</span><input v-model="nw.projectName" type="text" class="field" placeholder="VD: Grand Center Quy Nhơn" @input="autoCode" /></label>
        <label class="block"><span class="lbl">Mã dự án * <em class="font-normal text-gray-400">(không dấu, không khoảng trắng)</em></span><input v-model="nw.projectCode" type="text" class="field" placeholder="GrandCenter" /></label>
        <label class="block"><span class="lbl">Đường dẫn trang <em class="font-normal text-gray-400">(nếu đã có trang trên web)</em></span><input v-model="nw.pagePath" type="text" class="field" placeholder="/grand-center" /></label>
        <p class="rounded bg-terra-gold-bg p-3 text-xs text-terra-dark">Lưu ý: dự án mới nhận được khách đăng ký, ảnh, bảng giá và tin tức ngay. Riêng trang giới thiệu trên website cần lập trình viên tạo giao diện.</p>
      </div>
      <template #footer>
        <button type="button" class="rounded border px-4 py-2 text-sm" @click="createOpen = false">Hủy</button>
        <button type="button" class="rounded bg-terra-red px-5 py-2 text-sm font-bold text-white" @click="create">Tạo dự án</button>
      </template>
    </AdminModal>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import BrandIcon from '@/components/BrandIcon.vue'
import AdminModal from '@/components/admin/AdminModal.vue'
import adminApi, { apiMessage } from '@/utils/adminApi'
import { assetUrl } from '@/utils/assets'
import { useAdminData } from '@/composables/useAdminData'
import { useToast } from '@/composables/useToast'

const router = useRouter()
const toast = useToast()
const { projects, loadProjects } = useAdminData()
const createOpen = ref(false)
const nw = reactive({ projectName: '', projectCode: '', pagePath: '' })

const autoCode = () => {
  nw.projectCode = nw.projectName.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd')
    .replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join('').slice(0, 50)
}

const create = async () => {
  try {
    const res = await adminApi.post('/admin/projects', { ...nw, isActive: true })
    toast.success('Đã tạo dự án')
    createOpen.value = false
    await loadProjects(true)
    router.push(`/admin/projects/${res.data.data.projectCode}`)
  } catch (e) {
    toast.error(apiMessage(e, 'Không tạo được dự án'))
  }
}

onMounted(() => loadProjects(true))
</script>

<style scoped>
.field { @apply w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-terra-gold focus:ring-2 focus:ring-terra-gold/30; }
.lbl { @apply mb-1 block text-xs font-bold text-terra-dark; }
</style>
