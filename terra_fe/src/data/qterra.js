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
  ru: {
    formerName: 'Q1 Tower Куинён',
    tagline: 'Источник процветания – в гармонии с природой',
    heroLine: 'Новый символ у Морской площади Куинёна',
    intro:
      "Q'Terra – новое коммерческое название проекта, ранее известного как Q1 Tower Quy Nhon. Комплекс находится по адресу ул. Нго Май, 1, прямо у площади Нгуен Тат Тхань и пляжа Куинёна.",
    facts: [
      { label: 'башни, 39 этажей' },
      { label: 'апартаментов' },
      { label: 'от студии до угловой 2-спальной' },
      { value: 'От 2 млрд', label: 'донгов – ориентир. цена' }
    ],
    overview: [
      ['Название', "Q'Terra (ранее Q1 Tower Quy Nhon)"],
      ['Адрес', 'ул. Нго Май, 1, район Куинён-Нам, провинция Зялай (бывший город Куинён)'],
      ['Девелопер', 'Phat Dat Group'],
      ['Инвестор', 'ООО «Куинён 68 Инвестмент»'],
      ['Общая площадь', '5 245 м²'],
      ['Тип', 'Многофункциональный комплекс: апартаменты, отель, торговля и услуги'],
      ['Масштаб', '2 башни, 39 надземных этажей и 3 подземных уровня – 864 апартамента'],
      ['Площадь квартир', '35 – 77 м² (студия, 1 спальня, 2 спальни, угловая 2-спальная)'],
      ['Особенность', 'Прямой вид на пляж Куинёна и площадь Нгуен Тат Тхань']
    ],
    products: [
      { title: 'Студия', price: '2 млрд донгов' },
      { title: 'Апартаменты с 1 спальней', price: '2,3 млрд донгов' },
      { title: 'Апартаменты с 2 спальнями', price: '3 млрд донгов' },
      { title: 'Угловые апартаменты с 2 спальнями', price: '3,5 млрд донгов' }
    ],
    productOptions: ['Студия', '1 спальня', '2 спальни', 'Угловая 2 спальни'],
    priceNote: 'Ориентировочные цены, не являются официальным прайсом застройщика. Квартиры с видом на море – с 3-го по 39-й этаж.',
    location: {
      lead:
        "Q'Terra расположен на одном из последних свободных участков в центре набережной Куинёна. До пляжа, площади, торговых улиц, школ и больниц – всего несколько минут.",
      streets: ['Нго Май', 'Зиен Хонг', 'Ан Зыонг Выонг', 'Нгуен Тат Тхань', 'Нгуен Хюэ', 'Суан Зьеу'],
      distances: [
        { place: 'Порт Куинён', time: '5 мин' },
        { place: 'Порт Тхинай', time: '5 мин' },
        { place: 'Пляж Хон Кхо', time: '25 мин' },
        { place: 'Бухта Эо Зо', time: '30 мин' },
        { place: 'Аэропорт Фукат', time: '45 мин' }
      ],
      advantages: [
        { title: 'Рядом с морем', text: 'Апартаменты с видом на море – удобно сдавать в аренду после завершения проекта.' },
        { title: 'Развивающаяся инфраструктура', text: 'В Куинён активно вкладывают в транспорт: аэропорт Фукат, международный морской порт, скоростные трассы и межрегиональные дороги.' },
        { title: 'Полная инфраструктура', text: 'Бассейн, торговая зона, тренажёрный зал, детская площадка, ресторан, кафе, лаунж и общественные пространства на территории.' },
        { title: 'Потенциал роста стоимости', text: 'Для жизни и отдыха, с сохранением и ростом стоимости по мере развития инфраструктуры, туризма и экономики Куинёна.' },
        { title: 'Курортная атмосфера', text: 'Рассвет над морем с балкона, морской бриз и оживлённая площадь прямо у дома.' }
      ]
    },
    amenities: {
      inside: ['Бассейн', 'Тренажёрный зал и йога', 'Торговая зона', 'Мини-бар', 'Ресторан и кафе', 'Внутренний парк', 'Беговая дорожка', 'Детская площадка', 'Коворкинг', 'Общественная зона'],
      outside: [
        'Площадь Куинёна', 'Морская площадь', 'Co.opmart Куинён', 'Ночной рынок Куинёна', 'Школа Нго Ван Со', 'Университет Куинёна',
        'Больница провинции Биньдинь', 'Военное командование провинции', 'Отель Hai Au Bien Cuong', 'Отель Muong Thanh', 'Парк развлечений', 'Детский парк', 'Порт Куинён'
      ],
      gallery: [{ caption: 'Лобби' }, { caption: 'Бассейн-инфинити' }, { caption: 'Руфтоп' }, { caption: 'Внутренний парк' }, { caption: 'Ресторан' }, { caption: 'Мини-бар' }]
    },
    floors: [
      ['1-й этаж', 'Лобби, торговая зона'],
      ['Этажи 3 – 39', 'Апартаменты с видом на море: студия, 1 и 2 спальни, угловые 2-спальные (35 – 77 м²)'],
      ['21-й этаж', 'Этаж инфраструктуры: бассейн, душевые, джакузи, детская зона'],
      ['40-й этаж', 'Инфраструктура на крыше (руфтоп)']
    ],
    layouts: [{ label: 'Студия' }, { label: '2 спальни' }, { label: 'Угловая 2 спальни' }],
    design:
      'Плавные формы, напоминающие морские волны, большое остекление и открытые балконы дают максимум вида на море, бриза и естественного света.',
    gallery: [{ caption: 'Дневная визуализация' }, { caption: 'Ночная визуализация' }, { caption: 'Архитектура проекта' }],
    policies: [
      { title: 'Субсидия по ставке', items: ['0% по кредиту на 24 месяца'] },
      { title: 'Гибкая оплата', items: ['Оплата 70% сразу: скидка 8%', 'Оплата 50% сразу: скидка 5%', 'Ускоренная оплата: скидка 2%', 'Без учёта НДС и взноса на обслуживание'] },
      { title: 'Скидка за несколько квартир', items: ['2–3 квартиры: скидка 1%', '4–7 квартир: скидка 2%', 'От 8 квартир: скидка 3%'] },
      { title: 'Управление', items: ['Бесплатное управление 2 года с момента передачи квартиры'] }
    ],
    policyNote: 'Условия ориентировочные и могут меняться в каждой очереди продаж. Официальную информацию публикует застройщик.',
    progress: {
      updated: 'Июль 2026',
      summary:
        'Проект получил разрешение на строительство № 14/GPXD от Департамента строительства провинции Биньдинь. По данным на май 2026 года, застройщик и генподрядчик ведут работы по фундаменту и подземной части.',
      photos: [{ caption: 'Ход строительства, июль 2026' }, { caption: 'Строительство, май 2026' }]
    },
    legal: ['Решение об изменении назначения земли', 'Утверждённый детальный план 1/500', 'Разрешение на строительство № 14/GPXD', 'Участок приобретён на открытом аукционе'],
    investor: {
      name: 'ООО «Куинён 68 Инвестмент»',
      text: 'Владелец и девелопер проекта, создающий комплекс с долгосрочной ценностью: качество строительства, прозрачный юридический статус и профессиональное управление.'
    },
    faq: [
      { q: "Где находится Q'Terra Quy Nhon?", a: 'ул. Нго Май, 1, район Куинён-Нам, провинция Зялай (бывший город Куинён), рядом с пляжем и Морской площадью.' },
      { q: 'Какие типы недвижимости есть в проекте?', a: 'Студии, апартаменты с 1 и 2 спальнями и угловые 2-спальные площадью от 35 до 77 м².' },
      { q: "Подходит ли Q'Terra для инвестиций?", a: 'Проект рассчитан на покупателей, которые хотят квартиру в центре приморского города – для отдыха, сдачи в аренду или долгосрочного владения. Доходность зависит от квартиры и момента покупки, поэтому за конкретными цифрами обратитесь к специалисту.' },
      { q: 'Какая сейчас цена?', a: 'Ориентировочная цена – от 2 млрд донгов за квартиру (студия). Официальные цены публикует застройщик; чтобы получить актуальный прайс и список свободных квартир, оставьте заявку или позвоните на горячую линию.' }
    ],
    ui: {
      seoTitle: "Q'Terra Куинён – апартаменты у моря, ул. Нго Май 1 | Terra Viet Land",
      seoDesc: "Q'Terra, Куинён (Вьетнам): две 39-этажные башни, 864 апартамента. Планировки, ориентировочные цены и бесплатная консультация.",
      heroAlt: "Визуализация Q'Terra",
      ctaPrice: 'Получить ориентировочный прайс',
      mapTitle: 'Карты и планировки',
      chooseMap: 'Выберите карту или планировку',
      priceTitle: "Ориентировочные цены Q'Terra, 07/2026",
      area: 'Площадь',
      priceFrom: 'Цена от',
      getDetailPrice: 'Получить подробный прайс',
      overviewTitle: 'Обзор проекта',
      locationTitle: 'Центр набережной Куинёна',
      streetsBefore: 'Проект примыкает к улицам',
      travel: 'Время в пути',
      advantages: '5 преимуществ расположения',
      amenitiesTitle: 'Инфраструктура комплекса и района',
      inside: 'На территории',
      outside: 'Поблизости',
      layoutTitle: 'Планировки и дизайн квартир',
      layouts: 'Планировки квартир',
      chooseLayout: 'Выберите тип квартиры',
      zoomLayout: 'Увеличить планировку: {name}',
      layoutAlt: 'Планировка: {name}',
      layoutCaption: 'Планировка: {name}',
      progressTitle: 'Ход строительства и документы',
      getLegal: 'Получить юридические документы',
      faqTitle: 'Вопросы о проекте',
      formTitle: 'Получить прайс',
      formSub: 'Оставьте контакты, и специалист пришлёт актуальный прайс, условия продажи и список свободных квартир.',
      hotline: 'Горячая линия:',
      plans: {
        'phoi-canh': ['Визуализация', "Визуализация Q'Terra"],
        'vi-tri': ['Расположение', "Расположение Q'Terra"],
        'tang-3-20': ['Этажи 3-11 и 12A-20', 'Планировка этажей 3-11 и 12A-20'],
        'tang-12': ['12-й этаж', 'Планировка 12-го этажа'],
        'tang-22-39': ['Этажи 22-30 и 32-39', 'Планировка этажей 22-30 и 32-39'],
        'tang-31': ['31-й этаж', 'Планировка 31-го этажа']
      }
    }
  }
}
