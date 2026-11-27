<template>
  <div class="mx-auto max-w-4xl space-y-6">
    <section v-for="g in groups" :key="g.title" class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 class="mb-1 font-bold">{{ g.title }}</h2>
      <p v-if="g.note" class="mb-4 text-xs text-gray-500">{{ g.note }}</p>
      <div class="grid gap-4 sm:grid-cols-2">
        <label v-for="f in g.fields" :key="f.key" class="block" :class="f.wide ? 'sm:col-span-2' : ''">
          <span class="mb-1 block text-xs font-bold text-terra-dark">{{ f.label }}</span>
          <input v-model="values[f.key]" type="text" :placeholder="f.ph" class="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-terra-gold focus:ring-2 focus:ring-terra-gold/30" />
          <span v-if="f.help" class="mt-1 block text-[11px] text-gray-400">{{ f.help }}</span>
        </label>
      </div>
    </section>

    <div class="sticky bottom-0 flex justify-end border-t bg-gray-50/90 py-3 backdrop-blur">
      <button type="button" :disabled="saving" class="rounded-lg bg-terra-red px-8 py-3 font-bold uppercase tracking-wider text-white shadow disabled:opacity-50" @click="save">{{ saving ? 'Đang lưu...' : 'Lưu cài đặt' }}</button>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import adminApi, { apiMessage } from '@/utils/adminApi'
import { useToast } from '@/composables/useToast'

const toast = useToast()
const values = reactive({})
const saving = ref(false)

const groups = [
  {
    title: 'Thông tin liên hệ',
    note: 'Hiện ở chân trang, nút gọi nhanh, nút Zalo và form. Để trống sẽ dùng giá trị mặc định.',
    fields: [
      { key: 'hotline', label: 'Hotline', ph: '0867036986', help: 'Số liền, không dấu cách' },
      { key: 'zalo', label: 'Số Zalo', ph: '0867036986' },
      { key: 'email', label: 'Email công ty', ph: 'terravietland@gmail.com' },
      { key: 'address', label: 'Địa chỉ', ph: 'Lô 225 Lê Đức Thọ, Phường Quy Nhơn, Gia Lai' },
      { key: 'addressEn', label: 'Địa chỉ (tiếng Anh)', ph: 'Lot 225 Le Duc Tho Street, Quy Nhon Ward, Gia Lai Province, Vietnam', help: 'Hiện ở trang /en. Để trống dùng bản dịch mặc định' },
      { key: 'addressRu', label: 'Địa chỉ (tiếng Nga)', ph: 'Участок 225, ул. Ле Дык Тхо, район Куинён, провинция Зялай, Вьетнам', help: 'Hiện ở trang /ru. Để trống dùng bản dịch mặc định' },
      { key: 'facebook', label: 'Facebook', ph: 'https://www.facebook.com/...' },
      { key: 'youtube', label: 'YouTube', ph: 'https://www.youtube.com/@...' },
      { key: 'tiktok', label: 'TikTok', ph: 'https://www.tiktok.com/@...' }
    ]
  },
  {
    title: 'Nhận thông báo khách mới',
    fields: [{ key: 'notifyEmails', label: 'Email nhận thông báo', ph: 'terravietland@gmail.com, sale1@gmail.com', help: 'Nhiều email cách nhau bằng dấu phẩy', wide: true }]
  },
  {
    title: 'Đo lường & SEO',
    note: 'Mã theo dõi được nạp tự động trên mọi trang (trừ trang quản trị). Nếu đã gắn GA4 bên trong GTM thì KHÔNG điền thêm GA4 để tránh đếm trùng.',
    fields: [
      { key: 'siteUrl', label: 'Tên miền chính', ph: 'https://terravietland.com.vn', help: 'Dùng cho sitemap, canonical, chia sẻ mạng xã hội' },
      { key: 'gtmId', label: 'Google Tag Manager ID', ph: 'GTM-XXXXXXX' },
      { key: 'ga4Id', label: 'Google Analytics 4 ID', ph: 'G-XXXXXXXXXX' },
      { key: 'metaPixelId', label: 'Meta (Facebook) Pixel ID', ph: '1234567890' },
      { key: 'gscProperty', label: 'Thuộc tính Search Console', ph: 'sc-domain:terravietland.com.vn' },
      { key: 'defaultOgImage', label: 'Ảnh chia sẻ mặc định', ph: '/api/v1/uploads/....jpg' },
      { key: 'lookerStudioUrl', label: 'Link nhúng báo cáo Looker Studio', ph: 'https://lookerstudio.google.com/embed/reporting/...', wide: true, help: 'Looker Studio > Chia sẻ > Nhúng báo cáo > copy URL nhúng' }
    ]
  }
]

onMounted(async () => {
  try {
    const res = await adminApi.get('/admin/settings')
    Object.assign(values, res.data?.data || {})
  } catch (e) {
    toast.error(apiMessage(e, 'Không tải được cài đặt'))
  }
})

const save = async () => {
  if (values.hotline && !/^(0|\+84)\d{9}$/.test(values.hotline.replace(/[\s.]/g, ''))) return toast.error('Hotline chưa đúng định dạng.')
  saving.value = true
  try {
    await adminApi.put('/admin/settings', values)
    toast.success('Đã lưu cài đặt. Website cập nhật ở lần tải trang tiếp theo.')
  } catch (e) {
    toast.error(apiMessage(e, 'Không lưu được'))
  } finally {
    saving.value = false
  }
}
</script>
