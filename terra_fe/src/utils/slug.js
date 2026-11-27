// Tạo đường dẫn không dấu từ tiếng Việt (khớp quy tắc SlugUtil phía backend)
export const slugify = (text) =>
  String(text || '')
    .trim()
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120)
    .replace(/-+$/g, '')

// Bỏ dấu để so khớp từ khóa có dấu / không dấu
export const unaccent = (text) =>
  String(text || '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
