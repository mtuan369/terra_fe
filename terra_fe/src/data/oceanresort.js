export const oceanresort = {
  code: 'OceanResort',
  name: 'The Ocean Resort Quy Nhơn',
  tagline: 'Tổ hợp nghỉ dưỡng biển sang trọng bậc nhất Nhơn Hội',
  heroLine: 'Biệt thự biển 5 sao giữa thiên đường nghỉ dưỡng',
  intro:
    'The Ocean Resort Quy Nhơn là tổ hợp nghỉ dưỡng bên bờ biển nguyên sơ Nhơn Hội do VinaLiving (thành viên VinaCapital) phát triển, quy mô 21,96ha gồm 290 biệt thự nghỉ dưỡng, 80 căn hộ khách sạn The Suites và 8 shophouse. Dự án đã hoàn thiện, sẵn sàng khai thác, do Fusion quản lý vận hành theo tiêu chuẩn 5 sao.',
  facts: [
    { value: '21,96 ha', label: 'quy mô dự án' },
    { value: '290', label: 'biệt thự nghỉ dưỡng' },
    { value: '6', label: 'dòng biệt thự 2 – 4PN' },
    { value: '5 sao', label: 'vận hành bởi Fusion' }
  ],
  overview: [
    ['Tên dự án', 'The Ocean Resort Quy Nhơn (The Ocean Villas)'],
    ['Vị trí', 'Bãi biển Nhơn Lý - Cát Tiến, Khu kinh tế Nhơn Hội, Gia Lai'],
    ['Đơn vị phát triển', 'VinaLiving – thành viên Tập đoàn VinaCapital'],
    ['Quản lý vận hành', 'Fusion – tiêu chuẩn cao cấp 5 sao'],
    ['Quy mô', '21,96ha, mật độ xây dựng 22%: 290 biệt thự, 80 căn hộ khách sạn (The Suites), 8 shophouse'],
    ['Loại hình', '6 dòng biệt thự: Courtyard, Courtyard Pool (2PN), Garden, Garden Pool, Deluxe Pool (3PN), Beachfront (4PN)'],
    ['Diện tích đất', '225 m² – 600 m²'],
    ['Tình trạng', 'Đã hoàn thiện, sẵn sàng đưa vào khai thác'],
    ['Pháp lý', 'Sổ hồng lâu dài'],
    ['Giá tham khảo', 'Từ 8.7 tỷ/căn']
  ],
  // 6 dòng biệt thự theo web chủ đầu tư theoceanresortquynhon.vn (ảnh: public/images/units/oceanresort/<key>)
  products: [
    { key: 'courtyard', title: 'Courtyard Villa – 2PN', area: 'Đất 225 m² · sàn 115 m²', price: 'Từ 8.7 tỷ', pdf: '/docs/oceanresort/mat-bang-courtyard-villa-2pn.pdf' },
    { key: 'courtyard-pool', title: 'Courtyard Pool Villa – 2PN', area: 'Đất 225 m² · sàn 115 m²', price: 'Liên hệ', pdf: '/docs/oceanresort/mat-bang-courtyard-pool-villa-2pn.pdf' },
    { key: 'garden', title: 'Garden Villa – 3PN', area: 'Đất 240 m² · sàn 176 m²', price: 'Liên hệ', pdf: '/docs/oceanresort/mat-bang-garden-villa-3pn.pdf' },
    { key: 'garden-pool', title: 'Garden Pool Villa – 3PN', area: 'Đất 240 m² · sàn 176 m²', price: 'Liên hệ', pdf: '/docs/oceanresort/mat-bang-garden-pool-villa-3pn.pdf' },
    { key: 'deluxe-pool', title: 'Deluxe Pool Villa – 3PN', area: 'Đất 312,5 m² · sàn 226 m²', price: 'Liên hệ', pdf: '/docs/oceanresort/mat-bang-deluxe-pool-villa-3pn.pdf' },
    { key: 'beachfront', title: 'Beachfront Villa – 4PN', area: 'Đất 564 – 600 m² · sàn 336 m²', price: 'Liên hệ', pdf: '/docs/oceanresort/mat-bang-beachfront-villa-4pn.pdf' }
  ],
  productOptions: ['Courtyard Villa 2PN', 'Courtyard Pool Villa 2PN', 'Garden Villa 3PN', 'Garden Pool Villa 3PN', 'Deluxe Pool Villa 3PN', 'Beachfront Villa 4PN'],
  location: {
    lead:
      'The Ocean Resort Quy Nhơn tọa lạc trên bãi biển Nhơn Lý - Cát Tiến, một trong những bãi biển đẹp nhất Việt Nam, thuộc Khu kinh tế Nhơn Hội. Dự án kết nối thuận tiện đến sân bay Phù Cát, trung tâm Quy Nhơn và các điểm du lịch nổi tiếng.',
    streets: ['Nhơn Lý', 'Cát Tiến', 'Khu kinh tế Nhơn Hội'],
    distances: [
      { place: 'Bãi biển Nhơn Lý – Cát Tiến', time: 'Ngay trước dự án' },
      { place: 'Chùa Ông Núi, sân golf', time: '5 phút' },
      { place: 'Bãi biển Kỳ Co', time: '10 phút' },
      { place: 'Trung tâm Quy Nhơn', time: '25 phút' },
      { place: 'Sân bay Phù Cát', time: '25 phút' }
    ],
    advantages: [
      { title: 'Bãi biển đẹp nhất', text: 'Tọa lạc trên bãi biển Nhơn Lý - Cát Tiến hoang sơ, nước trong xanh.' },
      { title: 'Quy hoạch bài bản', text: 'Khu kinh tế Nhơn Hội với hạ tầng đồng bộ, tiềm năng phát triển lớn.' },
      { title: 'Thương hiệu Fusion', text: 'Quản lý vận hành bởi Fusion - thương hiệu nghỉ dưỡng 5 sao quốc tế.' },
      { title: 'Tiện ích đẳng cấp', text: 'Hơn 30 tiện ích nội khu: spa, nhà hàng, bể bơi, câu lạc bộ bãi biển...' },
      { title: 'Cơ hội đầu tư', text: 'Du lịch Quy Nhơn phát triển, nhu cầu nghỉ dưỡng cao cấp tăng.' }
    ]
  },
  amenities: {
    inside: [
      'Bể bơi riêng từng biệt thự',
      'Spa cao cấp',
      'Nhà hàng 5 sao',
      'Beach club',
      'Phòng gym',
      'Khu vui chơi trẻ em',
      'Công viên nhiệt đới',
      'Đường dạo bộ ven biển',
      'Quầy bar',
      'Dịch vụ quản lý cho thuê'
    ],
    outside: [
      'Bãi biển Nhơn Lý',
      'Khu du lịch Phương Mai',
      'Eo Gió',
      'Kỳ Co',
      'Trung tâm Quy Nhơn'
    ]
  },
  faq: [
    { q: 'The Ocean Resort ở đâu?', a: 'Dự án tọa lạc tại bãi biển Nhơn Lý - Cát Tiến, Khu kinh tế Nhơn Hội, Gia Lai.' },
    { q: 'Dự án có loại sản phẩm nào?', a: '6 dòng biệt thự: Courtyard Villa và Courtyard Pool Villa 2PN (đất 225 m²), Garden Villa và Garden Pool Villa 3PN (240 m²), Deluxe Pool Villa 3PN (312,5 m²), Beachfront Villa 4PN (564 – 600 m²). Ngoài ra có 80 căn hộ khách sạn The Suites.' },
    { q: 'Chủ đầu tư là ai?', a: 'Dự án do VinaLiving (thành viên Tập đoàn VinaCapital) phát triển, Fusion quản lý vận hành theo tiêu chuẩn 5 sao.' },
    { q: 'Giá bán tham khảo?', a: 'Giá từ 8.7 tỷ/căn cho biệt thự 2PN. Liên hệ để nhận bảng giá chi tiết.' }
  ],
  // Chữ giao diện riêng của trang
  ui: {
    seoTitle: 'The Ocean Resort Quy Nhơn – Biệt thự biển 5 sao | Terra Việt Land',
    seoDesc: 'The Ocean Resort Quy Nhơn của VinaLiving: 21,96ha, 290 biệt thự biển 2–4PN, vận hành Fusion 5 sao. Xem mặt bằng, ảnh từng dòng biệt thự và bảng giá.',
    heroAlt: 'Phối cảnh The Ocean Resort Quy Nhơn',
    ctaPrice: 'Nhận bảng giá tham khảo',
    galleryTitle: 'Thư viện hình ảnh',
    gallerySub: 'Khám phá không gian nghỉ dưỡng đẳng cấp 5 sao tại The Ocean Resort.',
    gallery: ['Phối cảnh The Ocean Resort'],
    priceTitle: 'Các dòng biệt thự The Ocean Resort',
    area: 'Diện tích',
    plan: 'Tải mặt bằng (PDF)',
    priceFrom: 'Giá tham khảo từ',
    getDetailPrice: 'Nhận bảng giá chi tiết',
    overviewTitle: 'Tổng quan dự án',
    faqTitle: 'Hỏi đáp về dự án',
    formTitle: 'Đăng ký nhận giá',
    formSub: 'Để lại thông tin, chuyên viên sẽ gửi bảng giá và chính sách mới nhất.',
    hotline: 'Hotline hỗ trợ:'
  }
}

// ---------------- BẢN DỊCH ----------------
export const oceanresortI18n = {
  en: {
    name: 'The Ocean Resort Quy Nhon',
    tagline: 'The most luxurious beach resort complex in Nhon Hoi',
    heroLine: '5-star beach villas in a resort paradise',
    intro:
      'The Ocean Resort Quy Nhon is a beachfront resort complex on unspoiled Nhon Hoi beach, developed by VinaLiving (a VinaCapital member). Its 21.96 ha include 290 resort villas, 80 hotel apartments (The Suites) and 8 shophouses. Completed and ready for operation, it is managed by Fusion to 5-star standards.',
    facts: [{ value: '21.96 ha', label: 'project area' }, { label: 'resort villas' }, { label: 'villa types, 2 – 4BR' }, { value: '5-star', label: 'operated by Fusion' }],
    overview: [
      ['Project name', 'The Ocean Resort Quy Nhon (The Ocean Villas)'],
      ['Location', 'Nhon Ly - Cat Tien beach, Nhon Hoi Economic Zone, Gia Lai'],
      ['Developer', 'VinaLiving – a member of VinaCapital'],
      ['Operator', 'Fusion – 5-star standard'],
      ['Scale', '21.96 ha, 22% density: 290 villas, 80 hotel apartments (The Suites), 8 shophouses'],
      ['Type', '6 villa types: Courtyard, Courtyard Pool (2BR), Garden, Garden Pool, Deluxe Pool (3BR), Beachfront (4BR)'],
      ['Land area', '225 m² – 600 m²'],
      ['Status', 'Completed, ready for operation'],
      ['Legal status', 'Long-term pink book (title certificate)'],
      ['Reference price', 'From VND 8.7bn per villa']
    ],
    products: [
      { title: 'Courtyard Villa – 2BR', area: 'Land 225 m² · floor 115 m²', price: 'From VND 8.7bn' },
      { title: 'Courtyard Pool Villa – 2BR', area: 'Land 225 m² · floor 115 m²', price: 'On request' },
      { title: 'Garden Villa – 3BR', area: 'Land 240 m² · floor 176 m²', price: 'On request' },
      { title: 'Garden Pool Villa – 3BR', area: 'Land 240 m² · floor 176 m²', price: 'On request' },
      { title: 'Deluxe Pool Villa – 3BR', area: 'Land 312.5 m² · floor 226 m²', price: 'On request' },
      { title: 'Beachfront Villa – 4BR', area: 'Land 564 – 600 m² · floor 336 m²', price: 'On request' }
    ],
    productOptions: ['Courtyard Villa 2BR', 'Courtyard Pool Villa 2BR', 'Garden Villa 3BR', 'Garden Pool Villa 3BR', 'Deluxe Pool Villa 3BR', 'Beachfront Villa 4BR'],
    location: {
      lead:
        'The Ocean Resort Quy Nhon lies on Nhon Ly - Cat Tien beach, one of the most beautiful beaches in Vietnam, in the Nhon Hoi Economic Zone, with easy access to Phu Cat Airport, central Quy Nhon and famous attractions.',
      streets: ['Nhon Ly', 'Cat Tien', 'Nhon Hoi Economic Zone'],
      distances: [
        { place: 'Nhon Ly – Cat Tien beach', time: 'Right in front' },
        { place: 'Ong Nui Pagoda, golf course', time: '5 min' },
        { place: 'Ky Co beach', time: '10 min' },
        { place: 'Quy Nhon city centre', time: '25 min' },
        { place: 'Phu Cat Airport', time: '25 min' }
      ],
      advantages: [
        { title: 'The most beautiful beach', text: 'On the unspoiled Nhon Ly - Cat Tien beach with crystal-clear water.' },
        { title: 'Well-planned area', text: 'Nhon Hoi Economic Zone has complete infrastructure and great growth potential.' },
        { title: 'Fusion brand', text: 'Operated by Fusion, an international 5-star resort brand.' },
        { title: 'Premium amenities', text: 'More than 30 on-site amenities: spa, restaurants, pools, beach club and more.' },
        { title: 'Investment opportunity', text: 'Quy Nhon tourism is growing and demand for luxury resorts is rising.' }
      ]
    },
    amenities: {
      inside: ['Private pool in every villa', 'Premium spa', '5-star restaurant', 'Beach club', 'Gym', 'Children’s playground', 'Tropical park', 'Seaside promenade', 'Bar', 'Rental management service'],
      outside: ['Nhon Ly beach', 'Phuong Mai tourist area', 'Eo Gio', 'Ky Co', 'Quy Nhon city centre']
    },
    faq: [
      { q: 'Where is The Ocean Resort?', a: 'The project is on Nhon Ly - Cat Tien beach, Nhon Hoi Economic Zone, Gia Lai.' },
      { q: 'What products are available?', a: '6 villa types: Courtyard and Courtyard Pool Villa 2BR (225 m² land), Garden and Garden Pool Villa 3BR (240 m²), Deluxe Pool Villa 3BR (312.5 m²) and Beachfront Villa 4BR (564 – 600 m²), plus 80 hotel apartments (The Suites).' },
      { q: 'Who is the developer?', a: 'Developed by VinaLiving (a VinaCapital member) and operated by Fusion to 5-star standards.' },
      { q: 'What is the reference price?', a: 'From VND 8.7 billion for a 2-bedroom villa. Contact us for the detailed price list.' }
    ],
    ui: {
      seoTitle: 'The Ocean Resort Quy Nhon – 5-Star Beach Villas | Terra Viet Land',
      seoDesc: 'The Ocean Resort Quy Nhon by VinaLiving: 21.96 ha, 290 beach villas (2–4BR) operated by Fusion. Floor plans, photos of every villa type and prices.',
      heroAlt: 'The Ocean Resort Quy Nhon perspective',
      ctaPrice: 'Get reference price list',
      galleryTitle: 'Image gallery',
      gallerySub: 'Discover the 5-star resort spaces of The Ocean Resort.',
      gallery: ['The Ocean Resort perspective'],
      priceTitle: 'The Ocean Resort villa types',
      area: 'Area',
      plan: 'Download floor plan (PDF)',
      priceFrom: 'Reference price',
      getDetailPrice: 'Get detailed price list',
      overviewTitle: 'Project overview',
      faqTitle: 'Project FAQ',
      formTitle: 'Get the price list',
      formSub: 'Leave your details and a consultant will send you the latest price list and sales policy.',
      hotline: 'Support hotline:'
    }
  },
  zh: {
    "name": "The Ocean Resort 归仁",
    "tagline": "仁会最奢华的海滨度假综合体",
    "heroLine": "度假天堂中的五星级海滨别墅",
    "intro": "The Ocean Resort 归仁是由 VinaLiving（VinaCapital 成员）开发、位于仁会原生态海滩的度假综合体，占地21.96公顷，包括290栋度假别墅、80套酒店公寓（The Suites）和8间商铺。项目已竣工并投入运营，由 Fusion 按五星级标准管理。",
    "facts": [
      {
        "value": "21.96 公顷",
        "label": "项目面积"
      },
      {
        "label": "度假别墅"
      },
      {
        "label": "种别墅类型（2–4居）"
      },
      {
        "value": "五星级",
        "label": "Fusion 运营"
      }
    ],
    "overview": [
      [
        "项目名称",
        "The Ocean Resort 归仁（The Ocean Villas）"
      ],
      [
        "位置",
        "嘉莱省仁会经济区仁里 – 吉先海滩"
      ],
      [
        "开发商",
        "VinaLiving – VinaCapital 集团成员"
      ],
      [
        "运营管理",
        "Fusion – 五星级标准"
      ],
      [
        "规模",
        "21.96公顷，建筑密度22%：290栋别墅、80套酒店公寓（The Suites）、8间商铺"
      ],
      [
        "类型",
        "6种别墅：Courtyard、Courtyard Pool（2居）、Garden、Garden Pool、Deluxe Pool（3居）、Beachfront（4居）"
      ],
      [
        "土地面积",
        "225 m² – 600 m²"
      ],
      [
        "现状",
        "已竣工，可投入运营"
      ],
      [
        "法律状况",
        "长期粉红本（产权证）"
      ],
      [
        "参考价格",
        "每栋87亿越南盾起"
      ]
    ],
    "products": [
      {
        "title": "Courtyard Villa – 两居",
        "area": "土地 225 m² · 建筑 115 m²",
        "price": "87亿越南盾起"
      },
      {
        "title": "Courtyard Pool Villa – 两居",
        "area": "土地 225 m² · 建筑 115 m²",
        "price": "请咨询"
      },
      {
        "title": "Garden Villa – 三居",
        "area": "土地 240 m² · 建筑 176 m²",
        "price": "请咨询"
      },
      {
        "title": "Garden Pool Villa – 三居",
        "area": "土地 240 m² · 建筑 176 m²",
        "price": "请咨询"
      },
      {
        "title": "Deluxe Pool Villa – 三居",
        "area": "土地 312.5 m² · 建筑 226 m²",
        "price": "请咨询"
      },
      {
        "title": "Beachfront Villa – 四居",
        "area": "土地 564 – 600 m² · 建筑 336 m²",
        "price": "请咨询"
      }
    ],
    "productOptions": [
      "Courtyard Villa 两居",
      "Courtyard Pool Villa 两居",
      "Garden Villa 三居",
      "Garden Pool Villa 三居",
      "Deluxe Pool Villa 三居",
      "Beachfront Villa 四居"
    ],
    "location": {
      "lead": "The Ocean Resort 归仁位于越南最美海滩之一的仁里 – 吉先海滩，地处仁会经济区，可便捷前往符吉机场、归仁市中心及著名景点。",
      "streets": [
        "仁里",
        "吉先",
        "仁会经济区"
      ],
      "distances": [
        {
          "place": "仁里 – 吉先海滩",
          "time": "就在门前"
        },
        {
          "place": "翁山寺、高尔夫球场",
          "time": "5分钟"
        },
        {
          "place": "奇谷海滩",
          "time": "10分钟"
        },
        {
          "place": "归仁市中心",
          "time": "25分钟"
        },
        {
          "place": "符吉机场",
          "time": "25分钟"
        }
      ],
      "advantages": [
        {
          "title": "最美海滩",
          "text": "坐落于原生态的仁里 – 吉先海滩，海水清澈见底。"
        },
        {
          "title": "规划完善",
          "text": "仁会经济区基础设施完备，发展潜力巨大。"
        },
        {
          "title": "Fusion 品牌",
          "text": "由国际五星级度假品牌 Fusion 运营。"
        },
        {
          "title": "高端配套",
          "text": "超过30项内部配套：水疗、餐厅、泳池、海滩俱乐部等。"
        },
        {
          "title": "投资机会",
          "text": "归仁旅游业蓬勃发展，高端度假需求持续上升。"
        }
      ]
    },
    "amenities": {
      "inside": [
        "每栋别墅配私人泳池",
        "高端水疗",
        "五星级餐厅",
        "海滩俱乐部",
        "健身房",
        "儿童游乐区",
        "热带公园",
        "海滨步道",
        "酒吧",
        "租赁托管服务"
      ],
      "outside": [
        "仁里海滩",
        "凤梅旅游区",
        "风口",
        "奇谷",
        "归仁市中心"
      ]
    },
    "faq": [
      {
        "q": "The Ocean Resort 在哪里？",
        "a": "项目位于嘉莱省仁会经济区仁里 – 吉先海滩。"
      },
      {
        "q": "有哪些产品？",
        "a": "6种别墅：Courtyard 与 Courtyard Pool Villa 两居（土地225 m²）、Garden 与 Garden Pool Villa 三居（240 m²）、Deluxe Pool Villa 三居（312.5 m²）、Beachfront Villa 四居（564 – 600 m²），另有80套酒店公寓 The Suites。"
      },
      {
        "q": "开发商是谁？",
        "a": "项目由 VinaLiving（VinaCapital 成员）开发，Fusion 按五星级标准运营管理。"
      },
      {
        "q": "参考价格是多少？",
        "a": "两居室别墅87亿越南盾起。请联系我们获取详细价格表。"
      }
    ],
    "ui": {
      "seoTitle": "The Ocean Resort 归仁 – 五星级海滨别墅 | Terra Viet Land",
      "seoDesc": "VinaLiving 开发的 The Ocean Resort 归仁：21.96公顷，290栋海滨别墅（2–4居），Fusion 五星级运营。平面图、各类别墅实景图及价格。",
      "heroAlt": "The Ocean Resort 归仁效果图",
      "ctaPrice": "获取参考价格表",
      "galleryTitle": "图片集",
      "gallerySub": "探索 The Ocean Resort 的五星级度假空间。",
      "gallery": [
        "The Ocean Resort 效果图"
      ],
      "priceTitle": "The Ocean Resort 别墅类型",
      "area": "面积",
      "priceFrom": "参考价格",
      "getDetailPrice": "获取详细价格表",
      "overviewTitle": "项目概况",
      "faqTitle": "项目常见问题",
      "formTitle": "获取价格表",
      "formSub": "留下您的联系方式，顾问将为您发送最新价格表和销售政策。",
      "hotline": "咨询热线：",
      "plan": "下载平面图（PDF）"
    }
  }
}
