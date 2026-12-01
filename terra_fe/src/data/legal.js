/**
 * Nội dung 3 trang pháp lý ở chân trang (soạn riêng cho Terra Việt Land, 11/2026).
 * Căn cứ: Luật Bảo vệ dữ liệu cá nhân 2025, Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân,
 * Luật An ninh mạng 2018, Luật Bảo vệ quyền lợi người tiêu dùng 2023,
 * Nghị định 52/2013/NĐ-CP (sửa đổi bởi Nghị định 85/2021/NĐ-CP) về thương mại điện tử,
 * Luật Kinh doanh bất động sản 2023.
 *
 * Mỗi mục: { h: tiêu đề, p: [đoạn văn], ul: [gạch đầu dòng] }. {company}, {email}, {hotline},
 * {address}, {taxCode}, {site} được thay bằng thông tin trong "Cài đặt hệ thống".
 * Bản tiếng Việt là bản chính thức; trang EN/ZH hiển thị bản tiếng Việt kèm ghi chú.
 */
export const LEGAL_UPDATED = '27/11/2026'

export const legalPages = {
  'chinh-sach-bao-mat': {
    title: { vi: 'Chính sách bảo mật', en: 'Privacy Policy', zh: '隐私政策' },
    desc: 'Cách Terra Việt Land thu thập, sử dụng, lưu trữ và bảo vệ dữ liệu cá nhân của khách hàng.',
    sections: [
      {
        h: '1. Giới thiệu',
        p: [
          '{company} (sau đây gọi là "Terra Việt Land" hoặc "chúng tôi"), mã số thuế {taxCode}, địa chỉ {address}, là đơn vị quản lý website {site}.',
          'Chúng tôi tôn trọng quyền riêng tư và cam kết bảo vệ dữ liệu cá nhân của khách hàng theo Luật Bảo vệ dữ liệu cá nhân năm 2025, Nghị định 13/2023/NĐ-CP và các quy định pháp luật Việt Nam có liên quan. Chính sách này giải thích dữ liệu nào được thu thập, dùng vào việc gì và quyền của bạn đối với dữ liệu đó.',
          'Khi gửi thông tin qua biểu mẫu trên website, bạn xác nhận đã đọc, hiểu và đồng ý với Chính sách bảo mật này.'
        ]
      },
      {
        h: '2. Dữ liệu chúng tôi thu thập',
        p: ['Chúng tôi chỉ thu thập dữ liệu cần thiết cho việc tư vấn bất động sản:'],
        ul: [
          'Dữ liệu bạn chủ động cung cấp: họ tên, số điện thoại, email (nếu có), dự án và loại sản phẩm quan tâm, nội dung ghi chú.',
          'Dữ liệu kỹ thuật tự động: địa chỉ IP (được mã hóa một chiều trước khi lưu, không lưu IP gốc), loại trình duyệt, thiết bị, trang đã xem, thời gian truy cập.',
          'Nguồn truy cập: tham số quảng cáo (UTM, gclid, fbclid) để biết bạn đến từ kênh nào.',
          'Cookie và công nghệ tương tự – xem chi tiết tại Chính sách cookie.'
        ]
      },
      {
        h: '3. Mục đích sử dụng',
        ul: [
          'Liên hệ tư vấn, gửi bảng giá, chính sách bán hàng, tài liệu pháp lý của dự án bạn quan tâm.',
          'Sắp xếp lịch tham quan nhà mẫu, dự án; hỗ trợ thủ tục giao dịch khi bạn có yêu cầu.',
          'Không hiển thị lại biểu mẫu đăng ký cho khách đã để lại thông tin.',
          'Thống kê, đo lường hiệu quả website và quảng cáo để cải thiện dịch vụ.',
          'Phòng chống gian lận, spam và bảo đảm an toàn hệ thống.',
          'Thực hiện nghĩa vụ theo yêu cầu của cơ quan nhà nước có thẩm quyền.'
        ],
        p: ['Chúng tôi không bán, cho thuê hoặc trao đổi dữ liệu cá nhân của bạn với bất kỳ bên nào vì mục đích thương mại.']
      },
      {
        h: '4. Chia sẻ dữ liệu',
        p: ['Dữ liệu chỉ được chia sẻ trong phạm vi cần thiết:'],
        ul: [
          'Nhân viên tư vấn của Terra Việt Land phụ trách dự án bạn quan tâm.',
          'Chủ đầu tư dự án, khi bạn đồng ý đặt chỗ, ký hợp đồng hoặc yêu cầu hồ sơ giao dịch.',
          'Nhà cung cấp dịch vụ kỹ thuật (máy chủ, email, công cụ đo lường như Google Analytics, Meta) – các bên này chỉ xử lý dữ liệu theo chỉ dẫn của chúng tôi.',
          'Cơ quan nhà nước có thẩm quyền theo quy định pháp luật.'
        ]
      },
      {
        h: '5. Lưu trữ và bảo mật',
        ul: [
          'Dữ liệu được lưu trên máy chủ có kiểm soát truy cập, kết nối mã hóa HTTPS; chỉ người được phân quyền mới truy cập trang quản trị.',
          'Mật khẩu quản trị được mã hóa (BCrypt); hệ thống có giới hạn số lần đăng nhập, sao lưu định kỳ và giám sát liên tục.',
          'Thời gian lưu trữ: tối đa 36 tháng kể từ lần liên hệ cuối, hoặc lâu hơn nếu pháp luật yêu cầu (ví dụ hồ sơ giao dịch). Hết thời hạn, dữ liệu được xóa hoặc ẩn danh.',
          'Khi phát hiện sự cố lộ lọt dữ liệu, chúng tôi thông báo cho cơ quan chức năng và người bị ảnh hưởng theo thời hạn luật định.'
        ]
      },
      {
        h: '6. Quyền của bạn',
        p: ['Theo pháp luật về bảo vệ dữ liệu cá nhân, bạn có quyền:'],
        ul: [
          'Được biết về hoạt động xử lý dữ liệu của mình.',
          'Đồng ý hoặc rút lại sự đồng ý bất kỳ lúc nào.',
          'Truy cập, xem, chỉnh sửa dữ liệu của mình.',
          'Yêu cầu xóa dữ liệu, hạn chế hoặc phản đối việc xử lý dữ liệu (ví dụ: không muốn nhận cuộc gọi tư vấn nữa).',
          'Khiếu nại, tố cáo, khởi kiện và yêu cầu bồi thường thiệt hại theo quy định.'
        ],
        p2: ['Để thực hiện các quyền trên, vui lòng gửi yêu cầu tới email {email} hoặc gọi {hotline}. Chúng tôi phản hồi trong vòng 72 giờ làm việc.']
      },
      {
        h: '7. Dữ liệu của trẻ em',
        p: ['Website không hướng tới người dưới 16 tuổi. Nếu bạn là cha mẹ/người giám hộ và phát hiện trẻ đã gửi thông tin, vui lòng liên hệ để chúng tôi xóa.']
      },
      {
        h: '8. Thay đổi chính sách',
        p: ['Chính sách có thể được cập nhật khi pháp luật hoặc hoạt động của chúng tôi thay đổi. Bản mới có hiệu lực kể từ khi đăng trên website; ngày cập nhật ghi ở đầu trang.']
      },
      {
        h: '9. Liên hệ',
        p: ['{company}', 'Địa chỉ: {address}', 'Hotline: {hotline} · Email: {email}']
      }
    ]
  },

  'dieu-khoan-su-dung': {
    title: { vi: 'Điều khoản sử dụng', en: 'Terms of Use', zh: '使用条款' },
    desc: 'Các điều khoản áp dụng khi truy cập và sử dụng website Terra Việt Land.',
    sections: [
      {
        h: '1. Chấp nhận điều khoản',
        p: ['Website {site} do {company} quản lý. Khi truy cập hoặc sử dụng website, bạn đồng ý tuân thủ các Điều khoản sử dụng này cùng Chính sách bảo mật và Chính sách cookie. Nếu không đồng ý, vui lòng ngừng sử dụng website.']
      },
      {
        h: '2. Tính chất thông tin trên website',
        ul: [
          'Terra Việt Land là đơn vị tư vấn, phân phối bất động sản; không phải chủ đầu tư các dự án được giới thiệu.',
          'Thông tin dự án, hình ảnh phối cảnh, mặt bằng, diện tích, giá và chính sách bán hàng được tổng hợp từ tài liệu của chủ đầu tư, chỉ mang tính tham khảo và có thể thay đổi mà không cần báo trước.',
          'Hình ảnh phối cảnh, nội thất mang tính minh họa. Thông tin chính thức căn cứ theo hợp đồng mua bán và hồ sơ pháp lý do chủ đầu tư ký kết với khách hàng.',
          'Nội dung tin tức, phân tích thị trường không phải lời khuyên đầu tư. Bạn nên tự đánh giá hoặc tham khảo chuyên gia trước khi quyết định.'
        ]
      },
      {
        h: '3. Trách nhiệm của người dùng',
        ul: [
          'Cung cấp thông tin trung thực, chính xác khi đăng ký tư vấn; không sử dụng thông tin của người khác.',
          'Không đăng tải, gửi nội dung vi phạm pháp luật, xúc phạm, quảng cáo trái phép hoặc chứa mã độc.',
          'Không truy cập trái phép, dò quét lỗ hổng, tấn công từ chối dịch vụ, thu thập dữ liệu tự động (crawl/scrape) quy mô lớn hoặc can thiệp vào hoạt động của website.',
          'Không giả mạo Terra Việt Land, nhân viên hoặc đối tác của chúng tôi.'
        ],
        p: ['Hành vi vi phạm có thể bị chặn truy cập và xử lý theo Luật An ninh mạng, Bộ luật Hình sự và các quy định liên quan.']
      },
      {
        h: '4. Quyền sở hữu trí tuệ',
        p: ['Logo, nhãn hiệu, bài viết, thiết kế giao diện và nội dung do Terra Việt Land tạo ra thuộc quyền sở hữu của chúng tôi. Hình ảnh, tài liệu dự án thuộc quyền của chủ đầu tư tương ứng. Mọi hình thức sao chép, sử dụng cho mục đích thương mại khi chưa được chấp thuận bằng văn bản đều bị nghiêm cấm. Trích dẫn cần ghi rõ nguồn "Terra Việt Land – {site}".']
      },
      {
        h: '5. Liên kết bên thứ ba',
        p: ['Website có thể chứa liên kết tới trang của chủ đầu tư, mạng xã hội, bản đồ, video. Chúng tôi không kiểm soát và không chịu trách nhiệm về nội dung, chính sách bảo mật của các trang đó.']
      },
      {
        h: '6. Giới hạn trách nhiệm',
        p: ['Chúng tôi nỗ lực bảo đảm website hoạt động liên tục và thông tin chính xác, nhưng không cam kết website không bao giờ gián đoạn hay không có sai sót. Trong phạm vi pháp luật cho phép, Terra Việt Land không chịu trách nhiệm cho thiệt hại gián tiếp phát sinh từ việc sử dụng thông tin tham khảo trên website thay cho hồ sơ, hợp đồng chính thức.']
      },
      {
        h: '7. Giao dịch bất động sản',
        p: ['Mọi giao dịch đặt cọc, mua bán chỉ được thực hiện qua hợp đồng bằng văn bản với chủ đầu tư hoặc bên được ủy quyền hợp pháp, theo Luật Kinh doanh bất động sản 2023. Terra Việt Land không yêu cầu khách hàng chuyển tiền vào tài khoản cá nhân của nhân viên. Nếu có yêu cầu như vậy, vui lòng báo ngay qua hotline {hotline}.']
      },
      {
        h: '8. Luật áp dụng và giải quyết tranh chấp',
        p: ['Điều khoản này được điều chỉnh theo pháp luật Việt Nam. Tranh chấp được ưu tiên giải quyết bằng thương lượng; nếu không thành, sẽ được giải quyết tại Tòa án nhân dân có thẩm quyền tại tỉnh Gia Lai.']
      },
      {
        h: '9. Sửa đổi điều khoản',
        p: ['Chúng tôi có thể cập nhật Điều khoản sử dụng. Việc tiếp tục sử dụng website sau khi bản mới được đăng đồng nghĩa với việc bạn chấp nhận các thay đổi. Mọi thắc mắc xin gửi về {email}.']
      }
    ]
  },

  'chinh-sach-cookie': {
    title: { vi: 'Chính sách cookie', en: 'Cookie Policy', zh: 'Cookie 政策' },
    desc: 'Website Terra Việt Land sử dụng cookie như thế nào và cách bạn kiểm soát cookie.',
    sections: [
      {
        h: '1. Cookie là gì?',
        p: ['Cookie là tệp dữ liệu nhỏ được trình duyệt lưu trên thiết bị khi bạn truy cập website. Cookie và công nghệ tương tự (localStorage, pixel) giúp website ghi nhớ lựa chọn của bạn và giúp chúng tôi hiểu cách website được sử dụng.']
      },
      {
        h: '2. Các loại cookie chúng tôi sử dụng',
        ul: [
          'Cookie cần thiết (luôn bật): ghi nhớ ngôn ngữ bạn chọn, lựa chọn đồng ý cookie, trạng thái đã gửi biểu mẫu và bảo đảm an toàn đăng nhập trang quản trị. Không có các cookie này website không hoạt động đúng.',
          'Cookie phân tích (cần bạn đồng ý): Google Analytics 4, Google Tag Manager – đo số lượt truy cập, trang được xem nhiều, thời gian trên trang. Dữ liệu được tổng hợp, không dùng để nhận diện cá nhân.',
          'Cookie quảng cáo (cần bạn đồng ý): Meta Pixel (Facebook), Google Ads – đo hiệu quả quảng cáo và hiển thị quảng cáo phù hợp về các dự án bất động sản.',
          'Ghi nhận nguồn truy cập: tham số UTM, gclid, fbclid được lưu tạm trên trình duyệt để biết bạn đến từ chiến dịch nào khi bạn đăng ký tư vấn.'
        ]
      },
      {
        h: '3. Sự đồng ý của bạn',
        p: [
          'Lần đầu truy cập, website hiển thị thông báo cookie. Cookie phân tích và quảng cáo chỉ được bật khi bạn bấm "Đồng ý". Nếu bạn chọn "Từ chối", Google Analytics chỉ gửi tín hiệu ẩn danh không dùng cookie (Google Consent Mode) và Meta Pixel không được tải.',
          'Bạn có thể thay đổi lựa chọn bất kỳ lúc nào bằng nút "Cài đặt cookie" ở chân trang.'
        ]
      },
      {
        h: '4. Cách quản lý cookie trên trình duyệt',
        p: ['Bạn cũng có thể chặn hoặc xóa cookie trong phần cài đặt của trình duyệt (Chrome, Safari, Firefox, Edge, Cốc Cốc). Lưu ý: chặn cookie cần thiết có thể khiến một số chức năng như chọn ngôn ngữ không hoạt động đúng.'],
        ul: [
          'Tắt Google Analytics trên mọi website: tiện ích "Google Analytics Opt-out Browser Add-on".',
          'Quản lý quảng cáo Facebook: Cài đặt → Tùy chọn quảng cáo trong tài khoản Facebook của bạn.'
        ]
      },
      {
        h: '5. Thời gian lưu cookie',
        ul: [
          'Lựa chọn ngôn ngữ, đồng ý cookie: tối đa 12 tháng.',
          'Google Analytics (_ga, _ga_*): tối đa 14 tháng.',
          'Meta Pixel (_fbp): tối đa 90 ngày.',
          'Nguồn truy cập (UTM): 30 ngày.'
        ]
      },
      {
        h: '6. Liên hệ',
        p: ['Mọi câu hỏi về cookie và dữ liệu cá nhân, vui lòng liên hệ {email} hoặc hotline {hotline}. Xem thêm Chính sách bảo mật để biết quyền của bạn đối với dữ liệu cá nhân.']
      }
    ]
  }
}

export const LEGAL_SLUGS = Object.keys(legalPages)
