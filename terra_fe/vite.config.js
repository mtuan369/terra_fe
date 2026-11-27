import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }
  },
  server: {
    proxy: {
      // API (kể cả ảnh/video tại /api/v1/uploads/...). Bỏ header Origin để backend không chặn CORS
      // khi bạn mở web bằng địa chỉ IP trong mạng LAN (ví dụ test trên điện thoại).
      '/api/v1': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq) => proxyReq.removeHeader('origin'))
        }
      },
      // Ảnh cũ lưu dạng '/uploads/...' (không có /api/v1): tự chuyển về đúng địa chỉ của backend
      '/uploads': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        rewrite: (path) => '/api/v1' + path
      }
    }
  }
})
