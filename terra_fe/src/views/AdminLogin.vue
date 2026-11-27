<template>
  <div class="min-h-screen flex items-center justify-center bg-terra-ink px-4">
    <div class="w-full max-w-md bg-white p-8 rounded-sm shadow-2xl border-t-4 border-terra-red">
      <div class="text-center mb-8">
        <img src="@/assets/LOGO.png" alt="Terra Viet Land" class="h-16 mx-auto mb-4" />
        <h1 class="text-xl font-serif font-bold text-terra-ink uppercase tracking-widest">Hệ Thống Quản Trị</h1>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-5" novalidate>
        <p v-if="expired" class="text-sm bg-terra-gold-bg text-terra-dark px-3 py-2 rounded-sm border border-terra-gold/50">
          Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.
        </p>

        <div>
          <label for="admin-user" class="block text-sm font-semibold text-terra-dark mb-1">Tài khoản</label>
          <input id="admin-user" v-model="form.username" type="text" autocomplete="username" autofocus class="w-full px-4 py-3 border border-terra-gold/50 rounded-sm focus:outline-none focus:border-terra-red focus:ring-1 focus:ring-terra-red transition-colors" />
        </div>
        <div>
          <label for="admin-pass" class="block text-sm font-semibold text-terra-dark mb-1">Mật khẩu</label>
          <input id="admin-pass" v-model="form.password" type="password" autocomplete="current-password" class="w-full px-4 py-3 border border-terra-gold/50 rounded-sm focus:outline-none focus:border-terra-red focus:ring-1 focus:ring-terra-red transition-colors" />
        </div>

        <p v-if="errorMsg" role="alert" class="text-terra-red text-sm bg-terra-red/10 px-3 py-2 rounded-sm border border-terra-red/30">{{ errorMsg }}</p>

        <button type="submit" :disabled="loading" class="w-full bg-terra-red text-white font-bold uppercase tracking-widest py-4 rounded-sm hover:bg-terra-red-deep transition-colors disabled:opacity-50 mt-4 shadow-lg">
          {{ loading ? 'Đang xác thực...' : 'Đăng Nhập' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import adminApi, { apiMessage, setAdminToken } from '@/utils/adminApi'

const router = useRouter()
const route = useRoute()
const form = reactive({ username: '', password: '' })
const errorMsg = ref('')
const loading = ref(false)
const expired = computed(() => route.query.expired === '1')

const handleLogin = async () => {
  errorMsg.value = ''
  const username = form.username.trim()
  if (!username || !form.password) {
    errorMsg.value = 'Vui lòng nhập tài khoản và mật khẩu.'
    return
  }
  loading.value = true
  try {
    const res = await adminApi.post('/auth/login', { username, password: form.password })
    const token = res.data?.data
    if (!token || typeof token !== 'string') {
      errorMsg.value = 'Phản hồi đăng nhập không hợp lệ. Hãy cập nhật backend bản mới nhất.'
      return
    }
    setAdminToken(token)
    router.push('/admin/dashboard')
  } catch (err) {
    errorMsg.value = apiMessage(err, 'Đăng nhập thất bại.')
  } finally {
    loading.value = false
  }
}
</script>
