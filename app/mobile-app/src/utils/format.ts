/**
 * 格式化价格
 * @param price 价格（分或元）
 * @returns 格式化后的价格字符串，如 '¥99.00'
 */
export function formatPrice(price: number): string {
  if (price === null || price === undefined) return '¥0.00'
  return `¥${price.toFixed(2)}`
}

/**
 * 格式化日期
 * @param dateStr 日期字符串
 * @param format 格式化模式
 * @returns 格式化后的日期字符串
 */
export function formatDate(dateStr: string, format: string = 'YYYY-MM-DD'): string {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')
  
  return format
    .replace('YYYY', String(year))
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds)
}

/**
 * 订单状态中文文本
 */
export function getStatusText(status: string): string {
  const statusMap: Record<string, string> = {
    pending_payment: '待支付',
    pending_ship: '待发货',
    pending_receipt: '待收货',
    completed: '已完成',
    cancelled: '已取消',
  }
  return statusMap[status] || status
}

/**
 * 订单状态颜色
 */
export function getStatusColor(status: string): string {
  const colorMap: Record<string, string> = {
    pending_payment: '#FF6A00',
    pending_ship: '#2575FC',
    pending_receipt: '#00B578',
    completed: '#909399',
    cancelled: '#909399',
  }
  return colorMap[status] || '#909399'
}

/**
 * 解析订单商品项
 * Order.items 可能是 JSON 字符串或数组
 */
export function parseOrderItems(items: string | any[]): any[] {
  if (Array.isArray(items)) return items
  if (typeof items === 'string') {
    try {
      return JSON.parse(items)
    } catch {
      return []
    }
  }
  return []
}

/**
 * 格式化数量
 */
export function formatCount(count: number): string {
  if (count >= 10000) {
    return `${(count / 10000).toFixed(1)}万`
  }
  return String(count)
}
