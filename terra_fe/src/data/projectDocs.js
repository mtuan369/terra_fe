/**
 * PHÁP LÝ & CHÍNH SÁCH BÁN HÀNG từng dự án.
 * - files: PDF nằm trong public/docs/<dự án>/ (đã có sẵn)
 * - links: trang pháp lý chính thức của chủ đầu tư / thư mục hồ sơ
 * - Tài liệu admin tải lên ở "Kho ảnh" > loại "Pháp lý dự án (PDF)" / "Chính sách bán hàng (PDF)"
 *   sẽ tự hiện thêm vào đây — không cần sửa code khi có CSBH mới.
 * type: 'legal' | 'policy'
 */
export const projectDocs = {
  SimonaHeights: {
    files: [
      { type: 'legal', title: 'Giấy chứng nhận quyền sử dụng đất (27/01/2021)', src: '/docs/simona/giay-chung-nhan-qsdd-2021.pdf' },
      { type: 'legal', title: 'Giấy phép xây dựng (22/07/2021)', src: '/docs/simona/giay-phep-xay-dung-2021.pdf' },
      { type: 'legal', title: 'Giấy chứng nhận thẩm duyệt PCCC số 317', src: '/docs/simona/giay-chung-nhan-tham-duyet-pccc.pdf' },
      { type: 'legal', title: 'Thông báo nhà ở hình thành trong tương lai đủ điều kiện bán', src: '/docs/simona/thong-bao-du-dieu-kien-ban-hang.pdf' },
      { type: 'policy', title: 'Chính sách bán hàng tòa The Sea (T08/2026)', src: '/docs/simona/csbh-the-sea-t08-2026.pdf', note: 'HTLS 0% đến 30/06/2027 · chiết khấu đến 9% · tặng gói full nội thất' },
      { type: 'policy', title: 'Chính sách bán hàng tòa The Harbour (T08/2026)', src: '/docs/simona/csbh-the-harbour-t08-2026.pdf' }
    ]
  },
  TheSailing: {
    files: [
      { type: 'legal', title: 'Giấy chứng nhận quyền sử dụng đất', src: '/docs/thesailing/giay-chung-nhan-qsdd.pdf' },
      { type: 'legal', title: 'Giấy phép xây dựng', src: '/docs/thesailing/giay-phep-xay-dung.pdf' },
      { type: 'policy', title: 'Chính sách bán hàng The Sailing (15/10/2026)', src: '/docs/thesailing/csbh-the-sailing-15-10-2026.pdf' },
      { type: 'policy', title: 'Bản vẽ nội thất căn mẫu 2 phòng ngủ', src: '/docs/thesailing/noi-that-can-mau-2pn.pdf' },
      { type: 'policy', title: 'Bản vẽ nội thất căn mẫu 3 phòng ngủ', src: '/docs/thesailing/noi-that-can-mau-3pn.pdf' }
    ],
    links: [{ type: 'legal', title: 'Danh mục pháp lý The Sailing (Google Drive)', href: 'https://drive.google.com/drive/folders/1ttWr2fqkNk2V2d02MXMZidc0N-qqOxm9' }]
  },
  QTerra: {
    files: [],
    links: [
      { type: 'legal', title: "Website pháp lý chính thức Q'Terra", href: 'https://phaply.qterra.vn/' },
      { type: 'legal', title: "Thông tin tổng quan Q'Terra (mặt bằng, layout 6 loại căn, phối cảnh)", href: 'https://docs.google.com/document/d/1x7u3ECHQ410Qg90EAVNsYm7T3IXcR5sKaf4IePyUFKw/edit' }
    ]
  },
  OceanResort: { files: [], links: [] },
  Altara: { files: [], links: [] },
  CyraEstero: { files: [], links: [] }
}
