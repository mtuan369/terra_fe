// Cùng quy tắc với ValidationUtils.PHONE_REGEX phía backend:
// số Việt Nam (0xx / +84) HOẶC số quốc tế +mã nước (khách nước ngoài ở trang EN/RU)
const VN_REGEX = /^(0|\+84)(\s|\.)?((3[2-9])|(5[689])|(7[06-9])|(8[1-689])|(9[0-46-9]))(\d)(\s|\.)?(\d{3})(\s|\.)?(\d{3})$/
const INTL_REGEX = /^\+(?!84)[1-9]\d{6,13}$/

// Bỏ dấu cách/chấm/gạch/ngoặc để vừa cột phone VARCHAR(15)
export const normalizePhone = (value) => (value || '').replace(/[\s.\-()]/g, '')

export const isValidPhone = (value) => {
  const v = (value || '').trim()
  return VN_REGEX.test(v) || VN_REGEX.test(normalizePhone(v)) || INTL_REGEX.test(normalizePhone(v))
}
