import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import i18n from './i18n'
import { loadTrackers } from './utils/tracking'
import { loadPublicSettings } from './utils/settings'
import 'aos/dist/aos.css'

const app = createApp(App)
app.use(i18n)
app.use(router)
app.mount('#app')

// Tải cài đặt (hotline, Zalo, mã đo lường) từ trang quản trị rồi nạp GTM / GA4 / Meta Pixel.
// Trước đây hàm loadTrackers có sẵn nhưng chưa bao giờ được gọi -> GA4/GTM không chạy.
loadPublicSettings().then((s) => loadTrackers(s))
