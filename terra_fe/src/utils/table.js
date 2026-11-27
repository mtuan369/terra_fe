// Làm gọn bảng dán từ Word / Excel / trang web để hiển thị đẹp, đồng bộ với giao diện website.
// - Bỏ style, class, width... của nguồn (giữ colspan / rowspan / liên kết)
// - Hàng đầu tiên thành hàng tiêu đề (<thead><th>) nếu bảng chưa có
const KEEP_ATTRS = { '*': ['colspan', 'rowspan'], a: ['href', 'target', 'rel'] }
const ALLOWED = new Set(['TABLE', 'THEAD', 'TBODY', 'TFOOT', 'TR', 'TH', 'TD', 'CAPTION', 'A', 'B', 'STRONG', 'I', 'EM', 'U', 'BR', 'SPAN', 'SUP', 'SUB'])

const cleanNode = (el) => {
  Array.from(el.children).forEach(cleanNode)
  if (el.tagName === 'COLGROUP' || el.tagName === 'COL' || el.tagName === 'STYLE') return el.remove()
  if (!ALLOWED.has(el.tagName)) {
    // <p>, <div>, <font>... trong ô: giữ chữ, bỏ thẻ (đoạn văn -> xuống dòng)
    const block = /^(P|DIV|LI|H\d)$/.test(el.tagName)
    const frag = document.createDocumentFragment()
    while (el.firstChild) frag.appendChild(el.firstChild)
    if (block && el.nextSibling) frag.appendChild(document.createElement('br'))
    el.replaceWith(frag)
    return
  }
  const keep = [...KEEP_ATTRS['*'], ...(KEEP_ATTRS[el.tagName.toLowerCase()] || [])]
  Array.from(el.attributes).forEach((a) => { if (!keep.includes(a.name.toLowerCase())) el.removeAttribute(a.name) })
  if (el.tagName === 'SPAN') {
    const frag = document.createDocumentFragment()
    while (el.firstChild) frag.appendChild(el.firstChild)
    el.replaceWith(frag)
  }
}

/** Nhận <table> (node hoặc chuỗi HTML) -> trả về HTML bảng đã làm gọn, hoặc '' nếu không có bảng */
export function cleanTableHtml(input) {
  const wrap = document.createElement('div')
  if (typeof input === 'string') wrap.innerHTML = input
  else wrap.appendChild(input.cloneNode(true))
  const table = wrap.querySelector('table')
  if (!table) return ''
  // Bảng lồng bảng (hay gặp khi copy web) -> lấy bảng ngoài cùng, bỏ bảng con thành chữ
  table.querySelectorAll('table table').forEach((t) => t.replaceWith(document.createTextNode(t.textContent)))
  cleanNode(table)
  // Hàng đầu làm tiêu đề cột
  if (!table.querySelector('thead') && !table.querySelector('th')) {
    const first = table.querySelector('tr')
    if (first && table.querySelectorAll('tr').length > 1) {
      const thead = document.createElement('thead')
      const tr = document.createElement('tr')
      Array.from(first.children).forEach((td) => {
        const th = document.createElement('th')
        th.innerHTML = td.innerHTML
        if (td.getAttribute('colspan')) th.setAttribute('colspan', td.getAttribute('colspan'))
        tr.appendChild(th)
      })
      thead.appendChild(tr)
      first.remove()
      table.insertBefore(thead, table.firstChild)
    }
  }
  // Bỏ hàng trống
  table.querySelectorAll('tr').forEach((tr) => { if (!tr.textContent.trim() && !tr.querySelector('img')) tr.remove() })
  return table.outerHTML
}

/** Tạo bảng trống rows x cols (hàng đầu là tiêu đề) */
export function blankTableHtml(rows = 3, cols = 3) {
  const th = Array.from({ length: cols }, (_, i) => `<th>Cột ${i + 1}</th>`).join('')
  const td = Array.from({ length: cols }, () => '<td><br></td>').join('')
  const body = Array.from({ length: Math.max(1, rows - 1) }, () => `<tr>${td}</tr>`).join('')
  return `<table><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table>`
}
