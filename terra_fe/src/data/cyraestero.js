// Cyra Estero Quy Nhơn – nguồn: cyraestero.vn (web chính thức CNT Group) và bộ tài liệu bán hàng CNT (11/2026)
// Ảnh lấy từ web chủ đầu tư. Muốn thay ảnh: Admin › Kho ảnh › Cyra Estero (ảnh tải lên sẽ được ưu tiên hiển thị).
// Ảnh/tài liệu tải từ web chủ đầu tư cyraestero.vn, lưu trên web Terra (public/cyraestero) để không phụ thuộc web ngoài
const W = '/cyraestero/'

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
  // image: layout 3D + mặt bằng của chủ đầu tư (public/images/units/cyraestero). Muốn thay: tải ảnh lên
  // Admin › Kho ảnh › Cyra Estero › "Mặt bằng", chú thích đúng mã căn (VD: ST.01) – ảnh admin được ưu tiên
  units: [
    { code: 'ST.01', image: '/images/units/cyraestero/st01.webp', type: 'Studio', rooms: 'Studio – 1WC', net: '32,19', gross: '36,00', color: '#9cc79a', note: 'Phòng khách + ngủ liên thông, bếp, vệ sinh, lô gia' },
    { code: 'A.02', image: '/images/units/cyraestero/a02.webp', type: '1PN+1', rooms: '1PN+1 – 1WC', net: '46,84', gross: '53,19', color: '#e9cf6b', note: 'Phòng khách, bàn ăn, phòng ngủ, phòng đa năng, lô gia' },
    { code: 'A.06', image: '/images/units/cyraestero/a06.webp', type: '1PN+1', rooms: '1PN+1 – 1WC', net: '48,16', gross: '56,62', color: '#e9cf6b', note: 'Phòng khách, bàn ăn, phòng ngủ, phòng đa năng, lô gia' },
    { code: 'B.03', image: '/images/units/cyraestero/b03.webp', type: '2PN', rooms: '2PN – 2WC', net: '56,74', gross: '62,03', color: '#eaa6a6', note: 'Phòng khách, bàn ăn, 2 phòng ngủ, 2 vệ sinh, lô gia' },
    { code: 'C.02', image: '/images/units/cyraestero/c02.webp', type: '2PN+1', rooms: '2PN+1 – 2WC', net: '73,13', gross: '80,87', color: '#9ec3e6', note: 'Phòng khách, bàn ăn, 2 phòng ngủ (1 master), phòng đa năng, giặt phơi, lô gia' },
    { code: 'C.01', image: '/images/units/cyraestero/c01.webp', type: '3PN', rooms: '3PN – 2WC', net: '73,14', gross: '80,87', color: '#9ec3e6', note: 'Phòng khách, bàn ăn, 3 phòng ngủ (1 master), 2 vệ sinh, giặt phơi, lô gia' }
  ],

  // Bảng giá: chủ đầu tư chưa công bố giá -> hiển thị "Liên hệ". Cập nhật giá tại Admin › Bảng giá › Cyra Estero
  products: [
    { key: 'studio', title: 'Căn hộ Studio', area: '32,19 m²', price: 'Liên hệ', image: '/images/units/cyraestero/st01-thumb.webp' },
    { key: '1pn', title: 'Căn hộ 1PN+1', area: '46,84 – 48,16 m²', price: 'Liên hệ', image: '/images/units/cyraestero/a02-thumb.webp' },
    { key: '2pn', title: 'Căn hộ 2PN', area: '56,74 m²', price: 'Liên hệ', image: '/images/units/cyraestero/b03-thumb.webp' },
    { key: '2pn1', title: 'Căn hộ 2PN+1', area: '73,13 m²', price: 'Liên hệ', image: '/images/units/cyraestero/c02-thumb.webp' },
    { key: '3pn', title: 'Căn hộ 3PN', area: '73,14 m²', price: 'Liên hệ', image: '/images/units/cyraestero/c01-thumb.webp' },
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
    { src: W + '2026/11/khu-vui-choi-thieu-nhi.jpg', caption: 'Khu vui chơi thiếu nhi' },
    { src: '/images/units/cyraestero/tien-do/01.webp', caption: 'Tiến độ thi công móng hầm Cyra Estero (1/8)' },
    { src: '/images/units/cyraestero/tien-do/02.webp', caption: 'Tiến độ thi công móng hầm Cyra Estero (2/8)' },
    { src: '/images/units/cyraestero/tien-do/03.webp', caption: 'Tiến độ thi công móng hầm Cyra Estero (3/8)' },
    { src: '/images/units/cyraestero/tien-do/04.webp', caption: 'Tiến độ thi công móng hầm Cyra Estero (4/8)' },
    { src: '/images/units/cyraestero/tien-do/05.webp', caption: 'Tiến độ thi công móng hầm Cyra Estero (5/8)' },
    { src: '/images/units/cyraestero/tien-do/06.webp', caption: 'Tiến độ thi công móng hầm Cyra Estero (6/8)' },
    { src: '/images/units/cyraestero/tien-do/07.webp', caption: 'Tiến độ thi công móng hầm Cyra Estero (7/8)' },
    { src: '/images/units/cyraestero/tien-do/08.webp', caption: 'Tiến độ thi công móng hầm Cyra Estero (8/8)' }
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
      { caption: 'Infinity pool' }, { caption: 'Ha Thanh riverside promenade' }, { caption: 'Riverside living space' }, { caption: 'Children’s playground' },
      { caption: 'Basement foundation construction (1/8)' }, { caption: 'Basement foundation construction (2/8)' }, { caption: 'Basement foundation construction (3/8)' }, { caption: 'Basement foundation construction (4/8)' }, { caption: 'Basement foundation construction (5/8)' }, { caption: 'Basement foundation construction (6/8)' }, { caption: 'Basement foundation construction (7/8)' }, { caption: 'Basement foundation construction (8/8)' }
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
  zh: {
    "name": "Cyra Estero 归仁",
    "tagline": "尊享品质滨河生活",
    "heroLine": "滨海归仁的全新生活标准",
    "intro": "Cyra Estero 归仁是 CNT 集团开发的公寓项目，临黄晋发街，紧邻河清河与黄晋发桥，位于黄晋发 – 黎仲晋 – 黄文泰三街交汇处。项目楼高18层，共210套公寓和8间商铺，所有公寓均带阳台，专为热爱城市滨水生活的年轻家庭打造。",
    "phoSong": "都市生活与河清河交汇之处，开启现代、通透、富有灵感的居所。",
    "facts": [
      {
        "label": "层 · 2层地下室"
      },
      {
        "label": "套公寓 · 8间商铺"
      },
      {
        "label": "的公寓带阳台"
      },
      {
        "label": "项内部配套"
      }
    ],
    "overview": [
      [
        "项目名称",
        "Cyra Estero 归仁"
      ],
      [
        "开发商",
        "CNT 集团（逾40年经营历史，HOSE上市企业）"
      ],
      [
        "位置",
        "嘉莱省归仁坊黄晋发街临街 – 位于河清河畔，紧邻黄晋发桥"
      ],
      [
        "规模",
        "地上18层，地下2层"
      ],
      [
        "产品",
        "210套公寓和8间商铺；每层14户"
      ],
      [
        "户型",
        "开间、一居室+1、两居室、两居室+1、三居室"
      ],
      [
        "户型面积",
        "32.18 m² – 73.14 m²（套内面积）"
      ],
      [
        "配套设施",
        "超过25项内部配套：无边泳池、健身房、滨河烧烤区与步道、运动区、儿童游乐区……"
      ],
      [
        "总承包商",
        "DECOFI"
      ],
      [
        "设计顾问",
        "GKARCHI"
      ],
      [
        "融资银行",
        "Vietcombank、BIDV（2026年10月签署融资协议）"
      ],
      [
        "工程进度",
        "2026年9月：地下室基础施工中"
      ],
      [
        "售楼处",
        "黄晋发 – 黎仲晋 – 黄文泰交汇处"
      ]
    ],
    "location": {
      "lead": "临河、靠桥，位于黄晋发、黎仲晋、黄文泰三条主干道交汇处，Cyra Estero 可快速通达滨海中心及归仁各大配套。",
      "groups": [
        {
          "places": [
            "FPT大学归仁校区",
            "廷市场",
            "阮必成海滨广场",
            "归仁体育场",
            "嘉莱中心综合医院"
          ]
        },
        {
          "places": [
            "GO! 归仁超市",
            "MM Mega Market",
            "归仁大学",
            "iSchool 归仁",
            "光中大学"
          ]
        },
        {
          "places": [
            "奇谷 – 风口海滩度假区",
            "仁里渔村",
            "FLC 野生动物园",
            "符吉国际机场"
          ]
        }
      ]
    },
    "reasons": [
      {
        "title": "黄金位置",
        "text": "临河、靠桥，位于黄晋发 – 黎仲晋 – 黄文泰交汇处。"
      },
      {
        "title": "河清河畔的宁静",
        "text": "河清河景观带来开阔通透的空间，在滨海城市中享受一份安宁——每一次回家都是河畔的静好时光。"
      },
      {
        "title": "超过25项现代配套",
        "text": "从泳池、健身房到滨河步道与烧烤区，丰富配套满足运动、休闲与家庭时光。"
      },
      {
        "title": "每套公寓都带阳台",
        "text": "每户私属阳台，引入清新空气，留出绿植与居家放松的空间。"
      },
      {
        "title": "值得信赖的开发商",
        "text": "依托 CNT 集团逾40年经验，项目注重施工质量和住户的长期居住价值。"
      },
      {
        "title": "法律手续完善",
        "text": "清晰透明的法律信息，让购房者安心研究、比较并放心决策。"
      }
    ],
    "amenities": {
      "intro": "在 Cyra Estero 的每一天，都是拥有25项以上内部配套的享受之旅。",
      "highlights": [
        {
          "title": "河清河滨河步道"
        },
        {
          "title": "无边泳池"
        },
        {
          "title": "运动区"
        },
        {
          "title": "内部步道"
        },
        {
          "title": "儿童游乐区"
        }
      ],
      "plans": [
        {
          "label": "首层"
        },
        {
          "label": "3层"
        },
        {
          "label": "屋顶"
        }
      ]
    },
    "floorPlans": [
      {
        "label": "3A · 5 · 6 · 12A 层",
        "types": [
          "开间",
          "一居室+1 – 1卫",
          "两居室 – 2卫"
        ]
      },
      {
        "label": "7 – 12层",
        "types": [
          "开间",
          "一居室+1 – 1卫",
          "两居室 – 2卫",
          "两居室+1 – 2卫"
        ]
      },
      {
        "label": "14 – 18层",
        "types": [
          "开间",
          "一居室+1 – 1卫",
          "两居室 – 2卫",
          "三居室 – 2卫"
        ]
      }
    ],
    "units": [
      {
        "rooms": "开间 – 1卫",
        "net": "32.19",
        "gross": "36.00",
        "note": "开放式起居与卧室区、厨房、卫生间、阳台"
      },
      {
        "rooms": "一居室+1 – 1卫",
        "net": "46.84",
        "gross": "53.19",
        "note": "客厅、餐厅、卧室、多功能房、阳台"
      },
      {
        "rooms": "一居室+1 – 1卫",
        "net": "48.16",
        "gross": "56.62",
        "note": "客厅、餐厅、卧室、多功能房、阳台"
      },
      {
        "rooms": "两居室 – 2卫",
        "net": "56.74",
        "gross": "62.03",
        "note": "客厅、餐厅、2间卧室、2个卫生间、阳台"
      },
      {
        "rooms": "两居室+1 – 2卫",
        "net": "73.13",
        "gross": "80.87",
        "note": "客厅、餐厅、2间卧室（含1间主卧）、多功能房、洗衣区、阳台"
      },
      {
        "rooms": "三居室 – 2卫",
        "net": "73.14",
        "gross": "80.87",
        "note": "客厅、餐厅、3间卧室（含1间主卧）、2个卫生间、洗衣区、阳台"
      }
    ],
    "products": [
      {
        "title": "开间公寓",
        "area": "32.19 m²",
        "price": "请咨询"
      },
      {
        "title": "一居室+1公寓",
        "area": "46.84 – 48.16 m²",
        "price": "请咨询"
      },
      {
        "title": "两居室公寓",
        "area": "56.74 m²",
        "price": "请咨询"
      },
      {
        "title": "两居室+1公寓",
        "area": "73.13 m²",
        "price": "请咨询"
      },
      {
        "title": "三居室公寓",
        "area": "73.14 m²",
        "price": "请咨询"
      },
      {
        "title": "商铺",
        "area": "裙楼8间",
        "price": "请咨询"
      }
    ],
    "productOptions": [
      "开间",
      "一居室+1",
      "两居室",
      "两居室+1",
      "三居室",
      "商铺"
    ],
    "gallery": [
      {
        "caption": "河清河畔的 Cyra Estero"
      },
      {
        "caption": "项目效果图"
      },
      {
        "caption": "配套效果图"
      },
      {
        "caption": "样板间客厅"
      },
      {
        "caption": "无边泳池"
      },
      {
        "caption": "河清河滨河步道"
      },
      {
        "caption": "滨河生活空间"
      },
      {
        "caption": "儿童游乐区"
      },
      {
        "caption": "Cyra Estero 地下室基础施工进度（1/8）"
      },
      {
        "caption": "Cyra Estero 地下室基础施工进度（2/8）"
      },
      {
        "caption": "Cyra Estero 地下室基础施工进度（3/8）"
      },
      {
        "caption": "Cyra Estero 地下室基础施工进度（4/8）"
      },
      {
        "caption": "Cyra Estero 地下室基础施工进度（5/8）"
      },
      {
        "caption": "Cyra Estero 地下室基础施工进度（6/8）"
      },
      {
        "caption": "Cyra Estero 地下室基础施工进度（7/8）"
      },
      {
        "caption": "Cyra Estero 地下室基础施工进度（8/8）"
      }
    ],
    "videos": [
      {
        "title": "Cyra Estero 归仁介绍影片"
      },
      {
        "title": "Cyra Estero 归仁项目视频"
      }
    ],
    "brochure": {
      "title": "Cyra Estero 项目资料（PDF · 6 MB，越南语）"
    },
    "partners": [
      {
        "role": "开发商"
      },
      {
        "role": "总承包商"
      },
      {
        "role": "设计顾问"
      },
      {
        "role": "融资银行"
      }
    ],
    "faq": [
      {
        "q": "Cyra Estero 归仁在哪里？",
        "a": "项目临嘉莱省归仁坊黄晋发街，位于河清河畔，紧邻黄晋发桥，正处黄晋发 – 黎仲晋 – 黄文泰交汇处。"
      },
      {
        "q": "开发商是谁？",
        "a": "项目由 CNT 集团开发，DECOFI 为总承包商，GKARCHI 为设计顾问。Vietcombank 和 BIDV 已与项目签署融资协议。"
      },
      {
        "q": "有哪些户型？",
        "a": "开间（32.19 m²）、一居室+1（46.84 – 48.16 m²）、两居室（56.74 m²）、两居室+1（73.13 m²）和三居室（73.14 m²），均为套内面积；每层14户，所有公寓均带阳台。另有8间商铺。"
      },
      {
        "q": "目前工程进度如何？",
        "a": "截至2026年9月，地下室基础正在施工。"
      },
      {
        "q": "价格和销售政策如何？",
        "a": "开发商尚未公布正式价格表。请留下您的联系方式，Terra Viet Land（官方一级代理）将在开盘后第一时间发送价格表、销售政策和可售房源。"
      }
    ],
    "ui": {
      "seoTitle": "Cyra Estero 归仁 – CNT 集团滨河公寓 | Terra Viet Land",
      "seoDesc": "越南归仁 Cyra Estero：18层，210套公寓，开间至三居室（32–73 m²），户户带阳台，25项以上配套，位于河清河畔。平面图、户型图及价格表。",
      "street": "黄晋发街",
      "heroAlt": "河清河畔的 Cyra Estero 归仁",
      "badge": "优先登记进行中",
      "city": "归仁",
      "ctaPrice": "获取价格表和可售房源",
      "kicker": "滨河生活",
      "riverTitle": "河清河畔的品质生活",
      "unitArea": "户型面积",
      "developer": "开发商",
      "riverAlt": "Cyra Estero 归仁滨河生活空间",
      "loggia": "的公寓带阳台",
      "locationTitle": "连接每一种体验",
      "mapAlt": "Cyra Estero 归仁区位图",
      "minutes": "分钟",
      "reasonsTitle": "选择 Cyra Estero 的6大理由",
      "amenitiesTitle": "超过25项内部配套",
      "amenityPlans": "配套平面图",
      "chooseAmenityPlan": "选择配套平面图",
      "amenityPlanAlt": "Cyra Estero 配套平面图 – {name}",
      "floorTitle": "标准层平面图",
      "floorSub": "每层14户 · 户户带阳台",
      "chooseFloor": "选择楼层平面图",
      "floorAlt": "Cyra Estero 归仁楼层平面图 – {name}",
      "perFloor": "每层14户",
      "unitTypes": "户型",
      "zoomHint": "将鼠标悬停（或点击）平面图即可放大。数据仅供参考，以买卖合同为准。",
      "layoutTitle": "户型图",
      "layoutSub": "面积依据开发商销售资料",
      "chooseUnit": "选择户型",
      "unitLayoutAlt": "Cyra Estero 户型图 {name}",
      "unitPosAlt": "{name} 户型在楼层平面图上的位置",
      "unitPos": "{name} 户型在楼层平面图上的位置",
      "unitTitle": "{name} 户型",
      "netArea": "套内面积",
      "grossArea": "建筑面积",
      "unitPrice": "获取 {name} 户型价格",
      "productsTitle": "Cyra Estero 产品与价格",
      "productsSub": "开发商尚未公布正式价格。登记即可优先获取价格表和销售政策。",
      "area": "面积",
      "price": "价格",
      "getDetailPrice": "获取详细价格表",
      "mediaTitle": "图片与视频",
      "brochureAlt": "Cyra Estero 项目宣传册",
      "brochureSub": "下载项目宣传册",
      "builtBy": "开发建设",
      "agentBefore": "Terra Viet Land 是本项目的",
      "agentStrong": "官方一级代理",
      "agentAfter": "。",
      "overviewTitle": "项目概况",
      "overviewNote": "信息与图片仅供参考，可能根据开发商调整而变化，以买卖合同为准。",
      "faqTitle": "项目常见问题",
      "formTitle": "获取 Cyra Estero 价格表",
      "formSub": "留下您的联系方式，开发商公布后，顾问将第一时间为您发送价格表、销售政策和可售房源。",
      "hotline": "咨询热线："
    }
  }
}
