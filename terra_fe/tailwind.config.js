/** Bảng màu & font theo Brand Guideline Terra Viet Land */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        terra: {
          gold: {
            light: '#f7de7c',
            DEFAULT: '#c0912d',
            dark: '#b27f2c',
            deep: '#8a5f1c',
            100: '#f9e596',
            200: '#faebb0',
            300: '#fcf2cb',
            bg: '#fdf8e5',
            tan: '#d9bd81',
            sand: '#e6d3ab',
            mist: '#f2e9d5'
          },
          red: {
            DEFAULT: '#9a1b1f',
            deep: '#731417',
            night: '#4d0e10',
            soft: '#ae494c',
            blush: '#c27679'
          },
          // Màu gốc
          black: '#000000',
          ink: '#111111',
          dark: '#333333',
          mid: '#6b6b6b',
          gray: '#999999',
          light: '#cccccc',
          paper: '#f6f4f0'
        }
      },
      // ĐÃ ĐỔI SANG FONT SANG MẢNH & ĐỒNG BỘ TOÀN HỆ THỐNG
      // Playfair Display mang lại cảm giác sang trọng, cổ điển cho tiêu đề BĐS
      // Be Vietnam Pro mang lại sự hiện đại, mảnh mai, dễ đọc cho nội dung
      fontFamily: {
        // Tiêu đề: SVN-Days; nội dung: Sitka (theo yêu cầu 11/2026). Font sau dấu phẩy là dự phòng.
        serif: ['"SVN-Days"', '"Playfair Display"', '"Noto Serif"', 'serif'],
        sans: ['"Sitka Brand"', '"Noto Serif"', '"Be Vietnam Pro"', 'Georgia', 'serif'],
        brand: ['"Be Vietnam Pro"', '"Montserrat"', 'sans-serif']
      },
      backgroundImage: {
        'brand-strip': 'linear-gradient(90deg,#e85d04 0%,#9a1b1f 45%,#4d0e10 100%)',
        'gold-sheen': 'linear-gradient(135deg,#f7de7c 0%,#c0912d 55%,#b27f2c 100%)'
      },
      keyframes: {
        'slow-zoom': { '0%': { transform: 'scale(1)' }, '100%': { transform: 'scale(1.08)' } }
      },
      animation: { 'slow-zoom': 'slow-zoom 24s ease-in-out infinite alternate' }
    }
  },
  plugins: []
}
