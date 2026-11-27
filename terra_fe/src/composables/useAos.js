import AOS from 'aos'

// Quét lại toàn bộ phần tử [data-aos] trong DOM và tính lại vị trí trigger.
//
// Dùng refreshHard() (không phải refresh()) vì refreshHard() quét lại TỪ ĐẦU
// toàn bộ cây DOM — bắt được cả những phần tử data-aos MỚI vừa được Vue render
// ra (gallery ảnh, danh sách sản phẩm, tin tức... lấy từ API sau khi component
// đã mounted). refresh() chỉ tính lại vị trí của các phần tử AOS đã biết từ
// trước, nên bỏ sót phần tử mới -> animation không bao giờ chạy.
//
// requestAnimationFrame đảm bảo DOM đã thực sự "sơn" (paint) xong trước khi đo
// vị trí, tránh tính sai offset do đang ở giữa 1 frame render.
export function refreshAos() {
  requestAnimationFrame(() => AOS.refreshHard())
}
