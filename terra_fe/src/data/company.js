import { reactive } from 'vue'
import { locale, pick } from '@/i18n'

// Thông tin công ty dùng chung toàn site (footer, form, nút gọi nhanh)
// reactive(): khi tải xong "Cài đặt hệ thống" từ máy chủ, mọi nơi hiển thị tự cập nhật
const rawHotline = import.meta.env.VITE_HOTLINE || '0867036986'
const rawZalo = import.meta.env.VITE_ZALO || rawHotline

const pretty = (n) => n.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3')

export const company = reactive({
  name: 'Công ty TNHH Thương mại Dịch vụ Bất động sản Terra Việt Land',
  shortName: 'Terra Việt Land',
  siteUrl: 'https://terravietland.com.vn',
  defaultOgImage: '',
  nameEn: 'Terra Viet Land Real Estate Trading & Services Co., Ltd.',
  nameZh: 'Terra Viet Land 房地产贸易服务有限责任公司',
  address: 'Lô 225 Lê Đức Thọ, Phường Quy Nhơn, tỉnh Gia Lai, Việt Nam',
  addressEn: 'Lot 225 Le Duc Tho Street, Quy Nhon Ward, Gia Lai Province, Vietnam',
  addressZh: '越南嘉莱省归仁坊黎德寿街225号',
  taxCode: '4101689175',
  email: 'terravietland@gmail.com',
  hotline: rawHotline,
  hotlineText: pretty(rawHotline),
  zalo: rawZalo,
  slogan: 'Kết nối con người - Kiến tạo tương lai',
  sloganEn: 'Connecting Values - Shaping The Future',
  sloganZh: '连接价值 – 塑造未来',
  social: {
    facebook: 'https://www.facebook.com/TerraVietLand',
    youtube: 'https://www.youtube.com/@TerraVietLandTV',
    tiktok: 'https://www.tiktok.com/@terravietland'
  }
})

/** Áp dụng cài đặt lấy từ trang quản trị (bỏ qua giá trị trống) */
export function applySettings(s = {}) {
  const digits = (v) => (v || '').replace(/[^\d+]/g, '')
  if (digits(s.hotline)) {
    company.hotline = digits(s.hotline)
    company.hotlineText = pretty(company.hotline)
  }
  if (digits(s.zalo)) company.zalo = digits(s.zalo)
  if (s.email) company.email = s.email
  if (s.address) company.address = s.address
  if (s.addressEn) company.addressEn = s.addressEn
  if (s.addressZh) company.addressZh = s.addressZh
  if (s.facebook) company.social.facebook = s.facebook
  if (s.youtube) company.social.youtube = s.youtube
  if (s.tiktok) company.social.tiktok = s.tiktok
  if (s.siteUrl) company.siteUrl = s.siteUrl.replace(/\/+$/, '')
  if (s.defaultOgImage) company.defaultOgImage = s.defaultOgImage
}

// Nội dung từ Brand Guideline (TERRA_VIET_LAND.pdf)
const brandVi = {
  meaning:
    'Logo Terra Viet Land không chỉ là biểu tượng của một thương hiệu Bất động sản hiện đại, mà còn là cam kết đồng hành bền vững giữa Con người - Khách hàng - Sản phẩm - Cộng đồng, được kiến tạo bằng tư duy khác biệt và phương pháp quản trị thông minh, sáng tạo.',
  promise:
    'Hơn cả một thương hiệu Bất động sản, chúng tôi là người kiến tạo giá trị sống, kết nối niềm tin và dẫn lối cho tương lai.',
  values: [
    { icon: 'shield', title: 'Uy tín', tail: 'là nền tảng' },
    { icon: 'diamond', title: 'Giá trị thật', tail: 'là mục tiêu' },
    { icon: 'target', title: 'Khách hàng', tail: 'là trung tâm' },
    { icon: 'bulb', title: 'Sáng tạo', tail: 'là động lực' },
    { icon: 'community', title: 'Cộng đồng', tail: 'là sứ mệnh' }
  ],
  pillars: [
    {
      title: 'Con người',
      items: [
        'Con người là trung tâm',
        'Đội ngũ chuyên nghiệp, tư duy đổi mới',
        'Môi trường minh bạch, trách nhiệm, phát triển lâu dài',
        'Đồng hành cùng nhân sự, đối tác và cộng đồng'
      ]
    },
    {
      title: 'Khách hàng',
      items: ['Khách hàng là người đồng hành', 'Thấu hiểu – Uy tín – Cam kết', 'Mang lại giá trị thật']
    },
    {
      title: 'Sản phẩm',
      items: [
        'Chuyên tâm lựa chọn và phát triển sản phẩm',
        'Pháp lý minh bạch',
        'Giá trị vượt trội với 4 tiêu chí: giá trị thực, tiềm năng dài hạn, chất lượng sống, tính bền vững'
      ]
    },
    {
      title: 'Cộng đồng',
      items: ['Kiến tạo cộng đồng sống văn minh, thịnh vượng và những giá trị bền vững cho tương lai']
    }
  ],
  mindset: [
    { title: 'Tư duy đổi mới', text: 'Không ngừng học hỏi, cập nhật xu hướng, tạo ra giải pháp khác biệt.' },
    {
      title: 'Chiến lược linh hoạt',
      text: 'Áp dụng mô hình quản lý hiện đại, thích nghi nhanh với thị trường, chủ động trước thay đổi.'
    },
    { title: 'Hành động tiên phong', text: 'Dám nghĩ khác – làm khác – dám khác biệt để đi đầu và dẫn dắt.' },
    {
      title: 'Sáng tạo trong quản trị',
      text: 'Ứng dụng công nghệ, số hóa quy trình, phát triển hệ sinh thái BĐS chuyên nghiệp, hiện đại và toàn diện.'
    }
  ],
  journey: ['Kết nối con người', 'Đồng hành cùng khách hàng', 'Chọn lọc sản phẩm giá trị', 'Phát triển cộng đồng', 'Kiến tạo tương lai']
}

// Bản tiếng Anh / tiếng Trung của nội dung thương hiệu
const brandEn = {
  meaning:
    'The Terra Viet Land logo is more than the symbol of a modern real estate brand. It is a commitment to a lasting partnership between People – Customers – Products – Community, built on a different way of thinking and on smart, creative management.',
  promise:
    'More than a real estate brand, we create living value, build trust and lead the way to the future.',
  values: [
    { icon: 'shield', title: 'Reputation', tail: 'is our foundation' },
    { icon: 'diamond', title: 'Real value', tail: 'is our goal' },
    { icon: 'target', title: 'Customers', tail: 'are our focus' },
    { icon: 'bulb', title: 'Creativity', tail: 'is our drive' },
    { icon: 'community', title: 'Community', tail: 'is our mission' }
  ],
  pillars: [
    {
      title: 'People',
      items: [
        'People are at the centre',
        'A professional team with an innovative mindset',
        'A transparent, responsible environment built for long-term growth',
        'Growing together with our staff, partners and community'
      ]
    },
    {
      title: 'Customers',
      items: ['Customers are our companions', 'Understanding – Reliability – Commitment', 'Delivering real value']
    },
    {
      title: 'Products',
      items: [
        'Carefully selecting and developing every product',
        'Transparent legal status',
        'Outstanding value based on 4 criteria: real value, long-term potential, quality of living, sustainability'
      ]
    },
    {
      title: 'Community',
      items: ['Building a civilised, prosperous community and sustainable values for the future']
    }
  ],
  mindset: [
    { title: 'Innovative thinking', text: 'Constantly learning, following trends and creating distinctive solutions.' },
    { title: 'Flexible strategy', text: 'Modern management models, fast adaptation to the market and a proactive response to change.' },
    { title: 'Pioneering action', text: 'Daring to think differently, act differently and stand out in order to lead.' },
    { title: 'Creative management', text: 'Applying technology and digital processes to build a professional, modern and complete real estate ecosystem.' }
  ],
  journey: ['Connecting people', 'Standing by our customers', 'Selecting valuable products', 'Developing the community', 'Shaping the future']
}

const brandZh = {
  "meaning": "Terra Viet Land 标志不仅是现代房地产品牌的象征，更是“人 – 客户 – 产品 – 社区”之间长期合作的承诺，以与众不同的思维和智能、创新的管理方式打造。",
  "promise": "不止是房地产品牌，我们创造生活价值，连接信任，引领未来。",
  "values": [
    {
      "icon": "shield",
      "title": "信誉",
      "tail": "是我们的根基"
    },
    {
      "icon": "diamond",
      "title": "真实价值",
      "tail": "是我们的目标"
    },
    {
      "icon": "target",
      "title": "客户",
      "tail": "是我们的中心"
    },
    {
      "icon": "bulb",
      "title": "创新",
      "tail": "是我们的动力"
    },
    {
      "icon": "community",
      "title": "社区",
      "tail": "是我们的使命"
    }
  ],
  "pillars": [
    {
      "title": "人",
      "items": [
        "以人为本",
        "专业团队，创新思维",
        "透明、负责、着眼长远发展的环境",
        "与员工、合作伙伴和社区共同成长"
      ]
    },
    {
      "title": "客户",
      "items": [
        "客户是我们的同行者",
        "理解 – 可靠 – 承诺",
        "创造真实价值"
      ]
    },
    {
      "title": "产品",
      "items": [
        "精心甄选和开发每一个产品",
        "法律透明",
        "基于4项标准的卓越价值：真实价值、长期潜力、居住品质、可持续性"
      ]
    },
    {
      "title": "社区",
      "items": [
        "建设文明、繁荣的社区，为未来创造可持续价值"
      ]
    }
  ],
  "mindset": [
    {
      "title": "创新思维",
      "text": "持续学习，紧跟趋势，创造独特解决方案。"
    },
    {
      "title": "灵活战略",
      "text": "现代管理模式，快速适应市场，主动应对变化。"
    },
    {
      "title": "先锋行动",
      "text": "敢于不同的思考、不同的行动，脱颖而出，引领市场。"
    },
    {
      "title": "创新管理",
      "text": "运用科技和数字化流程，打造专业、现代、完整的房地产生态系统。"
    }
  ],
  "journey": [
    "连接人与人",
    "与客户同行",
    "甄选优质产品",
    "发展社区",
    "塑造未来"
  ]
}

const brandI18n = { vi: brandVi, en: brandEn, zh: brandZh }

/** brand luôn trả về nội dung đúng ngôn ngữ đang chọn (getter nên dùng trực tiếp trong template được) */
export const brand = new Proxy({}, { get: (_, k) => pick(brandI18n)[k] })

/** Tên / địa chỉ / khẩu hiệu công ty theo ngôn ngữ */
export const companyText = (field) => {
  if (locale.value === 'vi') return company[field]
  const v = company[field + (locale.value === 'en' ? 'En' : 'Zh')]
  return v || company[field]
}
