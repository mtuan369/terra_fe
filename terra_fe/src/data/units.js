/**
 * Ảnh thực tế / phối cảnh nội thất từng loại căn hộ (đã nén WebP, nằm trong public/images/units).
 * Nguồn: bộ ảnh nhà mẫu do chủ đầu tư cung cấp (11/2026). Ảnh 01 là ảnh đại diện của loại căn.
 */
const make = (project, type, count, label) =>
  Array.from({ length: count }, (_, i) => {
    const n = String(i + 1).padStart(2, '0')
    return {
      src: `/images/units/${project}/${type}/${n}.webp`,
      thumb: `/images/units/${project}/${type}/${n}-thumb.webp`,
      caption: `${label} – ${i + 1}/${count}`
    }
  })

export const unitPhotos = {
  SimonaHeights: {
    '1pn': make('simona', '1pn', 10, 'Simona Heights · Căn 1 phòng ngủ+'),
    '2pn': make('simona', '2pn', 11, 'Simona Heights · Căn 2 phòng ngủ'),
    '3pn': make('simona', '3pn', 12, 'Simona Heights · Căn 3 phòng ngủ'),
    penthouse: make('simona', 'penthouse', 8, 'Simona Heights · Pent Heights & Duplex')
  },
  // Cyra Estero: layout 3D từng mã căn (cyraestero.vn + tài liệu CNT). Ảnh có ghi diện tích đặt đầu tiên.
  CyraEstero: Object.fromEntries(Object.entries({
    studio: [['st01', 'ST.01'], ['st02', 'ST.02'], ['st03', 'ST.03']],
    '1pn': [['a02', 'A.02'], ['a06', 'A.06'], ['a01', 'A.01'], ['a03', 'A.03'], ['a04', 'A.04'], ['a05', 'A.05'], ['a07', 'A.07']],
    '2pn': [['b03', 'B.03'], ['b01', 'B.01'], ['b02', 'B.02'], ['b04', 'B.04'], ['b05', 'B.05']],
    '2pn1': [['c02', 'C.02']],
    '3pn': [['c01', 'C.01']]
  }).map(([k, list]) => [k, list.map(([f, code]) => ({ src: `/images/units/cyraestero/${f}.webp`, thumb: `/images/units/cyraestero/${f}-thumb.webp`, caption: `Cyra Estero · Căn hộ ${code}` }))])),
  OceanResort: {
    courtyard: make('oceanresort', 'courtyard', 8, 'Courtyard Villa 2PN'),
    'courtyard-pool': make('oceanresort', 'courtyard-pool', 8, 'Courtyard Pool Villa 2PN'),
    garden: make('oceanresort', 'garden', 9, 'Garden Villa 3PN'),
    'garden-pool': make('oceanresort', 'garden-pool', 9, 'Garden Pool Villa 3PN'),
    'deluxe-pool': make('oceanresort', 'deluxe-pool', 9, 'Deluxe Pool Villa 3PN'),
    beachfront: make('oceanresort', 'beachfront', 9, 'Beachfront Villa 4PN')
  },
  TheSailing: {
    '1pn': make('thesailing', '1pn', 6, 'The Sailing · Căn 1 phòng ngủ'),
    '2pn': make('thesailing', '2pn', 9, 'The Sailing · Căn 2 phòng ngủ'),
    '3pn': make('thesailing', '3pn', 8, 'The Sailing · Căn 3 phòng ngủ')
  }
}

/** Đoán loại căn từ tên sản phẩm admin nhập (VD "Căn hộ 2 phòng ngủ" -> '2pn') */
export const unitKey = (item) => {
  if (['studio', '1pn', '2pn', '2pn1', '3pn', 'triple', 'penthouse', 'courtyard', 'courtyard-pool', 'garden', 'garden-pool', 'deluxe-pool', 'beachfront'].includes(item?.key)) return item.key
  const t = String(item?.title || '').toLowerCase()
  const villa = ['beachfront', 'deluxe pool', 'garden pool', 'garden', 'courtyard pool', 'courtyard'].find((k) => t.includes(k))
  if (villa) return villa.replace(' ', '-')
  const s = String(item?.title || '').toLowerCase()
  if (/pent|duplex|thông tầng/.test(s)) return 'penthouse'
  const m = s.match(/(\d)\s*(pn|phòng|bed|br|居)/)
  return m ? `${m[1]}pn` : ''
}

export const unitCover = (project, key) => unitPhotos[project]?.[key]?.[0]?.thumb
