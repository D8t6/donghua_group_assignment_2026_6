// 通用格式化工具

// 价格：整数不带小数，非整数保留 2 位；空值返回 '--'
export function formatPrice(val) {
  if (val === null || val === undefined || val === '') return '--'
  const n = Number(val)
  if (Number.isNaN(n)) return '--'
  return Number.isInteger(n) ? String(n) : n.toFixed(2)
}

// 销量：超过 1 万显示 x.x万
export function formatSales(val) {
  if (val === null || val === undefined) return '0'
  const n = Number(val)
  if (n >= 10000) return (n / 10000).toFixed(1) + '万'
  return String(n)
}
