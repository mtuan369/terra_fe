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
    { key: 'triple', title: 'Căn hộ Triple Key', tier: 'Độc bản giới hạn' }
  ],
  productExtra: ['Căn hộ Duplex', 'Pent Heights'],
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
      { title: 'Triple Key apartment', tier: 'Limited edition' }
    ],
    productExtra: ['Duplex apartments', 'Pent Heights'],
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
  ru: {
    tagline: 'Новый уровень дома – новое качество жизни',
    intro:
      'Комплекс расположен на двух самых престижных фасадах в центре Старого квартала Куинёна, всего в 300 м от моря, с панорамным видом на море и лагуну Тхинай.',
    facts: [{ label: 'фасада на главные улицы' }, { label: 'до моря' }, { label: 'апартаментов класса люкс' }, { label: 'этажей, 2 башни' }],
    overview: [
      ['Застройщик', 'ООО «Фу Ми Куинён» (инвестиции и строительство)'],
      ['Адрес', 'ул. Чан Хынг Дао, 145A, район Куинён, провинция Зялай (угол ул. Чан Бинь Чонг)'],
      ['Площадь участка', '7 071 м²'],
      ['Плотность застройки', '44,86%'],
      ['Масштаб', '2 башни по 29 надземных этажей и 2 подземных уровня'],
      ['Продукты', '626 апартаментов класса люкс, дуплексы, Pent Heights'],
      ['Дизайн', 'Стиль ар-деко, курортные апартаменты (second home)']
    ],
    towers: [{ sub: 'Башня класса люкс «Гавань»' }, { sub: 'Премиальная башня «Сердце залива»' }],
    market: {
      title: 'Куинён – набирающее популярность направление',
      points: [
        'Его называют «Мальдивами Вьетнама»',
        'Более 9 миллионов туристов в год',
        'Несколько пляжей входят в число самых красивых во Вьетнаме',
        'Международные СМИ включили его в список трендовых направлений 2026 года'
      ]
    },
    location: {
      lead:
        'Simona Heights находится в центре Старого квартала Куинёна, между портом и заливом. Планировка открывает вид на море и лагуну Тхинай, а рядом – медицина, школы, магазины и развлечения.',
      streets: ['Чан Хынг Дао', 'Чан Бинь Чонг']
    },
    products: [
      { title: 'Апартаменты с 1 спальней', tier: 'Премиум' },
      { title: 'Апартаменты с 2 спальнями', tier: 'Люкс' },
      { title: 'Апартаменты с 3 спальнями', tier: 'Люкс' },
      { title: 'Апартаменты Triple Key', tier: 'Ограниченная серия' }
    ],
    productExtra: ['Дуплексы', 'Pent Heights'],
    productOptions: ['1 спальня', '2 спальни', '3 спальни', 'Triple Key', 'Дуплекс', 'Pent Heights'],
    concept: {
      title: 'Second Homes – курортные апартаменты',
      text:
        'Изысканный дизайн ар-деко в каждой квартире создаёт ощущение роскошного курорта у себя дома. Апартаменты можно использовать для жизни, отдыха или сдавать в аренду для дохода.',
      bullets: ['Новый уровень дома и жизни', 'Стабильный арендный доход', 'Рост стоимости актива со временем']
    },
    amenitiesLead: 'Инфраструктура от первого этажа до крыши: сады, бассейны, спортивные зоны и пространства для общения жителей.',
    amenities: [
      { caption: 'Центральный парк' }, { caption: 'Детский сад-парк' }, { caption: 'Фонтан' }, { caption: 'Сад с тренажёрами' },
      { caption: 'Детская площадка' }, { caption: 'Садовый лаунж' }, { caption: 'Кофейный сад' }, { caption: 'Джакузи' },
      { caption: 'Детский бассейн' }, { caption: 'Парадное лобби' }, { caption: 'Стеклянный арт-мост' }, { caption: 'Сад для барбекю' },
      { caption: 'Sky Walk' }, { caption: 'Sky Lounge' }, { caption: 'Сад в облаках' }, { caption: 'Сад для отдыха' }, { caption: 'Сад для йоги' }
    ],
    gallery: [
      { caption: 'Общий вид' }, { caption: 'Вид сверху' }, { caption: 'Бассейн' },
      { caption: 'Sky Walk' }, { caption: 'Детская площадка' }, { caption: 'Уличный тренажёрный зал' }
    ],
    disclaimer:
      'Изображения, схемы и описания носят иллюстративный и справочный характер. Официальная информация о проекте определяется договором купли-продажи и документами, подписанными с клиентом.',
    ui: {
      seoTitle: 'Simona Heights Куинён – апартаменты класса люкс, ул. Чан Хынг Дао 145A | Terra Viet Land',
      seoDesc: 'Simona Heights, Куинён (Вьетнам): 626 апартаментов класса люкс в двух 29-этажных башнях, 300 м до моря, дизайн ар-деко.',
      heroKicker: 'Старый квартал Куинёна, 300 м до моря',
      ctaPrice: 'Получить прайс и условия',
      h2a: 'В центре Старого квартала Куинёна,',
      h2b: 'между портом и заливом',
      frontages: 'Два фасада:',
      and: ' и ',
      aerialAlt: 'Визуализация Simona Heights',
      aerialCaption: 'Simona Heights – вид сверху',
      explore: 'Пространства комплекса',
      chooseMap: 'Выберите схему',
      tabAmenities: 'Схема инфраструктуры',
      tabMaster: 'Генплан',
      altAmenities: 'Схема инфраструктуры Simona Heights',
      altMaster: 'Генплан Simona Heights',
      productsTitle: 'Типы апартаментов Simona',
      segment: 'Сегмент',
      priceFrom: 'Ориентировочная цена от',
      getDetailPrice: 'Получить подробный прайс',
      alsoHas: 'Также в проекте',
      amenitiesTitle: 'Инфраструктура для жителей',
      galleryTitle: 'Визуализации',
      formTitle: 'Заявка на консультацию',
      formSub: 'Оставьте контакты, и специалист Terra Viet Land пришлёт прайс-лист и условия продажи Simona Heights.',
      hotline: 'Горячая линия:'
    }
  }
}
