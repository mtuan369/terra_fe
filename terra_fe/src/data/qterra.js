// Nội dung dự án Q'Terra – tổng hợp từ qterraquynhon.com.vn (cập nhật 07/2026)
// LƯU Ý: giá, chính sách, tiến độ là thông tin tham khảo, cần được chủ đầu tư xác nhận trước khi chạy quảng cáo.
const U = 'https://qterraquynhon.com.vn/wp-content/uploads/2026/07/'

export const qterra = {
  code: 'QTerra',
  name: "Q'Terra",
  formerName: 'Q1 Tower Quy Nhơn',
  tagline: 'Khơi nguồn thịnh vượng – Hòa quyện thiên nhiên',
  heroLine: 'Biểu tượng mới bên Quảng trường Biển Quy Nhơn',
  intro:
    "Q'Terra là tên thương mại mới của dự án từng được biết đến với tên Q1 Tower Quy Nhơn, tọa lạc tại số 1 Ngô Mây, ngay quảng trường Nguyễn Tất Thành và bãi biển Quy Nhơn.",
  facts: [
    { value: '2', label: 'tòa tháp, bao gồm 39 tầng' },
    { value: '864', label: 'căn hộ' },
    { value: '35–77 m²', label: 'Studio đến 2PN góc' },
    { value: 'Từ 2 tỷ', label: 'giá tham khảo / căn' }
  ],
  overview: [
    ['Tên dự án', "Q'Terra (trước đây là Q1 Tower Quy Nhơn)"],
    ['Vị trí', 'Số 1 Ngô Mây, Phường Quy Nhơn Nam, tỉnh Gia Lai (TP Quy Nhơn cũ)'],
    ['Phát triển dự án', 'Tập đoàn Phát Đạt'],
    ['Chủ đầu tư', 'Công ty TNHH Đầu tư Quy Nhơn 68'],
    ['Tổng diện tích', '5.245 m²'],
    ['Loại hình', 'Tổ hợp căn hộ, khách sạn, thương mại và dịch vụ'],
    ['Quy mô', '2 tòa tháp, cao 39 tầng nổi và 3 tầng hầm – 864 căn hộ'],
    ['Diện tích căn hộ', '35 – 77 m² (Studio, 1PN, 2PN, 2PN góc)'],
    ['Điểm nhấn', 'View trực diện biển Quy Nhơn và quảng trường Nguyễn Tất Thành']
  ],
  // Ảnh sản phẩm dùng file local trong assets/img-qterra (xem QTerra.vue)
  products: [
    { key: 'studio', title: 'Căn hộ Studio', area: '35.9 – 41.8 m²', price: '2 tỷ/căn' },
    { key: '1pn', title: 'Căn hộ 1 phòng ngủ', area: '56.4 m²', price: '2.3 tỷ/căn' },
    { key: '2pn', title: 'Căn hộ 2 phòng ngủ', area: '60.6 m²', price: '3 tỷ/căn' },
    { key: '2pn-goc', title: 'Căn hộ 2PN căn góc', area: '75 – 77.5 m²', price: '3.5 tỷ/căn' }
  ],
  productOptions: ['Studio', '1 phòng ngủ', '2 phòng ngủ', '2PN căn góc'],
  priceNote:
    'Giá tham khảo, chưa phải bảng giá chính thức của chủ đầu tư. Các căn hướng biển mở bán từ tầng 3 đến tầng 39.',
  location: {
    lead:
      "Q'Terra nằm trên quỹ đất còn lại hiếm hoi ở trung tâm biển Quy Nhơn. Từ dự án, cư dân chỉ mất vài phút để tới bãi biển, quảng trường, phố thương mại, trường học và bệnh viện.",
    streets: ['Ngô Mây', 'Diên Hồng', 'An Dương Vương', 'Nguyễn Tất Thành', 'Nguyễn Huệ', 'Xuân Diệu'],
    distances: [
      { place: 'Cảng Quy Nhơn', time: '5 phút' },
      { place: 'Cảng Thị Nại', time: '5 phút' },
      { place: 'Bãi tắm Hòn Khô', time: '25 phút' },
      { place: 'Bãi Eo Gió', time: '30 phút' },
      { place: 'Sân bay Phù Cát', time: '45 phút' }
    ],
    advantages: [
      { title: 'Gần biển', text: 'Dòng căn hộ view biển, phù hợp khai thác lưu trú khi dự án hoàn thành.' },
      {
        title: 'Hạ tầng đang đầu tư',
        text: 'Quy Nhơn được đầu tư mạnh về giao thông: sân bay Phù Cát, cảng biển quốc tế, cao tốc và các tuyến liên vùng.'
      },
      {
        title: 'Tiện ích đồng bộ',
        text: 'Hồ bơi, khu thương mại, phòng gym, khu vui chơi, nhà hàng, café, lounge và không gian cộng đồng ngay trong nội khu.'
      },
      {
        title: 'Khả năng gia tăng giá trị',
        text: 'Vừa để ở, nghỉ dưỡng, vừa có thể giữ giá và tăng giá khi hạ tầng, du lịch và kinh tế Quy Nhơn tiếp tục phát triển.'
      },
      {
        title: 'Không gian nghỉ dưỡng',
        text: 'Từ ban công đón bình minh trên biển, gió biển tự nhiên và quảng trường sôi động ngay trước cửa.'
      }
    ]
  },
  amenities: {
    inside: [
      'Hồ bơi',
      'Phòng gym và yoga',
      'Khu thương mại',
      'Mini bar',
      'Nhà hàng và café',
      'Công viên nội khu',
      'Đường chạy bộ',
      'Khu vui chơi trẻ em',
      'Không gian làm việc chung',
      'Khu sinh hoạt cộng đồng'
    ],
    outside: [
      'Quảng trường Quy Nhơn',
      'Quảng trường biển',
      'Coop Mart Quy Nhơn',
      'Chợ đêm Quy Nhơn',
      'Trường THCS Ngô Văn Sở',
      'Trường Đại học Quy Nhơn',
      'Bệnh viện Đa khoa Bình Định',
      'Bộ Chỉ huy Quân sự tỉnh',
      'Khách sạn Hải Âu Biển Cương',
      'Khách sạn Mường Thanh',
      'Công viên vui chơi',
      'Công viên thiếu nhi',
      'Cảng Quy Nhơn'
    ],
    gallery: [
      { src: U + 'sanh-don-tiep-q-terra.png', caption: 'Sảnh đón tiếp' },
      { src: U + 'ho-boi-tran.jpeg', caption: 'Hồ bơi tràn' },
      { src: U + 'roof-top.jpg', caption: 'Rooftop' },
      { src: U + 'q-terra-cong-vien-noi-khu.jpg', caption: 'Công viên nội khu' },
      { src: U + 'q-terra-nha-hang.jpg', caption: 'Nhà hàng' },
      { src: U + 'q-terra-minibar.png', caption: 'Mini bar' }
    ]
  },
  floors: [
    ['Tầng trệt', 'Sảnh đón khách, khu thương mại'],
    ['Tầng 3 – 39', 'Căn hộ biển: Studio, 1PN, 2PN, 2PN góc (35 – 77 m²)'],
    ['Tầng 21', 'Tầng tiện ích: hồ bơi, khu tắm nước ngọt, bể sục, khu vui chơi trẻ em'],
    ['Tầng 40', 'Tiện ích tầng thượng (rooftop)']
  ],
  extraPlans: {
    'tang-22-30': U + 'tang-22-30-32-39-745x1024.jpg',
    'tang-31': U + 'tang-31.jpg'
  },
  layouts: [
    { key: 'studio', label: 'Studio', src: U + 'thiet-ke-studio-1024x647.jpg' },
    { key: '2pn', label: '2 phòng ngủ', src: U + 'layout-can-2-phong-ngu-q-terra-1024x647.jpg' },
    { key: '2pn-goc', label: '2PN căn góc', src: U + 'can-ho-2-phong-ngu-goc.jpg' }
  ],
  design:
    'Hình khối mềm mại mô phỏng những con sóng biển, hệ kính rộng và ban công thoáng giúp tối ưu tầm nhìn hướng biển, đón gió và ánh sáng tự nhiên.',
  gallery: [
    { src: U + 'phoi-canh-q-terra-ban-ngay.jpg', caption: 'Phối cảnh ban ngày' },
    { src: U + 'phoi-canh-q-terra-ban-dem.jpg', caption: 'Phối cảnh ban đêm' },
    { src: U + 'thiet-ke-du-an-q-terra.jpg', caption: 'Thiết kế dự án' }
  ],
  policies: [
    { title: 'Hỗ trợ lãi suất', items: ['Hỗ trợ lãi suất 0% trong 24 tháng'] },
    {
      title: 'Thanh toán linh hoạt',
      items: [
        'Thanh toán nhanh 70%: chiết khấu 8% giá bán',
        'Thanh toán nhanh 50%: chiết khấu 5% giá bán',
        'Thanh toán nhanh: chiết khấu 2% giá bán',
        'Chưa gồm VAT và phí bảo trì'
      ]
    },
    {
      title: 'Chiết khấu mua nhiều căn',
      items: ['Từ 2–3 căn: chiết khấu 1%', 'Từ 4–7 căn: chiết khấu 2%', 'Từ 8 căn trở lên: chiết khấu 3%']
    },
    { title: 'Quản lý vận hành', items: ['Miễn phí quản lý vận hành 2 năm kể từ khi bàn giao căn hộ'] }
  ],
  policyNote:
    'Chính sách tham khảo, có thể thay đổi theo từng đợt bán hàng. Thông tin chính thức do chủ đầu tư công bố.',
  progress: {
    updated: 'Tháng 07/2026',
    summary:
      'Dự án đã được Sở Xây dựng tỉnh Bình Định cấp Giấy phép xây dựng số 14/GPXD. Theo ghi nhận trong tháng 5/2026, chủ đầu tư và tổng thầu đang thi công các hạng mục móng và hầm.',
    photos: [
      { src: U + 'cap-nhat-hinh-anh-q-terra-thang-07-2026.jpg', caption: 'Hình ảnh cập nhật 07/2026' },
      { src: U + 'q-terra-anh-tien-do-thang-5-2026.jpg', caption: 'Hình ảnh thi công 05/2026' }
    ]
  },
  legal: [
    'Quyết định chuyển mục đích sử dụng đất',
    'Quyết định phê duyệt quy hoạch 1/500',
    'Giấy phép xây dựng số 14/GPXD',
    'Khu đất có nguồn gốc đấu giá công khai'
  ],
  investor: {
    name: 'Công ty TNHH Đầu tư Quy Nhơn 68',
    text:
      'Đơn vị sở hữu và phát triển dự án, hướng đến một tổ hợp bất động sản có giá trị lâu dài, chú trọng chất lượng xây dựng, pháp lý minh bạch và khả năng vận hành chuyên nghiệp.'
  },
  faq: [
    {
      q: "Q'Terra Quy Nhơn nằm ở đâu?",
      a: 'Số 1 đường Ngô Mây, Phường Quy Nhơn Nam, tỉnh Gia Lai (TP Quy Nhơn cũ), liền kề bãi biển Quy Nhơn và quảng trường biển.'
    },
    {
      q: 'Dự án có những loại hình sản phẩm nào?',
      a: 'Căn hộ Studio, 1 phòng ngủ, 2 phòng ngủ và 2 phòng ngủ căn góc, diện tích từ 35 đến 77 m².'
    },
    {
      q: "Q'Terra có phù hợp để đầu tư không?",
      a: 'Dự án hướng đến khách hàng muốn sở hữu căn hộ tại trung tâm thành phố biển, vừa nghỉ dưỡng vừa khai thác kinh doanh hoặc nắm giữ dài hạn. Hiệu quả đầu tư phụ thuộc từng căn và thời điểm, bạn nên trao đổi với chuyên viên để có số liệu cụ thể.'
    },
    {
      q: 'Giá bán hiện tại là bao nhiêu?',
      a: 'Giá tham khảo từ khoảng 2 tỷ đồng/căn (Studio). Giá chính thức do chủ đầu tư công bố; để nhận bảng giá và giỏ hàng mới nhất, hãy để lại thông tin hoặc gọi hotline.'
    }
  ],
  // Chữ giao diện riêng của trang
  ui: {
    seoTitle: "Q'Terra Quy Nhơn – Căn hộ biển số 1 Ngô Mây | Terra Việt Land",
    seoDesc: "Q'Terra Quy Nhơn: 2 tòa tháp 39 tầng nổi, 864 căn hộ. Xem mặt bằng, bảng giá tham khảo và đăng ký tư vấn.",
    heroAlt: "Phối cảnh Q'Terra",
    ctaPrice: 'Nhận bảng giá tham khảo',
    mapTitle: 'Bản đồ và quy hoạch',
    chooseMap: 'Chọn bản đồ hoặc mặt bằng',
    priceTitle: "Bảng giá tham khảo Q'Terra 07/2026",
    area: 'Diện tích',
    priceFrom: 'Giá tham khảo từ',
    getDetailPrice: 'Nhận bảng giá chi tiết',
    overviewTitle: 'Tổng quan dự án',
    locationTitle: 'Vị trí trung tâm biển Quy Nhơn',
    streetsBefore: 'Dự án tiếp giáp các tuyến đường',
    travel: 'Thời gian di chuyển',
    advantages: '5 lợi thế vị trí',
    amenitiesTitle: 'Tiện ích nội khu và ngoại khu',
    inside: 'Nội khu',
    outside: 'Ngoại khu liền kề',
    layoutTitle: 'Mặt bằng và thiết kế căn hộ',
    layouts: 'Layout căn hộ',
    chooseLayout: 'Chọn loại căn hộ',
    zoomLayout: 'Phóng to layout {name}',
    layoutAlt: 'Layout căn hộ {name}',
    layoutCaption: 'Layout {name}',
    progressTitle: 'Tiến độ và pháp lý',
    getLegal: 'Nhận hồ sơ pháp lý',
    faqTitle: 'Hỏi đáp về dự án',
    formTitle: 'Đăng ký nhận giá',
    formSub: 'Để lại thông tin, chuyên viên sẽ gửi bảng giá, chính sách và giỏ hàng mới nhất.',
    hotline: 'Hotline hỗ trợ:',
    plans: {
      'phoi-canh': ['Phối cảnh', "Phối cảnh Q'Terra"],
      'vi-tri': ['Vị trí', "Vị trí Q'Terra"],
      'tang-3-20': ['Tầng 3-11 và 12A-20', 'Mặt bằng tầng 3-11 và 12A-20'],
      'tang-12': ['Tầng 12', 'Mặt bằng tầng 12'],
      'tang-22-39': ['Tầng 22-30 và 32-39', 'Mặt bằng tầng 22-30 và 32-39'],
      'tang-31': ['Tầng 31', 'Mặt bằng tầng 31']
    }
  }
}

// ---------------- BẢN DỊCH ----------------
export const qterraI18n = {
  en: {
    formerName: 'Q1 Tower Quy Nhon',
    tagline: 'The source of prosperity – In harmony with nature',
    heroLine: 'A new icon beside Quy Nhon Sea Square',
    intro:
      "Q'Terra is the new commercial name of the project formerly known as Q1 Tower Quy Nhon, located at No. 1 Ngo May Street, right on Nguyen Tat Thanh Square and Quy Nhon beach.",
    facts: [
      { label: 'towers, 39 floors' },
      { label: 'apartments' },
      { label: 'Studio to corner 2-bedroom' },
      { value: 'From VND 2bn', label: 'reference price per unit' }
    ],
    overview: [
      ['Project name', "Q'Terra (formerly Q1 Tower Quy Nhon)"],
      ['Location', 'No. 1 Ngo May Street, Quy Nhon Nam Ward, Gia Lai Province (former Quy Nhon City)'],
      ['Project developer', 'Phat Dat Group'],
      ['Investor', 'Quy Nhon 68 Investment Co., Ltd.'],
      ['Total area', '5,245 m²'],
      ['Type', 'Mixed-use complex: apartments, hotel, retail and services'],
      ['Scale', '2 towers, 39 floors above ground and 3 basements – 864 apartments'],
      ['Apartment sizes', '35 – 77 m² (Studio, 1BR, 2BR, corner 2BR)'],
      ['Highlight', 'Direct views of Quy Nhon beach and Nguyen Tat Thanh Square']
    ],
    products: [
      { title: 'Studio apartment', price: 'VND 2bn/unit' },
      { title: '1-bedroom apartment', price: 'VND 2.3bn/unit' },
      { title: '2-bedroom apartment', price: 'VND 3bn/unit' },
      { title: 'Corner 2-bedroom apartment', price: 'VND 3.5bn/unit' }
    ],
    productOptions: ['Studio', '1 bedroom', '2 bedrooms', 'Corner 2 bedrooms'],
    priceNote: 'Reference prices, not the developer’s official price list. Sea-view units are offered from the 3rd to the 39th floor.',
    location: {
      lead:
        "Q'Terra sits on one of the last remaining plots in the centre of Quy Nhon's seafront. Residents are only minutes from the beach, the square, shopping streets, schools and hospitals.",
      streets: ['Ngo May', 'Dien Hong', 'An Duong Vuong', 'Nguyen Tat Thanh', 'Nguyen Hue', 'Xuan Dieu'],
      distances: [
        { place: 'Quy Nhon Port', time: '5 min' },
        { place: 'Thi Nai Port', time: '5 min' },
        { place: 'Hon Kho beach', time: '25 min' },
        { place: 'Eo Gio cove', time: '30 min' },
        { place: 'Phu Cat Airport', time: '45 min' }
      ],
      advantages: [
        { title: 'Close to the sea', text: 'Sea-view apartments, well suited to holiday rental once the project is completed.' },
        { title: 'Infrastructure under investment', text: 'Quy Nhon is investing heavily in transport: Phu Cat Airport, an international seaport, expressways and regional roads.' },
        { title: 'Complete amenities', text: 'Swimming pool, retail area, gym, playground, restaurant, cafe, lounge and community spaces on site.' },
        { title: 'Value growth potential', text: 'Live in it or holiday in it, while the value holds and grows as Quy Nhon’s infrastructure, tourism and economy develop.' },
        { title: 'A resort lifestyle', text: 'Watch the sunrise over the sea from your balcony, enjoy the natural sea breeze and a lively square right at your door.' }
      ]
    },
    amenities: {
      inside: ['Swimming pool', 'Gym and yoga room', 'Retail area', 'Mini bar', 'Restaurant and cafe', 'Internal park', 'Jogging track', 'Children’s playground', 'Co-working space', 'Community area'],
      outside: [
        'Quy Nhon Square', 'Sea Square', 'Co.opmart Quy Nhon', 'Quy Nhon night market', 'Ngo Van So Secondary School', 'Quy Nhon University',
        'Binh Dinh General Hospital', 'Provincial Military Command', 'Hai Au Bien Cuong Hotel', 'Muong Thanh Hotel', 'Amusement park', 'Children’s park', 'Quy Nhon Port'
      ],
      gallery: [{ caption: 'Reception lobby' }, { caption: 'Infinity pool' }, { caption: 'Rooftop' }, { caption: 'Internal park' }, { caption: 'Restaurant' }, { caption: 'Mini bar' }]
    },
    floors: [
      ['Ground floor', 'Reception lobby, retail area'],
      ['Floors 3 – 39', 'Sea-view apartments: Studio, 1BR, 2BR, corner 2BR (35 – 77 m²)'],
      ['Floor 21', 'Amenity floor: swimming pool, fresh-water showers, jacuzzi, children’s play area'],
      ['Floor 40', 'Rooftop amenities']
    ],
    layouts: [{ label: 'Studio' }, { label: '2 bedrooms' }, { label: 'Corner 2 bedrooms' }],
    design:
      'Soft shapes inspired by ocean waves, wide glass facades and open balconies maximise sea views, breeze and natural light.',
    gallery: [{ caption: 'Daytime perspective' }, { caption: 'Night-time perspective' }, { caption: 'Project design' }],
    policies: [
      { title: 'Interest support', items: ['0% interest support for 24 months'] },
      { title: 'Flexible payment', items: ['Pay 70% upfront: 8% discount', 'Pay 50% upfront: 5% discount', 'Early payment: 2% discount', 'Excluding VAT and maintenance fee'] },
      { title: 'Multi-unit discount', items: ['2–3 units: 1% discount', '4–7 units: 2% discount', '8 units or more: 3% discount'] },
      { title: 'Property management', items: ['Free property management for 2 years from handover'] }
    ],
    policyNote: 'Reference policy that may change with each sales phase. Official information is announced by the developer.',
    progress: {
      updated: 'July 2026',
      summary:
        'The project has been granted Construction Permit No. 14/GPXD by the Binh Dinh Department of Construction. As of May 2026, the developer and main contractor were building the foundations and basements.',
      photos: [{ caption: 'Site update, July 2026' }, { caption: 'Construction, May 2026' }]
    },
    legal: ['Decision on land-use conversion', 'Approved 1/500 detailed plan', 'Construction Permit No. 14/GPXD', 'Land acquired through a public auction'],
    investor: {
      name: 'Quy Nhon 68 Investment Co., Ltd.',
      text: 'The owner and developer of the project, aiming for a real estate complex with long-term value, focusing on build quality, transparent legal status and professional operation.'
    },
    faq: [
      { q: "Where is Q'Terra Quy Nhon?", a: 'No. 1 Ngo May Street, Quy Nhon Nam Ward, Gia Lai Province (former Quy Nhon City), next to Quy Nhon beach and the Sea Square.' },
      { q: 'What property types does the project offer?', a: 'Studio, 1-bedroom, 2-bedroom and corner 2-bedroom apartments from 35 to 77 m².' },
      { q: "Is Q'Terra a good investment?", a: 'The project targets buyers who want an apartment in the centre of a seaside city, for holidays, rental income or long-term holding. Returns depend on the unit and timing, so please talk to a consultant for specific figures.' },
      { q: 'What is the current price?', a: 'Reference prices start from about VND 2 billion per unit (Studio). Official prices are announced by the developer; leave your details or call the hotline for the latest price list and available units.' }
    ],
    ui: {
      seoTitle: "Q'Terra Quy Nhon – Seafront Apartments at 1 Ngo May | Terra Viet Land",
      seoDesc: "Q'Terra Quy Nhon, Vietnam: two 39-storey towers, 864 apartments. Floor plans, reference price list and free consultation.",
      heroAlt: "Q'Terra perspective",
      ctaPrice: 'Get reference price list',
      mapTitle: 'Maps and planning',
      chooseMap: 'Choose a map or floor plan',
      priceTitle: "Q'Terra reference price list 07/2026",
      area: 'Area',
      priceFrom: 'Reference price from',
      getDetailPrice: 'Get detailed price list',
      overviewTitle: 'Project overview',
      locationTitle: 'Central seafront location in Quy Nhon',
      streetsBefore: 'The project borders',
      travel: 'Travel times',
      advantages: '5 location advantages',
      amenitiesTitle: 'On-site and nearby amenities',
      inside: 'On site',
      outside: 'Nearby',
      layoutTitle: 'Floor plans and apartment design',
      layouts: 'Apartment layouts',
      chooseLayout: 'Choose an apartment type',
      zoomLayout: 'Enlarge {name} layout',
      layoutAlt: '{name} apartment layout',
      layoutCaption: '{name} layout',
      progressTitle: 'Progress and legal status',
      getLegal: 'Get legal documents',
      faqTitle: 'Project FAQ',
      formTitle: 'Get the price list',
      formSub: 'Leave your details and a consultant will send you the latest price list, sales policy and available units.',
      hotline: 'Support hotline:',
      plans: {
        'phoi-canh': ['Perspective', "Q'Terra perspective"],
        'vi-tri': ['Location', "Q'Terra location"],
        'tang-3-20': ['Floors 3-11 & 12A-20', 'Floor plan, floors 3-11 and 12A-20'],
        'tang-12': ['Floor 12', 'Floor plan, floor 12'],
        'tang-22-39': ['Floors 22-30 & 32-39', 'Floor plan, floors 22-30 and 32-39'],
        'tang-31': ['Floor 31', 'Floor plan, floor 31']
      }
    }
  },
  zh: {
    "formerName": "Q1 Tower 归仁",
    "tagline": "繁荣之源 – 与自然和谐共生",
    "heroLine": "归仁海滨广场旁的新地标",
    "intro": "Q'Terra 是原 Q1 Tower 归仁项目的新商业名称，位于吴梅街1号，紧邻阮必成广场和归仁海滩。",
    "facts": [
      {
        "label": "栋塔楼，39层"
      },
      {
        "label": "套公寓"
      },
      {
        "label": "开间至转角两居室"
      },
      {
        "value": "20亿越南盾起",
        "label": "每套参考价格"
      }
    ],
    "overview": [
      [
        "项目名称",
        "Q'Terra（原 Q1 Tower 归仁）"
      ],
      [
        "位置",
        "嘉莱省归仁南坊吴梅街1号（原归仁市）"
      ],
      [
        "项目开发商",
        "发达集团（Phat Dat）"
      ],
      [
        "投资方",
        "归仁68投资有限公司"
      ],
      [
        "总面积",
        "5,245 m²"
      ],
      [
        "类型",
        "综合体：公寓、酒店、商业与服务"
      ],
      [
        "规模",
        "2栋塔楼，地上39层，地下3层 – 864套公寓"
      ],
      [
        "户型面积",
        "35 – 77 m²（开间、一居室、两居室、转角两居室）"
      ],
      [
        "亮点",
        "直面归仁海滩与阮必成广场"
      ]
    ],
    "products": [
      {
        "title": "开间公寓",
        "price": "20亿越南盾/套"
      },
      {
        "title": "一居室公寓",
        "price": "23亿越南盾/套"
      },
      {
        "title": "两居室公寓",
        "price": "30亿越南盾/套"
      },
      {
        "title": "转角两居室公寓",
        "price": "35亿越南盾/套"
      }
    ],
    "productOptions": [
      "开间",
      "一居室",
      "两居室",
      "转角两居室"
    ],
    "priceNote": "参考价格，非开发商正式价格表。海景房源位于3至39层。",
    "location": {
      "lead": "Q'Terra 坐落于归仁海滨中心仅存的稀缺地块之上。住户只需几分钟即可到达海滩、广场、商业街、学校和医院。",
      "streets": [
        "吴梅街",
        "典红街",
        "安阳王街",
        "阮必成街",
        "阮惠街",
        "春耀街"
      ],
      "distances": [
        {
          "place": "归仁港",
          "time": "5分钟"
        },
        {
          "place": "施耐港",
          "time": "5分钟"
        },
        {
          "place": "洪沽海滩",
          "time": "25分钟"
        },
        {
          "place": "风口湾",
          "time": "30分钟"
        },
        {
          "place": "符吉机场",
          "time": "45分钟"
        }
      ],
      "advantages": [
        {
          "title": "临海而居",
          "text": "海景公寓，项目竣工后非常适合度假出租。"
        },
        {
          "title": "基础设施加速投资",
          "text": "归仁正大力投资交通：符吉机场、国际海港、高速公路及区域道路。"
        },
        {
          "title": "配套完善",
          "text": "内部设有游泳池、商业区、健身房、游乐区、餐厅、咖啡厅、休息室和社区空间。"
        },
        {
          "title": "增值潜力",
          "text": "自住或度假皆宜，随着归仁基础设施、旅游和经济的发展，资产价值稳中有升。"
        },
        {
          "title": "度假式生活",
          "text": "在阳台上观海上日出，享受自然海风，热闹的广场就在家门口。"
        }
      ]
    },
    "amenities": {
      "inside": [
        "游泳池",
        "健身与瑜伽室",
        "商业区",
        "迷你吧",
        "餐厅与咖啡厅",
        "内部公园",
        "慢跑道",
        "儿童游乐区",
        "共享办公空间",
        "社区活动区"
      ],
      "outside": [
        "归仁广场",
        "海滨广场",
        "Co.opmart 归仁",
        "归仁夜市",
        "吴文楚中学",
        "归仁大学",
        "平定综合医院",
        "省军事指挥部",
        "海鸥边疆酒店",
        "Muong Thanh 酒店",
        "游乐园",
        "儿童公园",
        "归仁港"
      ],
      "gallery": [
        {
          "caption": "接待大堂"
        },
        {
          "caption": "无边泳池"
        },
        {
          "caption": "屋顶"
        },
        {
          "caption": "内部公园"
        },
        {
          "caption": "餐厅"
        },
        {
          "caption": "迷你吧"
        }
      ]
    },
    "floors": [
      [
        "首层",
        "接待大堂、商业区"
      ],
      [
        "3 – 39层",
        "海景公寓：开间、一居室、两居室、转角两居室（35 – 77 m²）"
      ],
      [
        "21层",
        "配套层：游泳池、淡水淋浴、按摩池、儿童游乐区"
      ],
      [
        "40层",
        "屋顶配套"
      ]
    ],
    "layouts": [
      {
        "label": "开间"
      },
      {
        "label": "两居室"
      },
      {
        "label": "转角两居室"
      }
    ],
    "design": "柔和造型灵感源自海浪，宽阔玻璃幕墙与开放式阳台，最大化海景、海风与自然采光。",
    "gallery": [
      {
        "caption": "日景效果图"
      },
      {
        "caption": "夜景效果图"
      },
      {
        "caption": "项目设计"
      }
    ],
    "policies": [
      {
        "title": "贴息支持",
        "items": [
          "24个月0%利息支持"
        ]
      },
      {
        "title": "灵活付款",
        "items": [
          "首付70%：优惠8%",
          "首付50%：优惠5%",
          "提前付款：优惠2%",
          "不含增值税和维修基金"
        ]
      },
      {
        "title": "多套优惠",
        "items": [
          "2–3套：优惠1%",
          "4–7套：优惠2%",
          "8套及以上：优惠3%"
        ]
      },
      {
        "title": "物业管理",
        "items": [
          "交房起免费物业管理2年"
        ]
      }
    ],
    "policyNote": "参考政策，可能随各销售阶段调整。以开发商正式公布为准。",
    "progress": {
      "updated": "2026年7月",
      "summary": "项目已获平定省建设厅颁发第14/GPXD号建设许可证。截至2026年5月，开发商与总承包商正在进行基础和地下室施工。",
      "photos": [
        {
          "caption": "2026年7月工地现场"
        },
        {
          "caption": "2026年5月施工现场"
        }
      ]
    },
    "legal": [
      "土地用途转换决定",
      "1/500详细规划获批",
      "第14/GPXD号建设许可证",
      "通过公开拍卖取得土地"
    ],
    "investor": {
      "name": "归仁68投资有限公司",
      "text": "项目业主及开发商，致力于打造具有长期价值的房地产综合体，注重施工质量、法律透明和专业运营。"
    },
    "faq": [
      {
        "q": "Q'Terra 归仁在哪里？",
        "a": "嘉莱省归仁南坊吴梅街1号（原归仁市），紧邻归仁海滩和海滨广场。"
      },
      {
        "q": "项目有哪些产品类型？",
        "a": "开间、一居室、两居室和转角两居室公寓，面积35至77 m²。"
      },
      {
        "q": "Q'Terra 值得投资吗？",
        "a": "项目面向希望在滨海城市中心拥有公寓的客户，可度假、出租或长期持有。收益取决于具体房源和时机，请与顾问沟通获取具体数据。"
      },
      {
        "q": "目前价格是多少？",
        "a": "参考价格约每套20亿越南盾起（开间）。正式价格以开发商公布为准；请留下联系方式或拨打热线获取最新价格表和可售房源。"
      }
    ],
    "ui": {
      "seoTitle": "Q'Terra 归仁 – 吴梅街1号海景公寓 | Terra Viet Land",
      "seoDesc": "越南归仁 Q'Terra：两栋39层塔楼，864套公寓。平面图、参考价格表及免费咨询。",
      "heroAlt": "Q'Terra 效果图",
      "ctaPrice": "获取参考价格表",
      "mapTitle": "区位与规划",
      "chooseMap": "选择区位图或平面图",
      "priceTitle": "Q'Terra 参考价格表 07/2026",
      "area": "面积",
      "priceFrom": "参考价格",
      "getDetailPrice": "获取详细价格表",
      "overviewTitle": "项目概况",
      "locationTitle": "归仁海滨中心位置",
      "streetsBefore": "项目四至",
      "travel": "通行时间",
      "advantages": "5大区位优势",
      "amenitiesTitle": "内部及周边配套",
      "inside": "内部配套",
      "outside": "周边配套",
      "layoutTitle": "平面图与户型设计",
      "layouts": "户型图",
      "chooseLayout": "选择户型",
      "zoomLayout": "放大 {name} 户型图",
      "layoutAlt": "{name} 公寓户型图",
      "layoutCaption": "{name} 户型",
      "progressTitle": "进度与法律状况",
      "getLegal": "获取法律文件",
      "faqTitle": "项目常见问题",
      "formTitle": "获取价格表",
      "formSub": "留下您的联系方式，顾问将为您发送最新价格表、销售政策和可售房源。",
      "hotline": "咨询热线：",
      "plans": {
        "phoi-canh": [
          "效果图",
          "Q'Terra 效果图"
        ],
        "vi-tri": [
          "位置",
          "Q'Terra 区位"
        ],
        "tang-3-20": [
          "3-11层及12A-20层",
          "3-11层及12A-20层平面图"
        ],
        "tang-12": [
          "12层",
          "12层平面图"
        ],
        "tang-22-39": [
          "22-30层及32-39层",
          "22-30层及32-39层平面图"
        ],
        "tang-31": [
          "31层",
          "31层平面图"
        ]
      }
    }
  }
}
