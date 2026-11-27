// Cyra Estero Quy Nhơn – nguồn: cyraestero.vn (web chính thức CNT Group) và bộ tài liệu bán hàng CNT (11/2026)
// Ảnh lấy từ web chủ đầu tư. Muốn thay ảnh: Admin › Kho ảnh › Cyra Estero (ảnh tải lên sẽ được ưu tiên hiển thị).
const W = 'https://cyraestero.vn/wp-content/uploads/'

export const cyraestero = {
  code: 'CyraEstero',
  name: 'Cyra Estero Quy Nhơn',
  shortName: 'Cyra Estero',
  path: '/cyra-estero',
  tagline: 'Đặc quyền sống chất bên sông',
  heroLine: 'Chạm đến chuẩn sống mới tại phố biển Quy Nhơn',
  intro:
    'Cyra Estero Quy Nhơn là dự án căn hộ của CNT Group tọa lạc mặt tiền đường Huỳnh Tấn Phát, ngay bên dòng sông Hà Thanh, cạnh cầu Huỳnh Tấn Phát và nút giao 3 tuyến đường Huỳnh Tấn Phát – Lê Trọng Tấn – Hoàng Văn Thái. Dự án cao 18 tầng với 210 căn hộ và 8 căn shophouse, 100% căn hộ có lô gia, hướng đến các gia đình trẻ yêu thích nhịp sống đô thị hòa cùng không gian sông nước.',
  phoSong: 'Nơi nhịp sống đô thị giao hòa cùng dòng Hà Thanh, mở ra một không gian sống hiện đại, khoáng đạt và đầy cảm hứng.',

  hero: {
    desktop: W + '2026/10/keyvisual-01.jpg',
    mobile: W + '2026/10/keyvisual-mo-01.jpg'
  },
  ogImage: W + '2026/10/overview-bg.jpg',
  overviewBg: W + '2026/10/overview-bg.jpg',

  facts: [
    { value: '18', label: 'tầng nổi · 2 tầng hầm' },
    { value: '210', label: 'căn hộ · 8 shophouse' },
    { value: '100%', label: 'căn hộ có lô gia' },
    { value: '25+', label: 'tiện ích nội khu' }
  ],

  overview: [
    ['Tên dự án', 'Cyra Estero Quy Nhơn'],
    ['Chủ đầu tư', 'CNT Group (hơn 40 năm hoạt động, niêm yết HOSE)'],
    ['Vị trí', 'Mặt tiền đường Huỳnh Tấn Phát, phường Quy Nhơn, tỉnh Gia Lai – giáp sông Hà Thanh, cạnh cầu Huỳnh Tấn Phát'],
    ['Quy mô', '18 tầng nổi, 2 tầng hầm'],
    ['Sản phẩm', '210 căn hộ và 8 căn shophouse; 14 căn/tầng'],
    ['Loại căn hộ', 'Studio, 1PN+1, 2PN, 2PN+1, 3PN'],
    ['Diện tích căn hộ', '32,18 m² – 73,14 m² (thông thủy)'],
    ['Tiện ích', 'Hơn 25 tiện ích nội khu: hồ bơi tràn bờ, phòng gym, BBQ và đường dạo bộ ven sông, khu thể thao, khu vui chơi thiếu nhi...'],
    ['Tổng thầu', 'DECOFI'],
    ['Tư vấn thiết kế', 'GKARCHI'],
    ['Ngân hàng tài trợ', 'Vietcombank, BIDV (ký thỏa thuận tài trợ tháng 10/2026)'],
    ['Tiến độ', 'Tháng 9/2026: đang thi công hệ thống móng hầm'],
    ['Sales Gallery', 'Nút giao Huỳnh Tấn Phát – Lê Trọng Tấn – Hoàng Văn Thái']
  ],

  location: {
    map: W + '2026/11/location-map.jpg',
    mapMobile: W + '2026/11/location-map-mo.jpg',
    lead: 'Giáp sông, cạnh cầu, ngay giao lộ 3 tuyến đường lớn Huỳnh Tấn Phát – Lê Trọng Tấn – Hoàng Văn Thái, Cyra Estero kết nối nhanh tới trung tâm phố biển và các tiện ích lớn của Quy Nhơn.',
    groups: [
      { time: '5', places: ['Đại học FPT Quy Nhơn', 'Chợ Dinh', 'Quảng trường biển Nguyễn Tất Thành', 'Sân vận động Quy Nhơn', 'BV Đa khoa Trung tâm Gia Lai'] },
      { time: '10', places: ['Siêu thị GO! Quy Nhơn', 'MM Mega Market', 'Đại học Quy Nhơn', 'iSchool Quy Nhơn', 'Đại học Quang Trung'] },
      { time: '20', places: ['KDL biển Kỳ Co – Eo Gió', 'Làng chài Nhơn Lý', 'FLC Zoo Safari Park', 'Sân bay Quốc tế Phù Cát'] }
    ]
  },

  reasons: [
    { title: 'Vị trí đắc địa', text: 'Giáp sông, cạnh cầu, ngay giao lộ 3 tuyến đường lớn Huỳnh Tấn Phát – Lê Trọng Tấn – Hoàng Văn Thái.', img: W + '2026/11/vi-tri-dac-dia.jpg' },
    { title: 'An yên bên dòng Hà Thanh', text: 'Tầm nhìn hướng dòng Hà Thanh mở ra không gian khoáng đạt, mang đến cảm giác thư thái giữa phố biển, để mỗi lần trở về là một khoảng lắng bình yên bên sông.', img: W + '2026/10/reason-img-02.jpg' },
    { title: 'Hơn 25 tiện ích hiện đại', text: 'Từ hồ bơi, phòng gym đến đường dạo bộ và BBQ ven sông, hệ tiện ích đa dạng đáp ứng nhu cầu vận động, thư giãn và gắn kết của cả gia đình.', img: W + '2026/11/tien-ich.jpg' },
    { title: '100% căn hộ có lô gia', text: 'Lô gia riêng trong từng căn hộ tạo khoảng mở thoáng đãng, để gia chủ đón gió, chăm chút mảng xanh và tận hưởng những phút giây thư giãn ngay tại tổ ấm.', img: W + '2026/11/can-ho-co-logia.jpg' },
    { title: 'Chủ đầu tư uy tín', text: 'Kế thừa nền tảng hơn 40 năm của CNT Group, dự án được kiến tạo với định hướng chú trọng chất lượng công trình và giá trị sống lâu dài cho cộng đồng cư dân.', img: W + '2026/11/chu-dau-tu-uy-tin.jpg' },
    { title: 'Pháp lý chuẩn chỉnh', text: 'Thông tin pháp lý rõ ràng, minh bạch tạo nền tảng an tâm, giúp khách hàng chủ động tìm hiểu, cân nhắc lựa chọn và vững tin hơn trên hành trình an cư.', img: W + '2026/11/phap-ly-chuan-chin.jpg' }
  ],

  amenities: {
    intro: 'Mỗi ngày sống tại Cyra Estero là một hành trình tận hưởng trọn vẹn với hơn 25 tiện ích nội khu đa dạng.',
    highlights: [
      { title: 'Đường dạo bộ ven sông Hà Thanh', img: W + '2026/11/duong-dao-bo-ven-song-ha-thanh.jpg' },
      { title: 'Hồ bơi tràn bờ', img: W + '2026/11/ho-boi-tran-bo.jpg' },
      { title: 'Khu thể thao', img: W + '2026/11/khu-the-thao.jpg' },
      { title: 'Đường dạo bộ nội khu', img: W + '2026/11/duong-dao-bo-noi-khu.jpg' },
      { title: 'Khu vui chơi thiếu nhi', img: W + '2026/11/khu-vui-choi-thieu-nhi.jpg' }
    ],
    plans: [
      { key: 'tang-tret', label: 'Tầng trệt', src: W + '2026/10/mat-bang-tien-ich-tang-tret.jpg' },
      { key: 'tang-3', label: 'Tầng 3', src: W + '2026/10/mat-bang-tien-ich-tang-3-1.jpg' },
      { key: 'tang-thuong', label: 'Tầng thượng', src: W + '2026/10/mat-bang-tien-ich-tang-thuong.jpg' }
    ]
  },

  // Mặt bằng tầng điển hình (14 căn/tầng)
  floorPlans: [
    { key: 'tang-3a', label: 'Tầng 3A · 5 · 6 · 12A', src: W + '2026/10/mat-bang-tang-3a-5-6-12.jpg', types: ['Studio', '1PN+1 – 1WC', '2PN – 2WC'] },
    { key: 'tang-7', label: 'Tầng 7 – 12', src: W + '2026/10/mat-bang-tang-7-12-1.jpg', types: ['Studio', '1PN+1 – 1WC', '2PN – 2WC', '2PN+1 – 2WC'] },
    { key: 'tang-14', label: 'Tầng 14 – 18', src: W + '2026/11/mat-bang-tang-14-18.jpg', types: ['Studio', '1PN+1 – 1WC', '2PN – 2WC', '3PN – 2WC'] }
  ],

  // Layout căn hộ điển hình (diện tích theo tài liệu bán hàng CNT)
  // image: tải ảnh layout lên Admin › Kho ảnh › Cyra Estero › "Mặt bằng", đặt chú thích đúng mã căn (VD: ST.01) để tự hiện ở đây
  units: [
    { code: 'ST.01', type: 'Studio', rooms: 'Studio – 1WC', net: '32,19', gross: '36,00', color: '#9cc79a', note: 'Phòng khách + ngủ liên thông, bếp, vệ sinh, lô gia' },
    { code: 'A.02', type: '1PN+1', rooms: '1PN+1 – 1WC', net: '46,84', gross: '53,19', color: '#e9cf6b', note: 'Phòng khách, bàn ăn, phòng ngủ, phòng đa năng, lô gia' },
    { code: 'A.06', type: '1PN+1', rooms: '1PN+1 – 1WC', net: '48,16', gross: '56,62', color: '#e9cf6b', note: 'Phòng khách, bàn ăn, phòng ngủ, phòng đa năng, lô gia' },
    { code: 'B.03', type: '2PN', rooms: '2PN – 2WC', net: '56,74', gross: '62,03', color: '#eaa6a6', note: 'Phòng khách, bàn ăn, 2 phòng ngủ, 2 vệ sinh, lô gia' },
    { code: 'C.02', type: '2PN+1', rooms: '2PN+1 – 2WC', net: '73,13', gross: '80,87', color: '#9ec3e6', note: 'Phòng khách, bàn ăn, 2 phòng ngủ (1 master), phòng đa năng, giặt phơi, lô gia' },
    { code: 'C.01', type: '3PN', rooms: '3PN – 2WC', net: '73,14', gross: '80,87', color: '#9ec3e6', note: 'Phòng khách, bàn ăn, 3 phòng ngủ (1 master), 2 vệ sinh, giặt phơi, lô gia' }
  ],

  // Bảng giá: chủ đầu tư chưa công bố giá -> hiển thị "Liên hệ". Cập nhật giá tại Admin › Bảng giá › Cyra Estero
  products: [
    { key: 'studio', title: 'Căn hộ Studio', area: '32,19 m²', price: 'Liên hệ', image: W + '2026/10/phong-khach-1.jpg' },
    { key: '1pn', title: 'Căn hộ 1PN+1', area: '46,84 – 48,16 m²', price: 'Liên hệ', image: W + '2026/11/can-ho-co-logia.jpg' },
    { key: '2pn', title: 'Căn hộ 2PN', area: '56,74 m²', price: 'Liên hệ', image: W + '2026/10/reason-img-02.jpg' },
    { key: '2pn1', title: 'Căn hộ 2PN+1', area: '73,13 m²', price: 'Liên hệ', image: W + '2026/11/view-song.jpg' },
    { key: '3pn', title: 'Căn hộ 3PN', area: '73,14 m²', price: 'Liên hệ', image: W + '2026/10/overview-bg.jpg' },
    { key: 'shophouse', title: 'Shophouse', area: '8 căn khối đế', price: 'Liên hệ', image: W + '2026/11/vi-tri-dac-dia.jpg' }
  ],
  productOptions: ['Studio', '1PN+1', '2PN', '2PN+1', '3PN', 'Shophouse'],

  gallery: [
    { src: W + '2026/11/view-song.jpg', caption: 'Phối cảnh Cyra Estero bên sông Hà Thanh' },
    { src: W + '2026/10/keyvisual-02.jpg', caption: 'Phối cảnh dự án' },
    { src: W + '2026/10/phoi-canh-tien-ich-thumb.jpg', caption: 'Phối cảnh tiện ích' },
    { src: W + '2026/10/phong-khach-1.jpg', caption: 'Phòng khách căn hộ mẫu' },
    { src: W + '2026/11/ho-boi-tran-bo.jpg', caption: 'Hồ bơi tràn bờ' },
    { src: W + '2026/11/duong-dao-bo-ven-song-ha-thanh.jpg', caption: 'Đường dạo bộ ven sông Hà Thanh' },
    { src: W + '2026/10/overview-bg.jpg', caption: 'Không gian phố sông' },
    { src: W + '2026/11/khu-vui-choi-thieu-nhi.jpg', caption: 'Khu vui chơi thiếu nhi' }
  ],

  videos: [
    { id: 'AhJjXfQy8Ec', title: 'Phim giới thiệu Cyra Estero Quy Nhơn', poster: 'https://i.ytimg.com/vi/AhJjXfQy8Ec/hqdefault.jpg' },
    { id: 'cIsLS7h-23A', title: 'Video dự án Cyra Estero Quy Nhơn', poster: 'https://i.ytimg.com/vi/cIsLS7h-23A/hqdefault.jpg' }
  ],

  brochure: { title: 'Thông tin dự án Cyra Estero (PDF · 6 MB)', url: W + '2026/10/thong-tin-du-an.pdf', cover: W + '2026/10/document-img-01.jpg' },

  partners: [
    { role: 'Chủ đầu tư', name: 'CNT Group', logo: W + '2026/10/logo-img-01.svg' },
    { role: 'Tổng thầu xây dựng', name: 'DECOFI', logo: W + '2026/10/logo-img-02.svg' },
    { role: 'Tư vấn thiết kế', name: 'GKARCHI', logo: W + '2026/10/logo-img-03.png' },
    { role: 'Ngân hàng tài trợ', name: 'Vietcombank – BIDV', logo: W + '2026/11/Vietcombank-BIDV.svg' }
  ],

  faq: [
    { q: 'Cyra Estero Quy Nhơn nằm ở đâu?', a: 'Dự án nằm mặt tiền đường Huỳnh Tấn Phát, phường Quy Nhơn, tỉnh Gia Lai, giáp sông Hà Thanh, cạnh cầu Huỳnh Tấn Phát và ngay nút giao Huỳnh Tấn Phát – Lê Trọng Tấn – Hoàng Văn Thái.' },
    { q: 'Chủ đầu tư dự án là ai?', a: 'Dự án do CNT Group phát triển; tổng thầu DECOFI, tư vấn thiết kế GKARCHI. Vietcombank và BIDV đã ký thỏa thuận tài trợ dự án.' },
    { q: 'Dự án có những loại căn hộ nào?', a: 'Studio (32,19 m²), 1PN+1 (46,84 – 48,16 m²), 2PN (56,74 m²), 2PN+1 (73,13 m²) và 3PN (73,14 m²), diện tích thông thủy; mỗi tầng 14 căn, 100% căn hộ có lô gia. Ngoài ra có 8 căn shophouse.' },
    { q: 'Tiến độ xây dựng hiện nay?', a: 'Theo cập nhật tháng 9/2026, dự án đang đẩy mạnh thi công hệ thống móng hầm.' },
    { q: 'Giá bán và chính sách như thế nào?', a: 'Chủ đầu tư chưa công bố bảng giá chính thức. Để lại thông tin, Terra Việt Land – đại lý phân phối F1 – sẽ gửi bảng giá, chính sách và giỏ hàng ngay khi mở bán.' }
  ],
  // Chữ giao diện riêng của trang
  ui: {
    seoTitle: 'Cyra Estero Quy Nhơn – Căn hộ ven sông Hà Thanh của CNT Group | Terra Việt Land',
    seoDesc: 'Cyra Estero Quy Nhơn: 18 tầng, 210 căn hộ Studio – 3PN (32–73 m²), 100% có lô gia, hơn 25 tiện ích bên sông Hà Thanh. Xem mặt bằng, layout và đăng ký nhận bảng giá.',
    street: 'Đường Huỳnh Tấn Phát',
    heroAlt: 'Phối cảnh Cyra Estero Quy Nhơn bên sông Hà Thanh',
    badge: 'Đang nhận đăng ký ưu tiên',
    city: 'Quy Nhơn',
    ctaPrice: 'Nhận bảng giá & giỏ hàng',
    kicker: 'Phố sông',
    riverTitle: 'Sống chất bên dòng Hà Thanh',
    unitArea: 'Diện tích căn hộ',
    developer: 'Chủ đầu tư',
    riverAlt: 'Không gian phố sông Cyra Estero Quy Nhơn',
    loggia: 'căn hộ có lô gia',
    locationTitle: 'Tâm điểm kết nối mọi trải nghiệm',
    mapAlt: 'Bản đồ vị trí Cyra Estero Quy Nhơn',
    minutes: 'phút',
    reasonsTitle: '6 lý do lựa chọn Cyra Estero',
    amenitiesTitle: 'Hơn 25 tiện ích nội khu',
    amenityPlans: 'Mặt bằng tiện ích',
    chooseAmenityPlan: 'Chọn mặt bằng tiện ích',
    amenityPlanAlt: 'Mặt bằng tiện ích {name} Cyra Estero',
    floorTitle: 'Mặt bằng tầng điển hình',
    floorSub: '14 căn hộ mỗi tầng · 100% căn có lô gia',
    chooseFloor: 'Chọn mặt bằng tầng',
    floorAlt: 'Mặt bằng {name} Cyra Estero Quy Nhơn',
    perFloor: '14 căn / tầng',
    unitTypes: 'Loại căn hộ',
    zoomHint: 'Rê chuột (hoặc chạm) lên mặt bằng để phóng to. Thông số mang tính tham khảo, chính thức theo hợp đồng mua bán.',
    layoutTitle: 'Layout căn hộ',
    layoutSub: 'Diện tích theo tài liệu bán hàng của chủ đầu tư',
    chooseUnit: 'Chọn loại căn hộ',
    unitLayoutAlt: 'Layout căn hộ {name} Cyra Estero',
    unitPosAlt: 'Vị trí căn {name} trên mặt bằng tầng',
    unitPos: 'Vị trí căn {name} trên mặt bằng tầng',
    unitTitle: 'Căn hộ {name}',
    netArea: 'Diện tích thông thủy',
    grossArea: 'Diện tích tim tường',
    unitPrice: 'Nhận giá căn {name}',
    productsTitle: 'Sản phẩm & bảng giá Cyra Estero',
    productsSub: 'Chủ đầu tư chưa công bố giá chính thức. Đăng ký để nhận bảng giá và chính sách sớm nhất.',
    area: 'Diện tích',
    price: 'Giá',
    getDetailPrice: 'Nhận bảng giá chi tiết',
    mediaTitle: 'Thư viện hình ảnh & video',
    brochureAlt: 'Tài liệu dự án Cyra Estero',
    brochureSub: 'Tải tài liệu giới thiệu dự án',
    builtBy: 'Kiến tạo bởi',
    agentBefore: 'Terra Việt Land là',
    agentStrong: 'đại lý phân phối F1',
    agentAfter: 'chính thức của dự án.',
    overviewTitle: 'Tổng quan dự án',
    overviewNote: 'Thông tin, hình ảnh mang tính tham khảo và có thể thay đổi theo chủ đầu tư. Thông số chính thức theo hợp đồng mua bán.',
    faqTitle: 'Hỏi đáp về dự án',
    formTitle: 'Đăng ký nhận giá Cyra Estero',
    formSub: 'Để lại thông tin, chuyên viên sẽ gửi bảng giá, chính sách và giỏ hàng ngay khi chủ đầu tư công bố.',
    hotline: 'Hotline hỗ trợ:'
  }
}

// ---------------- BẢN DỊCH ----------------
export const cyraesteroI18n = {
  en: {
    name: 'Cyra Estero Quy Nhon',
    tagline: 'The privilege of quality riverside living',
    heroLine: 'A new standard of living in seaside Quy Nhon',
    intro:
      'Cyra Estero Quy Nhon is an apartment project by CNT Group fronting Huynh Tan Phat Street, right on the Ha Thanh River, next to Huynh Tan Phat Bridge and the junction of Huynh Tan Phat – Le Trong Tan – Hoang Van Thai streets. The 18-floor building has 210 apartments and 8 shophouses, every apartment has a loggia, and it is designed for young families who love city life by the water.',
    phoSong: 'Where city life meets the Ha Thanh River, opening up a modern, airy and inspiring place to live.',
    facts: [{ label: 'floors · 2 basements' }, { label: 'apartments · 8 shophouses' }, { label: 'of apartments have a loggia' }, { label: 'on-site amenities' }],
    overview: [
      ['Project name', 'Cyra Estero Quy Nhon'],
      ['Developer', 'CNT Group (over 40 years in business, listed on HOSE)'],
      ['Location', 'Fronting Huynh Tan Phat Street, Quy Nhon Ward, Gia Lai Province – on the Ha Thanh River, next to Huynh Tan Phat Bridge'],
      ['Scale', '18 floors above ground, 2 basements'],
      ['Products', '210 apartments and 8 shophouses; 14 units per floor'],
      ['Apartment types', 'Studio, 1BR+1, 2BR, 2BR+1, 3BR'],
      ['Apartment sizes', '32.18 m² – 73.14 m² (net)'],
      ['Amenities', 'More than 25 on-site amenities: infinity pool, gym, riverside BBQ and promenade, sports area, children’s playground...'],
      ['Main contractor', 'DECOFI'],
      ['Design consultant', 'GKARCHI'],
      ['Financing banks', 'Vietcombank, BIDV (financing agreement signed in October 2026)'],
      ['Progress', 'September 2026: basement foundations under construction'],
      ['Sales gallery', 'Junction of Huynh Tan Phat – Le Trong Tan – Hoang Van Thai']
    ],
    location: {
      lead: 'On the river, next to the bridge and right at the junction of three main roads – Huynh Tan Phat, Le Trong Tan and Hoang Van Thai – Cyra Estero offers quick access to the seaside centre and Quy Nhon’s major amenities.',
      groups: [
        { places: ['FPT University Quy Nhon', 'Dinh Market', 'Nguyen Tat Thanh Sea Square', 'Quy Nhon Stadium', 'Gia Lai Central General Hospital'] },
        { places: ['GO! Quy Nhon supermarket', 'MM Mega Market', 'Quy Nhon University', 'iSchool Quy Nhon', 'Quang Trung University'] },
        { places: ['Ky Co – Eo Gio beach resort area', 'Nhon Ly fishing village', 'FLC Zoo Safari Park', 'Phu Cat International Airport'] }
      ]
    },
    reasons: [
      { title: 'Prime location', text: 'On the river, next to the bridge, right at the junction of Huynh Tan Phat – Le Trong Tan – Hoang Van Thai.' },
      { title: 'Peace by the Ha Thanh River', text: 'Views over the Ha Thanh River open up an airy space and a calm feeling in the middle of the seaside city – every homecoming is a peaceful moment by the river.' },
      { title: 'More than 25 modern amenities', text: 'From the pool and gym to the riverside promenade and BBQ, a wide range of amenities for exercise, relaxation and family time.' },
      { title: 'Every apartment has a loggia', text: 'A private loggia in every apartment brings in fresh air and space for greenery and relaxing moments at home.' },
      { title: 'A reputable developer', text: 'Backed by more than 40 years of CNT Group experience, the project focuses on build quality and long-term living value for residents.' },
      { title: 'Sound legal status', text: 'Clear, transparent legal information gives buyers peace of mind to research, compare and decide with confidence.' }
    ],
    amenities: {
      intro: 'Every day at Cyra Estero is a journey of enjoyment with more than 25 on-site amenities.',
      highlights: [{ title: 'Ha Thanh riverside promenade' }, { title: 'Infinity pool' }, { title: 'Sports area' }, { title: 'Internal walking path' }, { title: 'Children’s playground' }],
      plans: [{ label: 'Ground floor' }, { label: 'Floor 3' }, { label: 'Rooftop' }]
    },
    floorPlans: [
      { label: 'Floors 3A · 5 · 6 · 12A', types: ['Studio', '1BR+1 – 1 bath', '2BR – 2 baths'] },
      { label: 'Floors 7 – 12', types: ['Studio', '1BR+1 – 1 bath', '2BR – 2 baths', '2BR+1 – 2 baths'] },
      { label: 'Floors 14 – 18', types: ['Studio', '1BR+1 – 1 bath', '2BR – 2 baths', '3BR – 2 baths'] }
    ],
    units: [
      { rooms: 'Studio – 1 bath', net: '32.19', gross: '36.00', note: 'Open-plan living and sleeping area, kitchen, bathroom, loggia' },
      { rooms: '1BR+1 – 1 bath', net: '46.84', gross: '53.19', note: 'Living room, dining area, bedroom, multi-purpose room, loggia' },
      { rooms: '1BR+1 – 1 bath', net: '48.16', gross: '56.62', note: 'Living room, dining area, bedroom, multi-purpose room, loggia' },
      { rooms: '2BR – 2 baths', net: '56.74', gross: '62.03', note: 'Living room, dining area, 2 bedrooms, 2 bathrooms, loggia' },
      { rooms: '2BR+1 – 2 baths', net: '73.13', gross: '80.87', note: 'Living room, dining area, 2 bedrooms (1 master), multi-purpose room, laundry, loggia' },
      { rooms: '3BR – 2 baths', net: '73.14', gross: '80.87', note: 'Living room, dining area, 3 bedrooms (1 master), 2 bathrooms, laundry, loggia' }
    ],
    products: [
      { title: 'Studio apartment', area: '32.19 m²', price: 'On request' },
      { title: '1BR+1 apartment', area: '46.84 – 48.16 m²', price: 'On request' },
      { title: '2BR apartment', area: '56.74 m²', price: 'On request' },
      { title: '2BR+1 apartment', area: '73.13 m²', price: 'On request' },
      { title: '3BR apartment', area: '73.14 m²', price: 'On request' },
      { title: 'Shophouse', area: '8 podium units', price: 'On request' }
    ],
    productOptions: ['Studio', '1BR+1', '2BR', '2BR+1', '3BR', 'Shophouse'],
    gallery: [
      { caption: 'Cyra Estero by the Ha Thanh River' }, { caption: 'Project perspective' }, { caption: 'Amenities perspective' }, { caption: 'Show apartment living room' },
      { caption: 'Infinity pool' }, { caption: 'Ha Thanh riverside promenade' }, { caption: 'Riverside living space' }, { caption: 'Children’s playground' }
    ],
    videos: [{ title: 'Cyra Estero Quy Nhon introduction film' }, { title: 'Cyra Estero Quy Nhon project video' }],
    brochure: { title: 'Cyra Estero project information (PDF · 6 MB, Vietnamese)' },
    partners: [{ role: 'Developer' }, { role: 'Main contractor' }, { role: 'Design consultant' }, { role: 'Financing banks' }],
    faq: [
      { q: 'Where is Cyra Estero Quy Nhon?', a: 'The project fronts Huynh Tan Phat Street, Quy Nhon Ward, Gia Lai Province, on the Ha Thanh River, next to Huynh Tan Phat Bridge and right at the Huynh Tan Phat – Le Trong Tan – Hoang Van Thai junction.' },
      { q: 'Who is the developer?', a: 'The project is developed by CNT Group, with DECOFI as main contractor and GKARCHI as design consultant. Vietcombank and BIDV have signed financing agreements for the project.' },
      { q: 'What apartment types are available?', a: 'Studio (32.19 m²), 1BR+1 (46.84 – 48.16 m²), 2BR (56.74 m²), 2BR+1 (73.13 m²) and 3BR (73.14 m²), net area; 14 units per floor and every apartment has a loggia. There are also 8 shophouses.' },
      { q: 'What is the current construction progress?', a: 'As of September 2026, construction of the basement foundations is under way.' },
      { q: 'What are the prices and sales policy?', a: 'The developer has not yet published an official price list. Leave your details and Terra Viet Land – an official F1 distributor – will send you the price list, sales policy and available units as soon as sales open.' }
    ],
    ui: {
      seoTitle: 'Cyra Estero Quy Nhon – Riverside Apartments by CNT Group | Terra Viet Land',
      seoDesc: 'Cyra Estero Quy Nhon, Vietnam: 18 floors, 210 apartments from studio to 3 bedrooms (32–73 m²), every unit with a loggia, 25+ amenities on the Ha Thanh River. Floor plans, layouts and price list.',
      street: 'Huynh Tan Phat Street',
      heroAlt: 'Cyra Estero Quy Nhon by the Ha Thanh River',
      badge: 'Priority registration open',
      city: 'Quy Nhon',
      ctaPrice: 'Get price list & available units',
      kicker: 'Riverside living',
      riverTitle: 'Quality living by the Ha Thanh River',
      unitArea: 'Apartment sizes',
      developer: 'Developer',
      riverAlt: 'Riverside living space at Cyra Estero Quy Nhon',
      loggia: 'of apartments have a loggia',
      locationTitle: 'Connected to every experience',
      mapAlt: 'Cyra Estero Quy Nhon location map',
      minutes: 'min',
      reasonsTitle: '6 reasons to choose Cyra Estero',
      amenitiesTitle: 'More than 25 on-site amenities',
      amenityPlans: 'Amenity floor plans',
      chooseAmenityPlan: 'Choose an amenity floor plan',
      amenityPlanAlt: 'Cyra Estero amenity plan – {name}',
      floorTitle: 'Typical floor plans',
      floorSub: '14 apartments per floor · every unit has a loggia',
      chooseFloor: 'Choose a floor plan',
      floorAlt: 'Cyra Estero Quy Nhon floor plan – {name}',
      perFloor: '14 units / floor',
      unitTypes: 'Apartment types',
      zoomHint: 'Hover (or tap) the plan to zoom in. Figures are for reference; the sale and purchase contract is official.',
      layoutTitle: 'Apartment layouts',
      layoutSub: 'Areas according to the developer’s sales documents',
      chooseUnit: 'Choose an apartment type',
      unitLayoutAlt: 'Cyra Estero apartment layout {name}',
      unitPosAlt: 'Position of unit {name} on the floor plan',
      unitPos: 'Position of unit {name} on the floor plan',
      unitTitle: 'Apartment {name}',
      netArea: 'Net area',
      grossArea: 'Gross area',
      unitPrice: 'Get the price of unit {name}',
      productsTitle: 'Cyra Estero products & prices',
      productsSub: 'The developer has not yet published official prices. Register to receive the price list and sales policy first.',
      area: 'Area',
      price: 'Price',
      getDetailPrice: 'Get detailed price list',
      mediaTitle: 'Images & videos',
      brochureAlt: 'Cyra Estero project brochure',
      brochureSub: 'Download the project brochure',
      builtBy: 'Built by',
      agentBefore: 'Terra Viet Land is an',
      agentStrong: 'official F1 distributor',
      agentAfter: 'of the project.',
      overviewTitle: 'Project overview',
      overviewNote: 'Information and images are for reference and may change according to the developer. The sale and purchase contract is official.',
      faqTitle: 'Project FAQ',
      formTitle: 'Get the Cyra Estero price list',
      formSub: 'Leave your details and a consultant will send you the price list, sales policy and available units as soon as the developer announces them.',
      hotline: 'Support hotline:'
    }
  },
  ru: {
    name: 'Cyra Estero Quy Nhon',
    tagline: 'Привилегия качественной жизни у реки',
    heroLine: 'Новый стандарт жизни в приморском Куинёне',
    intro:
      'Cyra Estero Quy Nhon – проект апартаментов CNT Group на улице Хюинь Тан Фат, прямо на берегу реки Хатхань, рядом с мостом Хюинь Тан Фат и перекрёстком улиц Хюинь Тан Фат – Ле Чонг Тан – Хоанг Ван Тхай. 18 этажей, 210 апартаментов и 8 шопхаусов, у каждой квартиры есть лоджия. Проект создан для молодых семей, которые любят городскую жизнь у воды.',
    phoSong: 'Здесь городской ритм встречается с рекой Хатхань, открывая современное, просторное и вдохновляющее пространство для жизни.',
    facts: [{ label: 'этажей · 2 подземных' }, { label: 'апартаментов · 8 шопхаусов' }, { label: 'квартир с лоджией' }, { label: 'объектов инфраструктуры' }],
    overview: [
      ['Название', 'Cyra Estero Quy Nhon'],
      ['Застройщик', 'CNT Group (более 40 лет на рынке, акции на бирже HOSE)'],
      ['Адрес', 'ул. Хюинь Тан Фат, район Куинён, провинция Зялай – на берегу реки Хатхань, рядом с мостом Хюинь Тан Фат'],
      ['Масштаб', '18 надземных этажей, 2 подземных'],
      ['Продукты', '210 апартаментов и 8 шопхаусов; 14 квартир на этаже'],
      ['Типы квартир', 'Студия, 1 спальня+1, 2 спальни, 2 спальни+1, 3 спальни'],
      ['Площадь квартир', '32,18 м² – 73,14 м² (чистая)'],
      ['Инфраструктура', 'Более 25 объектов: бассейн-инфинити, тренажёрный зал, барбекю и набережная у реки, спортивная зона, детская площадка...'],
      ['Генподрядчик', 'DECOFI'],
      ['Архитектор', 'GKARCHI'],
      ['Банки-партнёры', 'Vietcombank, BIDV (соглашение о финансировании подписано в октябре 2026)'],
      ['Ход строительства', 'Сентябрь 2026: возводится фундамент подземной части'],
      ['Офис продаж', 'Перекрёсток Хюинь Тан Фат – Ле Чонг Тан – Хоанг Ван Тхай']
    ],
    location: {
      lead: 'На берегу реки, у моста и прямо на перекрёстке трёх главных улиц – Хюинь Тан Фат, Ле Чонг Тан и Хоанг Ван Тхай. Из Cyra Estero быстро добраться до приморского центра и главных объектов Куинёна.',
      groups: [
        { places: ['Университет FPT Куинён', 'Рынок Динь', 'Морская площадь Нгуен Тат Тхань', 'Стадион Куинёна', 'Центральная больница Зялай'] },
        { places: ['Супермаркет GO! Куинён', 'MM Mega Market', 'Университет Куинёна', 'iSchool Куинён', 'Университет Куанг Чунг'] },
        { places: ['Курортная зона Ки Ко – Эо Зо', 'Рыбацкая деревня Нёнли', 'FLC Zoo Safari Park', 'Международный аэропорт Фукат'] }
      ]
    },
    reasons: [
      { title: 'Престижное расположение', text: 'У реки, рядом с мостом, прямо на перекрёстке Хюинь Тан Фат – Ле Чонг Тан – Хоанг Ван Тхай.' },
      { title: 'Покой у реки Хатхань', text: 'Вид на реку Хатхань дарит простор и спокойствие посреди приморского города – каждое возвращение домой становится минутой отдыха у воды.' },
      { title: 'Более 25 современных объектов', text: 'Бассейн, тренажёрный зал, набережная и барбекю у реки – всё для спорта, отдыха и семейного досуга.' },
      { title: 'Лоджия в каждой квартире', text: 'Собственная лоджия – это свежий воздух, место для зелени и приятный отдых прямо дома.' },
      { title: 'Надёжный застройщик', text: 'Опыт CNT Group более 40 лет: проект ориентирован на качество строительства и долгосрочную ценность для жителей.' },
      { title: 'Чистые документы', text: 'Прозрачная юридическая информация позволяет спокойно изучить проект, сравнить варианты и принять решение.' }
    ],
    amenities: {
      intro: 'Каждый день в Cyra Estero – это удовольствие от более чем 25 объектов инфраструктуры.',
      highlights: [{ title: 'Набережная реки Хатхань' }, { title: 'Бассейн-инфинити' }, { title: 'Спортивная зона' }, { title: 'Прогулочная дорожка' }, { title: 'Детская площадка' }],
      plans: [{ label: '1-й этаж' }, { label: '3-й этаж' }, { label: 'Крыша' }]
    },
    floorPlans: [
      { label: 'Этажи 3A · 5 · 6 · 12A', types: ['Студия', '1 спальня+1 – 1 с/у', '2 спальни – 2 с/у'] },
      { label: 'Этажи 7 – 12', types: ['Студия', '1 спальня+1 – 1 с/у', '2 спальни – 2 с/у', '2 спальни+1 – 2 с/у'] },
      { label: 'Этажи 14 – 18', types: ['Студия', '1 спальня+1 – 1 с/у', '2 спальни – 2 с/у', '3 спальни – 2 с/у'] }
    ],
    units: [
      { rooms: 'Студия – 1 с/у', net: '32,19', gross: '36,00', note: 'Совмещённые гостиная и спальня, кухня, санузел, лоджия' },
      { rooms: '1 спальня+1 – 1 с/у', note: 'Гостиная, обеденная зона, спальня, многофункциональная комната, лоджия' },
      { rooms: '1 спальня+1 – 1 с/у', note: 'Гостиная, обеденная зона, спальня, многофункциональная комната, лоджия' },
      { rooms: '2 спальни – 2 с/у', note: 'Гостиная, обеденная зона, 2 спальни, 2 санузла, лоджия' },
      { rooms: '2 спальни+1 – 2 с/у', note: 'Гостиная, обеденная зона, 2 спальни (1 мастер), многофункциональная комната, постирочная, лоджия' },
      { rooms: '3 спальни – 2 с/у', note: 'Гостиная, обеденная зона, 3 спальни (1 мастер), 2 санузла, постирочная, лоджия' }
    ],
    products: [
      { title: 'Студия', area: '32,19 м²', price: 'По запросу' },
      { title: 'Апартаменты 1 спальня+1', area: '46,84 – 48,16 м²', price: 'По запросу' },
      { title: 'Апартаменты 2 спальни', area: '56,74 м²', price: 'По запросу' },
      { title: 'Апартаменты 2 спальни+1', area: '73,13 м²', price: 'По запросу' },
      { title: 'Апартаменты 3 спальни', area: '73,14 м²', price: 'По запросу' },
      { title: 'Шопхаус', area: '8 помещений в стилобате', price: 'По запросу' }
    ],
    productOptions: ['Студия', '1 спальня+1', '2 спальни', '2 спальни+1', '3 спальни', 'Шопхаус'],
    gallery: [
      { caption: 'Cyra Estero на берегу реки Хатхань' }, { caption: 'Визуализация проекта' }, { caption: 'Визуализация инфраструктуры' }, { caption: 'Гостиная в шоуруме' },
      { caption: 'Бассейн-инфинити' }, { caption: 'Набережная реки Хатхань' }, { caption: 'Пространство у реки' }, { caption: 'Детская площадка' }
    ],
    videos: [{ title: 'Презентационный фильм Cyra Estero Quy Nhon' }, { title: 'Видео проекта Cyra Estero Quy Nhon' }],
    brochure: { title: 'Информация о проекте Cyra Estero (PDF · 6 МБ, на вьетнамском)' },
    partners: [{ role: 'Застройщик' }, { role: 'Генподрядчик' }, { role: 'Архитектор' }, { role: 'Банки-партнёры' }],
    faq: [
      { q: 'Где находится Cyra Estero Quy Nhon?', a: 'Проект находится на улице Хюинь Тан Фат, район Куинён, провинция Зялай, на берегу реки Хатхань, рядом с мостом Хюинь Тан Фат и прямо у перекрёстка Хюинь Тан Фат – Ле Чонг Тан – Хоанг Ван Тхай.' },
      { q: 'Кто застройщик?', a: 'Проект реализует CNT Group, генподрядчик – DECOFI, архитектор – GKARCHI. Vietcombank и BIDV подписали соглашения о финансировании проекта.' },
      { q: 'Какие типы квартир есть в проекте?', a: 'Студия (32,19 м²), 1 спальня+1 (46,84 – 48,16 м²), 2 спальни (56,74 м²), 2 спальни+1 (73,13 м²) и 3 спальни (73,14 м²), чистая площадь; 14 квартир на этаже, у каждой есть лоджия. Также есть 8 шопхаусов.' },
      { q: 'Как идёт строительство?', a: 'По данным на сентябрь 2026 года ведутся работы по фундаменту подземной части.' },
      { q: 'Какие цены и условия продажи?', a: 'Застройщик ещё не опубликовал официальный прайс. Оставьте заявку, и Terra Viet Land – официальный дистрибьютор F1 – пришлёт прайс, условия и список квартир сразу после старта продаж.' }
    ],
    ui: {
      seoTitle: 'Cyra Estero Куинён – апартаменты у реки Хатхань от CNT Group | Terra Viet Land',
      seoDesc: 'Cyra Estero, Куинён (Вьетнам): 18 этажей, 210 квартир от студий до 3 спален (32–73 м²), лоджия в каждой квартире, 25+ объектов инфраструктуры у реки Хатхань. Планировки и прайс.',
      street: 'ул. Хюинь Тан Фат',
      heroAlt: 'Cyra Estero Quy Nhon на берегу реки Хатхань',
      badge: 'Открыта приоритетная запись',
      city: 'Куинён',
      ctaPrice: 'Получить прайс и список квартир',
      kicker: 'Жизнь у реки',
      riverTitle: 'Качественная жизнь у реки Хатхань',
      unitArea: 'Площадь квартир',
      developer: 'Застройщик',
      riverAlt: 'Пространство у реки в Cyra Estero Quy Nhon',
      loggia: 'квартир с лоджией',
      locationTitle: 'В центре всех впечатлений',
      mapAlt: 'Карта расположения Cyra Estero Quy Nhon',
      minutes: 'мин',
      reasonsTitle: '6 причин выбрать Cyra Estero',
      amenitiesTitle: 'Более 25 объектов инфраструктуры',
      amenityPlans: 'Планы инфраструктуры',
      chooseAmenityPlan: 'Выберите план инфраструктуры',
      amenityPlanAlt: 'План инфраструктуры Cyra Estero – {name}',
      floorTitle: 'Типовые планировки этажей',
      floorSub: '14 квартир на этаже · у каждой лоджия',
      chooseFloor: 'Выберите этаж',
      floorAlt: 'Планировка Cyra Estero Quy Nhon – {name}',
      perFloor: '14 квартир / этаж',
      unitTypes: 'Типы квартир',
      zoomHint: 'Наведите курсор (или коснитесь), чтобы увеличить план. Данные справочные, официальные – по договору купли-продажи.',
      layoutTitle: 'Планировки квартир',
      layoutSub: 'Площади по документам застройщика',
      chooseUnit: 'Выберите тип квартиры',
      unitLayoutAlt: 'Планировка квартиры {name} в Cyra Estero',
      unitPosAlt: 'Расположение квартиры {name} на этаже',
      unitPos: 'Расположение квартиры {name} на этаже',
      unitTitle: 'Квартира {name}',
      netArea: 'Чистая площадь',
      grossArea: 'Площадь по осям стен',
      unitPrice: 'Узнать цену квартиры {name}',
      productsTitle: 'Квартиры и цены Cyra Estero',
      productsSub: 'Застройщик ещё не опубликовал официальные цены. Оставьте заявку, чтобы первым получить прайс и условия.',
      area: 'Площадь',
      price: 'Цена',
      getDetailPrice: 'Получить подробный прайс',
      mediaTitle: 'Фото и видео',
      brochureAlt: 'Брошюра проекта Cyra Estero',
      brochureSub: 'Скачать брошюру проекта',
      builtBy: 'Создатели проекта',
      agentBefore: 'Terra Viet Land –',
      agentStrong: 'официальный дистрибьютор F1',
      agentAfter: 'этого проекта.',
      overviewTitle: 'Обзор проекта',
      overviewNote: 'Информация и изображения носят справочный характер и могут меняться застройщиком. Официальные данные – в договоре купли-продажи.',
      faqTitle: 'Вопросы о проекте',
      formTitle: 'Получить прайс Cyra Estero',
      formSub: 'Оставьте контакты, и специалист пришлёт прайс, условия продажи и список квартир, как только застройщик их опубликует.',
      hotline: 'Горячая линия:'
    }
  }
}
