// Nội dung dự án Simona Heights – tổng hợp từ simonaheights.vn
// LƯU Ý: website nguồn không công bố giá và tình trạng mở bán, nên trang này không đưa các thông tin đó.
const S = 'https://simonaheights.vn/public/upload/'

export const simona = {
  code: 'SimonaHeights',
  name: 'Simona Heights',
  tagline: 'Upgrade tổ ấm – Nâng tầm chất sống',
  intro:
    'Tọa lạc trên hai mặt tiền đắt giá bậc nhất trung tâm Phố Cổ Quy Nhơn, cách biển chỉ 300m, ôm trọn tầm nhìn hướng biển và đầm Thị Nại.',
  facts: [
    { value: '02', label: 'mặt tiền đường lớn' },
    { value: '300 m', label: 'đến biển' },
    { value: '626', label: 'căn hộ hạng sang' },
    { value: '29', label: 'tầng nổi, 2 tòa' }
  ],
  overview: [
    ['Chủ đầu tư', 'Công ty TNHH đầu tư xây dựng Phú Mỹ Quy Nhơn'],
    ['Vị trí', '145A Trần Hưng Đạo, Phường Quy Nhơn, tỉnh Gia Lai (giáp đường Trần Bình Trọng)'],
    ['Diện tích đất', '7.071 m²'],
    ['Mật độ xây dựng', '44,86%'],
    ['Quy mô', '2 tòa cao 29 tầng nổi và 2 hầm'],
    ['Sản phẩm', '626 căn hộ hạng sang, căn hộ Duplex, Pent Heights'],
    ['Thiết kế', 'Phong cách Art Deco, căn hộ nghỉ dưỡng (second home)']
  ],
  towers: [
    { name: 'The Harbour', sub: 'Tháp Thiên Cảng hạng sang' },
    { name: 'The Sea', sub: 'Tháp Tâm Vịnh cao cấp' }
  ],
  market: {
    title: 'Quy Nhơn, điểm đến đang lên',
    points: [
      'Được ví như "Maldives của Việt Nam"',
      'Đón hơn 9 triệu lượt khách du lịch mỗi năm',
      'Có nhiều bãi biển được xếp vào nhóm đẹp nhất Việt Nam',
      'Được báo chí quốc tế nhắc tên trong danh sách điểm đến xu hướng năm 2026'
    ]
  },
  location: {
    lead:
      'Simona Heights nằm ở trung tâm Phố Cổ Quy Nhơn, giữa cảng và vịnh. Thiết kế giúp căn hộ đón tầm nhìn hướng biển và đầm Thị Nại, đồng thời kết nối nhanh đến y tế, giáo dục, mua sắm và giải trí của khu vực.',
    streets: ['Trần Hưng Đạo', 'Trần Bình Trọng']
  },
  // Ảnh sản phẩm dùng file local trong assets/imgsimona (xem SimonaHeights.vue)
  products: [
    { key: '1pn', title: 'Căn hộ 1 phòng ngủ', tier: 'Cao cấp' },
    { key: '2pn', title: 'Căn hộ 2 phòng ngủ', tier: 'Hạng sang' },
    { key: '3pn', title: 'Căn hộ 3 phòng ngủ', tier: 'Hạng sang' },
    { key: 'triple', title: 'Căn hộ Triple Key', tier: 'Độc bản giới hạn' },
    { key: 'penthouse', title: 'Pent Heights & Duplex', tier: 'Thông tầng 6m · 142 m²' }
  ],
  productExtra: [],
  productOptions: ['1 phòng ngủ', '2 phòng ngủ', '3 phòng ngủ', 'Triple Key', 'Duplex', 'Pent Heights'],
  concept: {
    title: 'Second Homes – căn hộ nghỉ dưỡng',
    text:
      'Thiết kế Art Deco tinh tế trong từng không gian căn hộ, đem lại cảm xúc nghỉ dưỡng hạng sang ngay tại nhà. Căn hộ có thể dùng để ở, nghỉ dưỡng hoặc khai thác dòng tiền theo nhu cầu của chủ nhân.',
    bullets: ['Upgrade tổ ấm, nâng tầm chất sống', 'Khai thác dòng tiền bền vững', 'Gia tăng giá trị tài sản theo thời gian']
  },
  amenitiesLead:
    'Hệ tiện ích trải từ mặt đất đến tầng cao: vườn, hồ bơi, khu thể thao và không gian kết giao dành cho cư dân.',
  amenities: [
    { caption: 'Center Park', src: S + 'CENTER%20PARK.jpg' },
    { caption: 'Kid Garden', src: S + 'KID%20GARDEN.jpg' },
    { caption: 'Đài phun nước', src: S + 'I%20PHUN%20N%C6%AF%E1%BB%9AC.jpg' },
    { caption: 'Gym Garden', src: S + 'GYM%20GARDEN.jpg' },
    { caption: 'Khu vui chơi trẻ em', src: S + 'KHU%20VUI%20CH%C6%A0I%20TR%E1%BA%BA%20EM.jpg' },
    { caption: 'Garden Lounge', src: S + 'GARDEN%20LOUNGE.jpg' },
    { caption: 'Coffee Garden', src: S + 'SIMONA_V21_ParentingArea.jpg' },
    { caption: 'Jacuzzi', src: S + 'SIMONA_V19_Jaccuzi.jpg' },
    { caption: 'Kid Pool', src: S + 'KIDPOOL.jpg' },
    { caption: 'Sảnh đón cao cấp', src: S + 'S%E1%BA%A2NH%20%C4%90%C3%93N%20CAO%20C%E1%BA%A4P.jpg' },
    { caption: 'Cầu kính dạo bộ', src: S + 'SIMONA_V22_ArtBridge.jpg' },
    { caption: 'Vườn nướng BBQ', src: S + 'SKY%20GARDEN.png' },
    { caption: 'Sky Walk', src: S + 'SKY%20WALK.jpg' },
    { caption: 'Sky Lounge', src: S + 'SKY%20LOUNGE.jpg' },
    { caption: 'Vườn trên mây', src: S + 'V%C6%AF%E1%BB%9CN%20TR%C3%8AN%20M%C3%82Y.png' },
    { caption: 'Vườn thư giãn', src: S + 'V%C6%AF%E1%BB%9CN%20TH%C6%AF%20GI%C3%83N.png' },
    { caption: 'Yoga Garden', src: S + 'YOGA%20GARDEN.jpg' }
  ],
  gallery: [
    { caption: 'Phối cảnh tổng thể', src: S + '220412_SIMONA%20HEIGHT_VIEW%2009_FINAL_5K.jpg' },
    { caption: 'Phối cảnh từ trên cao', src: S + 'phoi%20canh/241024_SH_V1_Aerial_DRAFT%201.jpg' },
    { caption: 'Hồ bơi', src: S + 'phoi%20canh/SIMONA_V17_SwimmingPool.jpg' },
    { caption: 'Sky Walk', src: S + 'phoi%20canh/SIMONA_V20_Skywalk.jpg' },
    { caption: 'Khu vui chơi trẻ em', src: S + 'phoi%20canh/SIMONA_V23_KidPlayground.jpg' },
    { caption: 'Phòng gym ngoài trời', src: S + 'phoi%20canh/SIMONA_V24_OutdoorGym.jpg' }
  ],
  disclaimer:
    'Hình ảnh, sơ đồ và thông tin mô tả chỉ mang tính minh họa, tham khảo. Thông tin chính thức về dự án được căn cứ theo hợp đồng mua bán và tài liệu ký kết với khách hàng.',
  // Chữ giao diện riêng của trang
  ui: {
    seoTitle: 'Simona Heights Quy Nhơn – Căn hộ hạng sang 145A Trần Hưng Đạo | Terra Việt Land',
    seoDesc: 'Simona Heights Quy Nhơn: 626 căn hộ hạng sang trong hai tòa 29 tầng, cách biển 300m, thiết kế Art Deco.',
    heroKicker: 'Phố Cổ Quy Nhơn, cách biển 300m',
    ctaPrice: 'Nhận bảng giá và chính sách',
    h2a: 'Trung tâm Phố Cổ Quy Nhơn,',
    h2b: 'giữa cảng và vịnh',
    frontages: 'Hai mặt tiền:',
    and: ' và ',
    aerialAlt: 'Phối cảnh Simona Heights',
    aerialCaption: 'Phối cảnh Simona Heights nhìn từ trên cao',
    explore: 'Khám phá không gian',
    chooseMap: 'Chọn sơ đồ',
    tabAmenities: 'Sơ đồ tiện ích',
    tabMaster: 'Sơ đồ mặt bằng (sa bàn)',
    altAmenities: 'Sơ đồ tiện ích Simona Heights',
    altMaster: 'Sơ đồ mặt bằng Simona Heights',
    productsTitle: 'Các loại căn hộ Simona',
    segment: 'Phân khúc',
    priceFrom: 'Giá tham khảo từ',
    getDetailPrice: 'Nhận bảng giá chi tiết',
    alsoHas: 'Dự án còn có các sản phẩm',
    amenitiesTitle: 'Tiện ích dành cho cư dân',
    galleryTitle: 'Hình ảnh phối cảnh',
    formTitle: 'Đăng ký tư vấn',
    formSub: 'Để lại thông tin, chuyên viên Terra Việt Land sẽ liên hệ và gửi bảng giá, chính sách của Simona Heights.',
    hotline: 'Hotline hỗ trợ:'
  }
}

// ---------------- BẢN DỊCH ----------------
// Chỉ chứa phần chữ; ảnh, mã dự án... tự lấy từ bản tiếng Việt ở trên (ghép theo đúng thứ tự)
export const simonaI18n = {
  en: {
    tagline: 'Upgrade your home – Elevate your lifestyle',
    intro:
      'Set on two of the most prized frontages in the heart of Quy Nhon Old Quarter, just 300 m from the sea, with sweeping views of the ocean and Thi Nai Lagoon.',
    facts: [{ label: 'main-road frontages' }, { label: 'to the beach' }, { label: 'luxury apartments' }, { label: 'floors, 2 towers' }],
    overview: [
      ['Developer', 'Phu My Quy Nhon Construction Investment Co., Ltd.'],
      ['Location', '145A Tran Hung Dao Street, Quy Nhon Ward, Gia Lai Province (corner of Tran Binh Trong Street)'],
      ['Land area', '7,071 m²'],
      ['Building density', '44.86%'],
      ['Scale', '2 towers of 29 floors above ground and 2 basements'],
      ['Products', '626 luxury apartments, duplex apartments, Pent Heights'],
      ['Design', 'Art Deco style, resort-style second homes']
    ],
    towers: [{ sub: 'Luxury "Harbour" tower' }, { sub: 'Premium "Heart of the Bay" tower' }],
    market: {
      title: 'Quy Nhon, a rising destination',
      points: [
        'Often called "the Maldives of Vietnam"',
        'Welcomes more than 9 million tourists a year',
        'Several beaches rank among the most beautiful in Vietnam',
        'Named by international media among the trending destinations of 2026'
      ]
    },
    location: {
      lead:
        'Simona Heights sits in the heart of Quy Nhon Old Quarter, between the port and the bay. The design gives apartments views of the sea and Thi Nai Lagoon, with quick access to healthcare, schools, shopping and entertainment.',
      streets: ['Tran Hung Dao', 'Tran Binh Trong']
    },
    products: [
      { title: '1-bedroom apartment', tier: 'Premium' },
      { title: '2-bedroom apartment', tier: 'Luxury' },
      { title: '3-bedroom apartment', tier: 'Luxury' },
      { title: 'Triple Key apartment', tier: 'Limited edition' },
      { title: 'Pent Heights & Duplex', tier: '6 m double height · 142 m²' }
    ],
    productExtra: [],
    productOptions: ['1 bedroom', '2 bedrooms', '3 bedrooms', 'Triple Key', 'Duplex', 'Pent Heights'],
    concept: {
      title: 'Second Homes – resort apartments',
      text:
        'Refined Art Deco design in every apartment brings a luxury resort feeling right at home. Owners can live in, holiday in or rent out the apartment for income as they wish.',
      bullets: ['Upgrade your home and lifestyle', 'Sustainable rental income', 'Asset value that grows over time']
    },
    amenitiesLead: 'Amenities from the ground floor to the top: gardens, swimming pools, sports areas and social spaces for residents.',
    amenities: [
      { caption: 'Center Park' }, { caption: 'Kid Garden' }, { caption: 'Fountain' }, { caption: 'Gym Garden' },
      { caption: 'Children’s playground' }, { caption: 'Garden Lounge' }, { caption: 'Coffee Garden' }, { caption: 'Jacuzzi' },
      { caption: 'Kid Pool' }, { caption: 'Grand lobby' }, { caption: 'Glass art bridge' }, { caption: 'BBQ garden' },
      { caption: 'Sky Walk' }, { caption: 'Sky Lounge' }, { caption: 'Sky garden' }, { caption: 'Relaxation garden' }, { caption: 'Yoga Garden' }
    ],
    gallery: [
      { caption: 'Overall perspective' }, { caption: 'Aerial view' }, { caption: 'Swimming pool' },
      { caption: 'Sky Walk' }, { caption: 'Children’s playground' }, { caption: 'Outdoor gym' }
    ],
    disclaimer:
      'Images, plans and descriptions are for illustration and reference only. Official project information is based on the sale and purchase contract and documents signed with the customer.',
    ui: {
      seoTitle: 'Simona Heights Quy Nhon – Luxury Apartments at 145A Tran Hung Dao | Terra Viet Land',
      seoDesc: 'Simona Heights Quy Nhon, Vietnam: 626 luxury apartments in two 29-storey towers, 300 m from the beach, Art Deco design.',
      heroKicker: 'Quy Nhon Old Quarter, 300 m from the sea',
      ctaPrice: 'Get price list & sales policy',
      h2a: 'In the heart of Quy Nhon Old Quarter,',
      h2b: 'between the port and the bay',
      frontages: 'Two frontages:',
      and: ' and ',
      aerialAlt: 'Simona Heights perspective',
      aerialCaption: 'Aerial view of Simona Heights',
      explore: 'Explore the spaces',
      chooseMap: 'Choose a plan',
      tabAmenities: 'Amenities map',
      tabMaster: 'Master plan',
      altAmenities: 'Simona Heights amenities map',
      altMaster: 'Simona Heights master plan',
      productsTitle: 'Simona apartment types',
      segment: 'Segment',
      priceFrom: 'Reference price from',
      getDetailPrice: 'Get detailed price list',
      alsoHas: 'The project also offers',
      amenitiesTitle: 'Amenities for residents',
      galleryTitle: 'Perspective images',
      formTitle: 'Request a consultation',
      formSub: 'Leave your details and a Terra Viet Land consultant will send you the Simona Heights price list and sales policy.',
      hotline: 'Support hotline:'
    }
  },
  zh: {
    "tagline": "升级家园 – 提升生活品质",
    "intro": "坐落于归仁古城中心两条最珍贵的临街位置，距海仅300米，饱览大海与施耐潟湖全景。",
    "facts": [
      {
        "label": "面临主干道"
      },
      {
        "label": "到海滩"
      },
      {
        "label": "套豪华公寓"
      },
      {
        "label": "层，2栋塔楼"
      }
    ],
    "overview": [
      [
        "开发商",
        "富美归仁建设投资有限公司"
      ],
      [
        "位置",
        "嘉莱省归仁坊陈兴道街145A号（陈平仲街转角）"
      ],
      [
        "土地面积",
        "7,071 m²"
      ],
      [
        "建筑密度",
        "44.86%"
      ],
      [
        "规模",
        "2栋塔楼，地上29层，地下2层"
      ],
      [
        "产品",
        "626套豪华公寓、复式公寓、Pent Heights"
      ],
      [
        "设计",
        "Art Deco 风格，度假式第二居所"
      ]
    ],
    "towers": [
      {
        "sub": "豪华“Harbour”塔楼"
      },
      {
        "sub": "高端“Heart of the Bay”塔楼"
      }
    ],
    "market": {
      "title": "归仁，冉冉升起的旅游胜地",
      "points": [
        "常被誉为“越南的马尔代夫”",
        "每年接待超过900万游客",
        "多处海滩跻身越南最美海滩之列",
        "被国际媒体评为2026年热门目的地之一"
      ]
    },
    "location": {
      "lead": "Simona Heights 位于归仁古城中心，介于港口与海湾之间。设计让公寓坐拥大海和施耐潟湖景观，可快速通达医疗、学校、购物和娱乐设施。",
      "streets": [
        "陈兴道街",
        "陈平仲街"
      ]
    },
    "products": [
      {
        "title": "一居室公寓",
        "tier": "高端"
      },
      {
        "title": "两居室公寓",
        "tier": "豪华"
      },
      {
        "title": "三居室公寓",
        "tier": "豪华"
      },
      {
        "title": "Triple Key 公寓",
        "tier": "限量珍藏"
      },
      {
        "title": "Pent Heights 与复式",
        "tier": "6米挑高 · 142 m²"
      }
    ],
    "productExtra": [],
    "productOptions": [
      "一居室",
      "两居室",
      "三居室",
      "Triple Key",
      "复式",
      "Pent Heights"
    ],
    "concept": {
      "title": "第二居所 – 度假公寓",
      "text": "每套公寓均采用精致的 Art Deco 设计，在家即可享受豪华度假感受。业主可自住、度假或出租获取收益。",
      "bullets": [
        "升级家园与生活",
        "可持续租金收益",
        "资产价值随时间增长"
      ]
    },
    "amenitiesLead": "从首层到顶层的配套：花园、泳池、运动区和住户社交空间。",
    "amenities": [
      {
        "caption": "中央公园"
      },
      {
        "caption": "儿童花园"
      },
      {
        "caption": "喷泉"
      },
      {
        "caption": "健身花园"
      },
      {
        "caption": "儿童游乐区"
      },
      {
        "caption": "花园休息区"
      },
      {
        "caption": "咖啡花园"
      },
      {
        "caption": "按摩池"
      },
      {
        "caption": "儿童泳池"
      },
      {
        "caption": "宏伟大堂"
      },
      {
        "caption": "艺术玻璃桥"
      },
      {
        "caption": "烧烤花园"
      },
      {
        "caption": "空中步道"
      },
      {
        "caption": "空中酒廊"
      },
      {
        "caption": "空中花园"
      },
      {
        "caption": "休闲花园"
      },
      {
        "caption": "瑜伽花园"
      }
    ],
    "gallery": [
      {
        "caption": "整体效果图"
      },
      {
        "caption": "鸟瞰图"
      },
      {
        "caption": "游泳池"
      },
      {
        "caption": "空中步道"
      },
      {
        "caption": "儿童游乐区"
      },
      {
        "caption": "户外健身"
      }
    ],
    "disclaimer": "图片、平面图及描述仅供示意和参考。项目正式信息以与客户签订的买卖合同及文件为准。",
    "ui": {
      "seoTitle": "Simona Heights 归仁 – 陈兴道街145A号豪华公寓 | Terra Viet Land",
      "seoDesc": "越南归仁 Simona Heights：两栋29层塔楼共626套豪华公寓，距海滩300米，Art Deco 设计。",
      "heroKicker": "归仁古城，距海300米",
      "ctaPrice": "获取价格表和销售政策",
      "h2a": "坐落于归仁古城中心，",
      "h2b": "介于港口与海湾之间",
      "frontages": "两面临街：",
      "and": "和",
      "aerialAlt": "Simona Heights 效果图",
      "aerialCaption": "Simona Heights 鸟瞰图",
      "explore": "探索空间",
      "chooseMap": "选择图纸",
      "tabAmenities": "配套分布图",
      "tabMaster": "总平面图",
      "altAmenities": "Simona Heights 配套分布图",
      "altMaster": "Simona Heights 总平面图",
      "productsTitle": "Simona 户型",
      "segment": "定位",
      "priceFrom": "参考价格",
      "getDetailPrice": "获取详细价格表",
      "alsoHas": "项目还有",
      "amenitiesTitle": "住户专属配套",
      "galleryTitle": "效果图集",
      "formTitle": "预约咨询",
      "formSub": "留下您的联系方式，Terra Viet Land 顾问将为您发送 Simona Heights 的价格表和销售政策。",
      "hotline": "咨询热线："
    }
  }
}
